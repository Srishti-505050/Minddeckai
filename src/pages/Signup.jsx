import "../App.css";

const Signup = () => {
  return (
    <>
      <canvas id="network-canvas"></canvas>

      <div className="auth-container">
        <div className="auth-card">
          <h2>Create Account</h2>

          <input type="text" placeholder="Username" />
          <input type="email" placeholder="Email" />
          <input type="password" placeholder="Password" />

          <button className="primary-btn">Create Account</button>

          <button className="google-btn">
            <img
              src="https://www.svgrepo.com/show/475656/google-color.svg"
              alt="google"
            />
            Sign up with Google
          </button>

          <p className="auth-footer">Already have an account?</p>
        </div>
      </div>
    </>
  );
};

export default Signup;

