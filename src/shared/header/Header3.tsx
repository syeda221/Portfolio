import { Link } from "react-router-dom";
import MainMenu from "@/shared/MainMenu";

interface Header3Props {
  onOpenSearch?: () => void;
  onToggleSidebar?: () => void;
  onOpenHamburgerMenu?: () => void;
}

export default function Header3(_props: Header3Props) {
  return (
    <header>
      <div className="at-header-area at-header-spacing header-transparent">
        <div className="container">
          <div className="row align-items-center">
            <div className="col-xl-1 col-6">
              <div className="at-header-logo">
                <Link to="/" className="text-decoration-none d-inline-flex align-items-center gap-2">
                  <h6 className="fw-700 fz-24 mb-0">Qunoot</h6>
                </Link>
              </div>
            </div>
            <div className="col-xl-7 me-auto d-none d-xl-block">
              <div className="at-main-menu d-inline-flex justify-content-center">
                <nav className="at-mobile-menu-active">
                  <MainMenu />
                </nav>
              </div>
            </div>
            <div className="col-xl-4 col-6">
              <div className="at-header-right gap-3 d-flex justify-content-end align-items-center">
                <div className="dark-light-mode">
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
