import { Link } from "react-router-dom";
import "./App.css";
import { useState } from "react";
import Login from "./Login";
import SideBar from "./SideBar";

function App() {
  const [email, setEmail] = useState<string>("");
  const [error, setError] = useState<string>("");
  const [isLogin, setIsLogin] = useState<boolean>(true);
  const [showSidebar, setShowSideBar] = useState<boolean>(false);

  const validateEmail = (email: string): boolean => {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regex.test(email);
  };

  console.log("show", showSidebar);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!validateEmail(email)) {
      const errMsg = "Please enter valid email address.";
      setError(errMsg);
      console.log(errMsg);
      return;
    }
    setIsLogin(false);
    setError("");
    console.log("Valid email submitted:", email);
  };

  const handleSidebar = () => {
    setShowSideBar(!showSidebar);
  };

  return (
    <>
      <SideBar isVisible={showSidebar} onClose={() => setShowSideBar(false)} />
      <div className="container-fluid h-100 py-0">
        <div className="login_container">
          <div className="logo">
            <img src="/aos_logo.png" alt="" className="img-fluid" />
          </div>
          <div>
            
              {/* login-form */}

              <div className="col-md-5 order-1 order-md-2 ">
                <div className="ao_loginBox">
                  {isLogin ? (
                    <form onSubmit={handleSubmit}>
                      <h1>User login</h1>
                      <div className="mb-3">
                        {error && (
                          <div className="email-error p-2 my-3 d-flex align-items-center">
                            <img src="/info.svg" alt="" className="" />
                            <span className="">{error}</span>
                          </div>
                        )}

                        <input
                          type="email"
                          className="form-control"
                          id="email"
                          placeholder="Email address"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                        />
                      </div>
                      <div className="d-flex align-items-center justify-content-end  my-3">
                        <button type="submit" className="btn btn-login ms-auto">
                          Next
                        </button>
                      </div>
                    </form>
                  ) : (
                    <Login email={email} />
                  )}
                </div>
              </div>
          </div>
          <div className="login_content">
            <div className="row">
              <div className=" order-2 order-md-1">
                <p>
                  <b>Login to access your organisation's subscriptions.</b>
                </p>

                <p>
                  View our <Link to="#">Privacy Statement</Link> and{" "}
                  <Link to="#">Cookies Policy</Link>, which includes information
                  on cookies used on this website and how to manage them. By
                  logging in, you agree to the use of cookies in accordance with
                  our Privacy Statement and Cookies Policy.
                </p>

                <p>
                  Review the <Link to="#">legal notices</Link> for aosphere and{" "}
                  <Link to="#">http://www.aosphere.com</Link>.
                </p>

                <p>
                  Learn about our new <Link to="#">Intelligent Search</Link>{" "}
                  beta feature and how it works. By using Intelligent Search,
                  you acknowledge that it is a beta feature with evolving
                  capabilities, and that provisional answers should always be
                  verified against source documentation.
                </p>

                <p>
                  For assistance, please <Link to="">contact us</Link>.
                </p>
              </div>

            </div>
          </div>
          <div className="login_footer row">
            <div
              className="ao_footerLinks col-lg-7 pe-0 d-flex align-items-center"
              style={{ maxWidth: "592px" }}
            >
              <div className="footer_text">
                <div className="d-flex align-items-center">
                  <ul>
                    <li>
                      <Link to="#">© aosphere 2025</Link>
                    </li>
                    <li>
                      <Link to="#">Privacy Statement</Link>
                    </li>
                    <li>
                      <Link to="#">Cookies Policy</Link>
                    </li>
                    <li>
                      <Link to="#">Legal Notices</Link>
                    </li>
                    <li>
                      <Link to="#">Modern Slavery</Link>
                    </li>
                  </ul>
                </div>
                <div>
                  <p className="greyFont semiboldNone form-text mb-0">
                    aosphere Limited registered in England and Wales with
                    registered number 15371365 and registered office at The
                    Steward Building, 12 Steward Street, London, E1 6FQ, United
                    Kingdom.
                  </p>
                </div>
              </div>
              <div className="d-flex justify-content-end linkedinImg ms-auto align-self-baseline">
                <Link to="#" style={{ fontSize: "0" }}>
                  <img src="/linkedIn.svg" alt="" />
                </Link>
              </div>
            </div>
          </div>
        </div>

            {/* offcanvas */}
        <button
          aria-expanded="false"
          id="ccc-icon"
          className="ccc-icon--left ccc-icon--light  "
          aria-label="Set cookie preferences"
          style={{ width: "80px", height: "80px",zIndex: "1055" }}
          onClick={handleSidebar}
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            style={{ fill: "#475c6d" }}
            x="0px"
            y="0px"
            viewBox="0 0 72.5 72.5"
            enable-background="new 0 0 72.5 72.5"
            aria-hidden="true"
          >
            <g id="triangle">
              <path d="M0,0l72.5,72.5H0V0z"></path>
            </g>
            <g id="star">
              <path d="M33.2,51.9l-3.9-2.6l1.6-4.4l-4.7,0.2L25,40.6l-3.7,2.9l-3.7-2.9l-1.2,4.5l-4.7-0.2l1.6,4.4l-3.9,2.6l3.9,2.6l-1.6,4.4l4.7-0.2l1.2,4.5l3.7-2.9l3.7,2.9l1.2-4.5l4.7,0.2l-1.6-4.4L33.2,51.9z M24.6,55.3c-0.3,0.4-0.8,0.8-1.3,1s-1.1,0.3-1.9,0.3c-0.9,0-1.7-0.1-2.3-0.4s-1.1-0.7-1.5-1.4c-0.4-0.7-0.6-1.6-0.6-2.6c0-1.4,0.4-2.5,1.1-3.3c0.8-0.8,1.8-1.1,3.2-1.1c1.1,0,1.9,0.2,2.6,0.7s1.1,1.1,1.4,2L23,50.9c-0.1-0.3-0.2-0.5-0.3-0.6c-0.1-0.2-0.3-0.4-0.5-0.5s-0.5-0.2-0.7-0.2c-0.6,0-1.1,0.2-1.4,0.7c-0.2,0.4-0.4,0.9-0.4,1.7c0,1,0.1,1.6,0.4,2c0.3,0.4,0.7,0.5,1.2,0.5c0.5,0,0.9-0.1,1.2-0.4s0.4-0.7,0.6-1.2l2.3,0.7C25.2,54.3,25,54.8,24.6,55.3z"></path>
            </g>
          </svg>
        </button>
      </div>
    </>
  );
}

export default App;
