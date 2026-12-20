import type { ContactFooterData, SiteMeta } from '../data/portfolioData';

interface ContactFooterProps {
  siteMeta: SiteMeta;
  contactFooter: ContactFooterData;
}

export function ContactFooter({ siteMeta, contactFooter }: ContactFooterProps) {
  const currentYear = new Date().getFullYear();
  const resumeUrl = siteMeta.resumeUrl?.trim();

  return (
    <footer
      id={contactFooter.id}
      className="site-footer"
      data-section="contact"
      aria-labelledby="contact-heading"
    >
      <div className="footer-inner">
        <section className="contact-section" data-section="contact-cta">
          <h2 id="contact-heading" className="section-heading">
            {contactFooter.heading}
          </h2>
          <p className="contact-cta-message">{contactFooter.ctaMessage}</p>

          <p className="contact-email">
            <span>{contactFooter.emailLabel}: </span>
            <a href={`mailto:${siteMeta.email}`} className="contact-email-link">
              {siteMeta.email}
            </a>
          </p>

          <div className="contact-links">
            <ul
              className="social-links-list"
              aria-label={contactFooter.socialLinksAriaLabel}
            >
              {contactFooter.socialLinks.map((social) => (
                <li key={social.url} className="social-link-item">
                  <a
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="social-link"
                  >
                    {social.label}
                  </a>
                </li>
              ))}
            </ul>

            {resumeUrl && (
              <a
                href={resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="footer-resume-link"
              >
                {contactFooter.resumeLabel}
              </a>
            )}
          </div>
        </section>

        <div className="footer-bottom" data-section="footer-copyright">
          <p className="copyright">
            &copy; {currentYear} {siteMeta.fullName}. {contactFooter.copyrightSuffix}
          </p>
        </div>
      </div>
    </footer>
  );
}
