import { useState } from "react";

type LoginProps = {
  email: string;
};

const Login = ({ email }: LoginProps) => {
  const [error, setError] = useState<string>("");
  const [password, setPassword] = useState<string>("");
  const [showpass, setShowPass] = useState<boolean>(true);

  const correctPassword = "1234";

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (password == "") {
      const errMsg = "Please enter password";
      setError(errMsg);
      return;
    } else if (password !== correctPassword) {
      const errMsg = "Incorrect Email or Password";
      setError(errMsg);
      return;
    }

    setError("");
    console.log("Password matched. Logged in successfully!");
  };

  const hidePassword = () => {
      setShowPass(!showpass);
  };
  return (
    <>
      <form onSubmit={handleSubmit}>
        <h1>Welcome</h1>
        <div className="mb-3 my-3">
          {error && (
            <div className="email-error p-2 my-3 d-flex align-items-center">
              <img src="/info.svg" alt="" className="" />
              <span className="">{error}</span>
            </div>
          )}

          <p className="ao_badgeGray d-flex justify-content-between align-items-center">
            <div className="user_email">
              <i className="bi bi-person-circle profile_icon"></i>
              <span>{email}</span>
            </div>
            <span
              className="text-end"
              style={{ marginRight: "-2px", marginTop: "1px" }}
            >
              <img src="/edit.svg" alt="edit_btn" />
            </span>
          </p>

          <div className="position-relative password_section">
            <input
              type={showpass ? "text" : "password"}
              className="form-control"
              id="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
            <div className="material-symbols-outlined" onClick={hidePassword}>
              {showpass ? (
                <i className="bi bi-eye eye_icon"></i>
              ) : (
                <i className="bi bi-eye-slash eye_icon"></i>
              )}
            </div>
          </div>
        </div>
        <div className="d-flex align-items-center justify-content-end  my-3">
          <div className="form-check">
            <input type="checkbox" className="form-check-input" />
            <label>Remember me</label>
          </div>
          <button type="submit" className="btn btn-login ms-auto">
            Next
          </button>
        </div>
      </form>

      <div className="ao_divider"></div>

      <div className="text-center my-2">
        <p>Forgotten password?</p>
      </div>
    </>
  );
};

export default Login;
