import "../App.css";

const Signin = () => {
  return (
    <>
      <canvas id="network-canvas"></canvas>

      <div className="auth-container">
        <div className="auth-card">
          <h2>Sign In</h2>

          <input type="email" placeholder="Email" />
          <input type="password" placeholder="Password" />

          <button className="primary-btn">Sign In</button>

          <button className="google-btn">
            <img
              src="https://www.svgrepo.com/show/475656/google-color.svg"
              alt="google"
            />
            Continue with Google
          </button>

          <p className="auth-footer">Forgot password?</p>
        </div>
      </div>
    </>
  );
};

export default Signin;

