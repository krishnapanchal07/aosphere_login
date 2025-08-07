import { useState } from "react";
import Offcanvas from "react-bootstrap/Offcanvas";
import { Link } from "react-router-dom";

function SideBar({
  isVisible,
  onClose,
}: {
  isVisible: boolean;
  onClose: () => void;
}) {
  const [analyticsEnabled, setAnalyticsEnabled] = useState(false);
  const [marketingEnabled, setMarketingEnabled] = useState(false);
  return (
    <>  
      <Offcanvas
        show={isVisible}
        onHide={onClose}
        className="custom-offcanvas "
      >
        <div className="offcanvas_container" style={{ zIndex :"5"}}>
          <div className="offcanvas-header position-static">
            <h1 className="offcanvas-title">
              This site uses cookies to store information on your computer.
            </h1>
            <button
              type="button"
              className="btn-close"
              onClick={onClose}
              aria-label="Close"
            ></button>
          </div>

          <div className="offcanvas-body">
            <div className="offcanvas_description">
              <p>
                Some of these cookies are essential, while others help us to
                improve your experience by providing insights into how the site
                is being used.
              </p>
              <div className="">
                <p className="mt-0">
                  For more information visit our{" "}
                  <Link to="#" className="cookies-policy-link">
                    Cookies Policy
                    <svg
                      className="ccc-svg-element"
                      xmlns="http://www.w3.org/2000/svg"
                      data-icon="external-link"
                      viewBox="0 0 32 40"
                      x="0px"
                      y="0px"
                      aria-hidden="true"
                    >
                      <path d="M32 0l-8 1 2.438 2.438-9.5 9.5-1.063 1.063 2.125 2.125 1.063-1.063 9.5-9.5 2.438 2.438 1-8zm-30 3c-.483 0-1.047.172-1.438.563-.391.391-.563.954-.563 1.438v25c0 .483.172 1.047.563 1.438.391.391.954.563 1.438.563h25c.483 0 1.047-.172 1.438-.563.391-.391.563-.954.563-1.438v-15h-3v14h-23v-23h15v-3h-16z"></path>
                    </svg>
                  </Link>
                </p>
              </div>
            </div>

            <div className="cookie-buttons">
              <button className="cookie-btn btn-accept" onClick={onClose}>
                I Accept Cookies
              </button>
              <button className="cookie-btn btn-reject" onClick={onClose}>
                I Do Not Accept Cookies
              </button>
            </div>

            <div className="cookie-sections">
              <div className="cookie-section">
                <div className="section-header">
                  <h3 className="section-title">Necessary Cookies</h3>
                </div>
                <p className="section-description">
                  Necessary cookies enable core functionality such as page
                  navigation and access to secure areas. The website cannot
                  function properly without these cookies, and can only be
                  disabled by changing your browser preferences.
                </p>
              </div>

              <div className="cookie-section">
                <div className="section-header">
                  <h3 className="section-title">Analytics</h3>
                  <button
                    className={`toggle-switch ${
                      analyticsEnabled ? "active" : ""
                    }`}
                    onClick={() => setAnalyticsEnabled(!analyticsEnabled)}
                  >
                    <div className="toggle-slider"></div>
                    <span className="toggle-label on">On</span>
                    <span className="toggle-label off">Off</span>
                  </button>
                </div>
                <p className="section-description">
                  Analytical cookies help us to improve our website by
                  collecting and reporting information on its usage.
                </p>
              </div>

              <div className="cookie-section">
                <div className="section-header">
                  <h3 className="section-title">Marketing</h3>
                  <button
                    className={`toggle-switch ${
                      marketingEnabled ? "active" : ""
                    }`}
                    onClick={() => setMarketingEnabled(!marketingEnabled)}
                  >
                    <div className="toggle-slider"></div>
                    <span className="toggle-label on">On</span>
                    <span className="toggle-label off">Off</span>
                  </button>
                </div>
                <p className="section-description">
                  We use marketing cookies to help us monitor campaigns and
                  improve the relevancy of campaigns you receive
                </p>
              </div>
              <div
                className="d-flex align-items-center offcanvas_about mb-5"
                style={{ gap: "6px" }}
              >
                <p className="about_tool">About this tool</p>
                <svg
                  className="ccc-svg-element"
                  xmlns="http://www.w3.org/2000/svg"
                  data-icon="external-link"
                  viewBox="0 0 32 40"
                  x="0px"
                  y="0px"
                  aria-hidden="true"
                >
                  <path d="M32 0l-8 1 2.438 2.438-9.5 9.5-1.063 1.063 2.125 2.125 1.063-1.063 9.5-9.5 2.438 2.438 1-8zm-30 3c-.483 0-1.047.172-1.438.563-.391.391-.563.954-.563 1.438v25c0 .483.172 1.047.563 1.438.391.391.954.563 1.438.563h25c.483 0 1.047-.172 1.438-.563.391-.391.563-.954.563-1.438v-15h-3v14h-23v-23h15v-3h-16z"></path>
                </svg>
              </div>
            </div>
          </div>
        </div>
      </Offcanvas>
    </>
  );
}

export default SideBar;
