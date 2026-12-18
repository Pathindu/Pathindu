import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type FocusEvent,
  type MouseEvent,
  type PointerEvent,
  type WheelEvent,
} from 'react';
import type { ProjectItem, ProjectsSectionData } from '../data/portfolioData';

interface ProjectsSectionProps {
  projects: ProjectsSectionData;
}

const LOOP_COPIES = 3;
const AUTO_SCROLL_SPEED_PX_PER_SEC = 28;
const MANUAL_INTERACTION_PAUSE_MS = 1600;
const STEP_ANIMATION_DURATION_MS = 480;
const DRAG_THRESHOLD_PX = 6;

function easeInOutCubic(t: number): number {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

export function ProjectsSection({ projects }: ProjectsSectionProps) {
  const { id, heading, labels, items } = projects;
  const itemCount = items.length;
  const canLoop = itemCount > 1;

  const viewportRef = useRef<HTMLDivElement | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);
  const cardRefs = useRef<(HTMLElement | null)[]>([]);

  const [activeIndex, setActiveIndex] = useState(0);
  const activeIndexRef = useRef(0);

  // Interaction & animation refs (no React re-renders per frame)
  const isHoveredRef = useRef(false);
  const isTouchingRef = useRef(false);
  const isFocusedWithinRef = useRef(false);
  const isDraggingRef = useRef(false);
  const didDragRef = useRef(false);
  const dragStartXRef = useRef(0);
  const dragStartScrollLeftRef = useRef(0);
  const resumeAfterRef = useRef(0);
  const fractionalScrollRef = useRef(0);
  const prefersReducedMotionRef = useRef(false);

  // Programmatic smooth-scroll animation state (for prev/next/dots)
  const stepAnimRef = useRef<{
    startTime: number;
    duration: number;
    startLeft: number;
    targetLeft: number;
  } | null>(null);

  const getLoopMetrics = useCallback(() => {
    const cards = cardRefs.current;
    if (!canLoop || cards.length < itemCount * LOOP_COPIES) return null;

    const firstMiddle = cards[itemCount];
    const firstLast = cards[itemCount * 2];
    if (!firstMiddle || !firstLast) return null;

    const setStart = firstMiddle.offsetLeft;
    const singleSetWidth = firstLast.offsetLeft - setStart;
    if (singleSetWidth <= 0) return null;

    return {
      setStart,
      setEnd: setStart + singleSetWidth,
      singleSetWidth,
    };
  }, [canLoop, itemCount]);

  const wrapScrollIfNeeded = useCallback(() => {
    const viewport = viewportRef.current;
    const metrics = getLoopMetrics();
    if (!viewport || !metrics) return;

    const viewCenter = viewport.scrollLeft + viewport.clientWidth / 2;
    let shift = 0;

    if (viewCenter < metrics.setStart) {
      shift = metrics.singleSetWidth;
    } else if (viewCenter >= metrics.setEnd) {
      shift = -metrics.singleSetWidth;
    }

    if (shift !== 0) {
      viewport.scrollLeft += shift;
      if (stepAnimRef.current) {
        stepAnimRef.current.startLeft += shift;
        stepAnimRef.current.targetLeft += shift;
      }
      if (isDraggingRef.current) {
        dragStartScrollLeftRef.current += shift;
      }
    }
  }, [getLoopMetrics]);

  const updateCardScales = useCallback(() => {
    const viewport = viewportRef.current;
    if (!viewport || itemCount === 0) return;

    const cards = cardRefs.current;
    const viewportCenter = viewport.scrollLeft + viewport.clientWidth / 2;

    const firstCard = cards[0];
    const secondCard = cards[1];
    const pitch =
      firstCard && secondCard
        ? Math.max(1, secondCard.offsetLeft - firstCard.offsetLeft)
        : Math.max(1, firstCard?.offsetWidth ?? 400);

    let closestIndex = 0;
    let closestDist = Infinity;

    for (let i = 0; i < cards.length; i++) {
      const card = cards[i];
      if (!card) continue;

      const cardCenter = card.offsetLeft + card.offsetWidth / 2;
      const dist = Math.abs(cardCenter - viewportCenter);

      if (dist < closestDist) {
        closestDist = dist;
        closestIndex = i % itemCount;
      }

      const raw = Math.max(0, 1 - dist / pitch);
      // Smoothstep curve for gentle, continuous scale transitions
      const eased = raw * raw * (3 - 2 * raw);

      const scale = 0.94 + eased * 0.08;
      const opacity = 0.72 + eased * 0.28;

      card.style.transform = `scale(${scale.toFixed(4)})`;
      card.style.opacity = opacity.toFixed(4);
      card.style.setProperty('--card-focus', eased.toFixed(4));
      card.style.zIndex = eased > 0.5 ? '2' : '1';
    }

    if (closestIndex !== activeIndexRef.current) {
      activeIndexRef.current = closestIndex;
      setActiveIndex(closestIndex);
    }
  }, [itemCount]);

  const centerCardByDomIndex = useCallback((domIndex: number, animate: boolean) => {
    const viewport = viewportRef.current;
    const card = cardRefs.current[domIndex];
    if (!viewport || !card) return;

    const targetLeft =
      card.offsetLeft + card.offsetWidth / 2 - viewport.clientWidth / 2;

    if (!animate || prefersReducedMotionRef.current) {
      stepAnimRef.current = null;
      viewport.scrollLeft = targetLeft;
      wrapScrollIfNeeded();
      updateCardScales();
      return;
    }

    stepAnimRef.current = {
      startTime: performance.now(),
      duration: STEP_ANIMATION_DURATION_MS,
      startLeft: viewport.scrollLeft,
      targetLeft,
    };
    resumeAfterRef.current = performance.now() + MANUAL_INTERACTION_PAUSE_MS;
  }, [updateCardScales, wrapScrollIfNeeded]);

  const scrollToProjectIndex = useCallback(
    (targetItemIndex: number) => {
      const viewport = viewportRef.current;
      if (!viewport || itemCount === 0) return;

      if (!canLoop) {
        centerCardByDomIndex(0, true);
        return;
      }

      // Pick whichever copy of targetItemIndex is closest to current viewport center
      const viewCenter = viewport.scrollLeft + viewport.clientWidth / 2;
      let bestDomIndex = itemCount + targetItemIndex;
      let bestDist = Infinity;

      for (let copy = 0; copy < LOOP_COPIES; copy++) {
        const domIdx = copy * itemCount + targetItemIndex;
        const card = cardRefs.current[domIdx];
        if (!card) continue;
        const cardCenter = card.offsetLeft + card.offsetWidth / 2;
        const dist = Math.abs(cardCenter - viewCenter);
        if (dist < bestDist) {
          bestDist = dist;
          bestDomIndex = domIdx;
        }
      }

      centerCardByDomIndex(bestDomIndex, true);
    },
    [canLoop, centerCardByDomIndex, itemCount]
  );

  const handleStep = useCallback(
    (direction: -1 | 1) => {
      if (!canLoop) return;
      const nextIndex = (activeIndexRef.current + direction + itemCount) % itemCount;
      scrollToProjectIndex(nextIndex);
    },
    [canLoop, itemCount, scrollToProjectIndex]
  );

  // Initialize scroll position, reduced motion listener, ResizeObserver, and rAF loop
  useEffect(() => {
    const viewport = viewportRef.current;
    if (!viewport || itemCount === 0) return;

    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    prefersReducedMotionRef.current = mediaQuery.matches;
    const handleMotionChange = (event: MediaQueryListEvent) => {
      prefersReducedMotionRef.current = event.matches;
    };
    mediaQuery.addEventListener('change', handleMotionChange);

    // Center the first card of the middle copy on mount
    const initFrame = requestAnimationFrame(() => {
      centerCardByDomIndex(canLoop ? itemCount : 0, false);
    });

    const resizeObserver = new ResizeObserver(() => {
      wrapScrollIfNeeded();
      updateCardScales();
    });
    resizeObserver.observe(viewport);
    if (trackRef.current) {
      resizeObserver.observe(trackRef.current);
    }

    let rafId = 0;
    let lastTimestamp = performance.now();

    const tick = (now: number) => {
      const dt = Math.min((now - lastTimestamp) / 1000, 0.05);
      lastTimestamp = now;

      if (stepAnimRef.current) {
        const anim = stepAnimRef.current;
        const elapsed = now - anim.startTime;
        const progress = Math.min(1, elapsed / anim.duration);
        const eased = easeInOutCubic(progress);
        viewport.scrollLeft =
          anim.startLeft + (anim.targetLeft - anim.startLeft) * eased;

        if (progress >= 1) {
          stepAnimRef.current = null;
        }
      } else if (
        canLoop &&
        !prefersReducedMotionRef.current &&
        !isHoveredRef.current &&
        !isTouchingRef.current &&
        !isDraggingRef.current &&
        !isFocusedWithinRef.current &&
        now >= resumeAfterRef.current &&
        !document.hidden
      ) {
        fractionalScrollRef.current += AUTO_SCROLL_SPEED_PX_PER_SEC * dt;
        const wholePx = Math.trunc(fractionalScrollRef.current);
        if (wholePx !== 0) {
          viewport.scrollLeft += wholePx;
          fractionalScrollRef.current -= wholePx;
        }
      }

      wrapScrollIfNeeded();
      updateCardScales();
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(initFrame);
      cancelAnimationFrame(rafId);
      resizeObserver.disconnect();
      mediaQuery.removeEventListener('change', handleMotionChange);
    };
  }, [canLoop, centerCardByDomIndex, itemCount, updateCardScales, wrapScrollIfNeeded]);

  // Pointer & touch interaction handlers
  const handlePointerEnter = (event: PointerEvent<HTMLDivElement>) => {
    if (event.pointerType === 'mouse') {
      isHoveredRef.current = true;
    }
  };

  const handlePointerLeave = (event: PointerEvent<HTMLDivElement>) => {
    if (event.pointerType === 'mouse') {
      isHoveredRef.current = false;
      isDraggingRef.current = false;
    }
  };

  const handlePointerDown = (event: PointerEvent<HTMLDivElement>) => {
    if (event.pointerType !== 'mouse' || event.button !== 0) return;
    const target = event.target as HTMLElement | null;
    if (target?.closest('a, button')) return;

    const viewport = viewportRef.current;
    if (!viewport) return;

    stepAnimRef.current = null;
    isDraggingRef.current = true;
    didDragRef.current = false;
    dragStartXRef.current = event.clientX;
    dragStartScrollLeftRef.current = viewport.scrollLeft;
    viewport.setPointerCapture(event.pointerId);
  };

  const handlePointerMove = (event: PointerEvent<HTMLDivElement>) => {
    if (!isDraggingRef.current || event.pointerType !== 'mouse') return;
    const viewport = viewportRef.current;
    if (!viewport) return;

    const deltaX = event.clientX - dragStartXRef.current;
    if (Math.abs(deltaX) > DRAG_THRESHOLD_PX) {
      didDragRef.current = true;
    }

    viewport.scrollLeft = dragStartScrollLeftRef.current - deltaX;
    wrapScrollIfNeeded();
    updateCardScales();
  };

  const handlePointerUpOrCancel = (event: PointerEvent<HTMLDivElement>) => {
    if (!isDraggingRef.current) return;
    isDraggingRef.current = false;
    const viewport = viewportRef.current;
    if (viewport?.hasPointerCapture(event.pointerId)) {
      viewport.releasePointerCapture(event.pointerId);
    }
    if (didDragRef.current) {
      resumeAfterRef.current = performance.now() + MANUAL_INTERACTION_PAUSE_MS;
    }
  };

  const handleTouchStart = () => {
    stepAnimRef.current = null;
    isTouchingRef.current = true;
  };

  const handleTouchEnd = () => {
    isTouchingRef.current = false;
    resumeAfterRef.current = performance.now() + MANUAL_INTERACTION_PAUSE_MS;
  };

  const handleWheel = (event: WheelEvent<HTMLDivElement>) => {
    if (Math.abs(event.deltaX) > 0) {
      stepAnimRef.current = null;
      resumeAfterRef.current = performance.now() + MANUAL_INTERACTION_PAUSE_MS;
    }
  };

  const handleScroll = () => {
    wrapScrollIfNeeded();
    updateCardScales();
  };

  const handleClickCapture = (event: MouseEvent<HTMLDivElement>) => {
    if (didDragRef.current) {
      event.preventDefault();
      event.stopPropagation();
      didDragRef.current = false;
    }
  };

  const handleFocusCapture = () => {
    isFocusedWithinRef.current = true;
  };

  const handleBlurCapture = (event: FocusEvent<HTMLDivElement>) => {
    if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
      isFocusedWithinRef.current = false;
    }
  };

  const renderedEntries: {
    project: ProjectItem;
    copyIndex: number;
    domIndex: number;
    isClone: boolean;
  }[] = [];

  const totalCopies = canLoop ? LOOP_COPIES : 1;
  for (let copyIndex = 0; copyIndex < totalCopies; copyIndex++) {
    for (let itemIdx = 0; itemIdx < itemCount; itemIdx++) {
      renderedEntries.push({
        project: items[itemIdx],
        copyIndex,
        domIndex: copyIndex * itemCount + itemIdx,
        isClone: canLoop && copyIndex !== 1,
      });
    }
  }

  // Keep ref array length synchronized
  cardRefs.current.length = renderedEntries.length;

  return (
    <section
      id={id}
      className="projects-section"
      data-section="projects"
      aria-labelledby="projects-heading"
    >
      <div className="projects-inner">
        <div className="projects-header-bar">
          <h2 id="projects-heading" className="section-heading">
            {heading}
          </h2>

          {canLoop && (
            <div className="projects-carousel-controls" aria-label="Project carousel controls">
              <button
                type="button"
                className="projects-nav-btn"
                onClick={() => handleStep(-1)}
                aria-label="Previous project"
              >
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="m15 18-6-6 6-6" />
                </svg>
              </button>
              <button
                type="button"
                className="projects-nav-btn"
                onClick={() => handleStep(1)}
                aria-label="Next project"
              >
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="m9 18 6-6-6-6" />
                </svg>
              </button>
            </div>
          )}
        </div>

        <div
          className={`projects-carousel-shell${canLoop ? '' : ' projects-carousel-single'}`}
          onPointerEnter={handlePointerEnter}
          onPointerLeave={handlePointerLeave}
          onFocusCapture={handleFocusCapture}
          onBlurCapture={handleBlurCapture}
        >
          <div
            ref={viewportRef}
            className="projects-carousel-viewport"
            role="region"
            aria-roledescription="carousel"
            aria-label={heading}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUpOrCancel}
            onPointerCancel={handlePointerUpOrCancel}
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
            onTouchCancel={handleTouchEnd}
            onWheel={handleWheel}
            onScroll={handleScroll}
            onClickCapture={handleClickCapture}
          >
            <div ref={trackRef} className="projects-list projects-carousel-track">
              {renderedEntries.map(({ project, copyIndex, domIndex, isClone }) => {
                const hasDate = Boolean(project.date?.trim());
                const hasProjectType = Boolean(project.projectType?.trim());
                const showTeamSize =
                  project.projectType === 'Team' &&
                  typeof project.teamSize === 'number' &&
                  project.teamSize > 0;
                const hasRole = Boolean(project.role?.trim());
                const hasDescription = Boolean(project.description?.trim());
                const normalizedDescriptionPoints = Array.isArray(
                  project.descriptionPoints
                )
                  ? project.descriptionPoints
                      .map((point) => point.trim())
                      .filter(Boolean)
                  : project.descriptionPoints?.trim()
                    ? [project.descriptionPoints.trim()]
                    : [];
                const hasDescriptionPoints =
                  normalizedDescriptionPoints.length > 0;
                const hasProblem = Boolean(project.problem?.trim());
                const hasSolution = Boolean(project.solution?.trim());
                const hasStack = project.stack.length > 0;
                const hasOutcome = Boolean(project.outcome?.trim());
                const hasLiveUrl = Boolean(project.liveUrl?.trim());
                const hasRepoUrl = Boolean(project.repoUrl?.trim());

                return (
                  <article
                    key={`${project.id}-${copyIndex}`}
                    ref={(el) => {
                      cardRefs.current[domIndex] = el;
                    }}
                    className="project-card"
                    data-project-id={project.id}
                    aria-hidden={isClone || undefined}
                  >
                    <header className="project-header">
                      <div className="project-title-row">
                        <h3 className="project-title">{project.title}</h3>
                        {hasDate && (
                          <span className="project-date">{project.date}</span>
                        )}
                      </div>

                      {(hasProjectType || hasRole) && (
                        <div className="project-meta">
                          {hasProjectType && (
                            <span
                              className={`project-type-badge project-type-${project.projectType.toLowerCase()}`}
                            >
                              {project.projectType}
                              {showTeamSize && (
                                <span className="project-team-size">
                                  {' '}
                                  · {project.teamSize} {labels.teamSizeUnit}
                                </span>
                              )}
                            </span>
                          )}
                          {hasRole && (
                            <span className="project-role-badge">
                              <span className="project-role-label">
                                {labels.role}:
                              </span>{' '}
                              {project.role}
                            </span>
                          )}
                        </div>
                      )}
                    </header>

                    {hasDescription && (
                      <p className="project-description">{project.description}</p>
                    )}

                    {hasDescriptionPoints && (
                      <div className="project-detail project-description-points">
                        <ul className="project-points-list">
                          {normalizedDescriptionPoints.map((point, index) => (
                            <li key={index} className="project-point-item">
                              {point}
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}

                    {hasProblem && (
                      <div className="project-detail project-problem">
                        <strong>{labels.problem}:</strong>{' '}
                        <span>{project.problem}</span>
                      </div>
                    )}

                    {hasSolution && (
                      <div className="project-detail project-solution">
                        <strong>{labels.solution}:</strong>{' '}
                        <span>{project.solution}</span>
                      </div>
                    )}

                    {hasStack && (
                      <div className="project-detail project-stack">
                        <ul className="project-stack-list">
                          {project.stack.map((tech) => (
                            <li key={tech} className="project-stack-item">
                              {tech}
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}

                    {hasOutcome && (
                      <div className="project-detail project-outcome">
                        <strong>{labels.outcome}:</strong>{' '}
                        <span>{project.outcome}</span>
                      </div>
                    )}

                    {(hasLiveUrl || hasRepoUrl) && (
                      <div className="project-links">
                        {hasLiveUrl && (
                          <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="project-live-link"
                            tabIndex={isClone ? -1 : undefined}
                          >
                            {labels.liveDemo}
                          </a>
                        )}
                        {hasRepoUrl && (
                          <a
                            href={project.repoUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="project-repo-link"
                            tabIndex={isClone ? -1 : undefined}
                          >
                            {labels.githubRepo}
                          </a>
                        )}
                      </div>
                    )}
                  </article>
                );
              })}
            </div>
          </div>
        </div>

        {canLoop && (
          <div className="projects-carousel-dots" role="tablist" aria-label="Select project">
            {items.map((project, index) => {
              const isActive = index === activeIndex;
              return (
                <button
                  key={project.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  aria-label={`View ${project.title}`}
                  className={`projects-carousel-dot${isActive ? ' is-active' : ''}`}
                  onClick={() => scrollToProjectIndex(index)}
                />
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
