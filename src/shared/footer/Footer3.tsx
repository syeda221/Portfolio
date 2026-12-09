import { Link } from "react-router-dom";

const SOCIAL_ARROW = (
  <svg xmlns="http://www.w3.org/2000/svg" width="12" height="10" viewBox="0 0 12 10" fill="none">
    <path d="M7.60201e-05 6.26559L0 2.03894e-05L1.49997 -4.58971e-07L1.50004 4.87322L9.12873 4.87329L6.16652 2.12355L7.22714 1.139L12 5.56948L7.22713 10L6.16652 9.01545L9.12876 6.26566L7.60201e-05 6.26559Z" fill="currentColor" />
  </svg>
);

const socialLinks = [
  {
    name: "GitHub",
    href: "https://github.com/syeda221",
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z" />
      </svg>
    ),
  },
  {
    name: "Linkedin",
    href: "https://www.linkedin.com/in/qunoot-zehra-04454b361/",
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 18 18" fill="none">
        <path d="M15.3352 15.339H12.6697V11.1622C12.6697 10.1662 12.6495 8.8845 11.2807 8.8845C9.89102 8.8845 9.67872 9.9683 9.67872 11.0887V15.339H7.01322V6.75H9.57372V7.9207H9.60822C9.96602 7.2457 10.836 6.53325 12.1357 6.53325C14.8365 6.53325 15.336 8.3108 15.336 10.6245L15.3352 15.339ZM4.00275 5.57475C3.14475 5.57475 2.4555 4.88025 2.4555 4.026C2.4555 3.1725 3.1455 2.47875 4.00275 2.47875C4.85775 2.47875 5.55075 3.1725 5.55075 4.026C5.55075 4.88025 4.857 5.57475 4.00275 5.57475ZM5.33925 15.339H2.66625V6.75H5.33925V15.339ZM16.6687 0H1.32825C0.594 0 0 0.5805 0 1.29675V16.7033C0 17.4202 0.594 18 1.32825 18H16.6665C17.4 18 18 17.4202 18 16.7033V1.29675C18 0.5805 17.4 0 16.6665 0H16.6687Z" fill="currentColor" />
      </svg>
    ),
  },
];

export default function Footer3() {
  return (
    <footer>
      <div className="at-footer-area mp-footer-style pt-120 pb-0 bg-neutral-950 changeless">
        <div className="container">
          <div className="row g-5 pb-45">
            <div className="col-lg-3 col-md-8">
              <div className="footer-3-logo">
                <h1 className="fz-120 mb-0 text-scale-anim text-white fw-500">
                  <Link to="/" className="text-white text-decoration-none">
                    Qunoot Zehra
                  </Link>
                </h1>
              </div>
              <div className="alt-footer-social-item w-75 pt-50">
                <ul>
                  {socialLinks.map(({ name, href, icon }) => (
                    <li key={name}>
                      <a href={href}>
                        <span className="d-flex align-items-center gap-2">
                          <div className="icon-social">{icon}</div>
                          {name}
                        </span>
                        {SOCIAL_ARROW}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
            <div className="col-lg-2 col-md-4 col-10 align-self-end">
              <div className="d-flex flex-wrap align-items-end gap-3 gap-md-5 mb-50">
                <div className="sale-off">OPEN TO FREELANCE & REMOTE WORK</div>
              </div>
            </div>
            <div className="col-lg-3 col-md-6 me-auto">
              <div className="d-flex flex-column gap-3">
                <span className="d-block fz-font-label neutral-0 opacity-50 text-uppercase">GET IN TOUCH</span>
                <h6 className="text-white mb-2 fw-medium">
                  <a href="https://wa.me/923363110155" className="text-white text-decoration-none">+92 336 3110155</a>
                </h6>
                <h6 className="text-white mb-2">
                  <a href="mailto:qunootzehra21@gmail.com" className="text-white text-decoration-none">qunootzehra21@gmail.com</a>
                </h6>
              </div>
              <div className="d-flex flex-column gap-3 mt-60">
                <span className="d-block fz-font-label neutral-0 opacity-50 text-uppercase">LOCATION</span>
                <h6 className="text-white mb-2">Pakistan</h6>
              </div>
            </div>
            <div className="col-lg-3 col-md-6 d-flex flex-column justify-content-between">
              <div className="at-footer-widget alt-footer-link-item-wrap row">
                <span className="d-block fz-font-label neutral-0 opacity-50 text-uppercase mb-3">QUICK LINKS</span>
                <div className="alt-footer-link-item col-6">
                  <ul>
                    <li className="mb-15"><Link to="/#home">Home</Link></li>
                    <li className="mb-15"><Link to="/#about">About</Link></li>
                    <li className="mb-15"><Link to="/#projects">Works</Link></li>
                    <li className="mb-15"><Link to="/#contact">Contact</Link></li>
                  </ul>
                </div>
              </div>
              <div className="row p-relative">
                <div className="col-4 ms-auto">
                  <div className="at-about-svg-wrap">
                    <svg xmlns="http://www.w3.org/2000/svg" width="57" height="91" viewBox="0 0 57 91" fill="none">
                      <path opacity="0.1" d="M0 0L56.4024 33.572V90.336L0 56.46V0Z" fill="#515151" />
                    </svg>
                    <svg xmlns="http://www.w3.org/2000/svg" width="113" height="68" viewBox="0 0 113 68" fill="none">
                      <path opacity="0.3" d="M0 33.876L56.4024 0L112.805 33.876V34.1294L56.4024 68.0054L0 34.1294V33.876Z" fill="#515151" />
                    </svg>
                    <svg xmlns="http://www.w3.org/2000/svg" width="57" height="91" viewBox="0 0 57 91" fill="none">
                      <path opacity="0.2" d="M56.4009 0L8.7738e-05 33.5367V90.2413L56.4009 56.4008V0Z" fill="#515151" />
                    </svg>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="footer-3-border pt-40 pb-40">
            <div className="row align-items-end">
              <div className="col-12">
                <div className="at-footer-widget alt-footer-link-item-wrap border-top-opacity pt-4">
                  <div className="alt-footer-link-item">
                    <ul className="d-flex flex-wrap align-items-center justify-content-between text-center gap-1">
                      <li><span className="fz-font-md neutral-0 opacity-50">© 2026 Qunoot Zehra</span></li>
                    </ul>
                  </div>
                  <h2 className="footer-3-connect-title fw-900 fz-170 text-white mb-0 text-scale-anim text-center py-4">SECURE · RELIABLE · BUILT TO LAST</h2>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
