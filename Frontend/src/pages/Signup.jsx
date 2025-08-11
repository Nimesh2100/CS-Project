import "./Signup.css";

const Signup = () => {
  const handleSubmit = async (e) => {
    e.preventDefault();
    const name = e.target[0].value;
    const email = e.target[1].value;
    const password = e.target[2].value;
    const confirmPassword = e.target[3].value;

    const res = await fetch('http://localhost:3000/api/user/register', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, email, password, confirmPassword }),
    });

    const data = await res.json();
    alert(data.message);
  };

  return (
    <div className="signup-container">
      <form className="signup-form" onSubmit={handleSubmit}>
        <h1>Sign up</h1>
        {/*<label>Name</label>*/}
        <input type="text" placeholder="Enter your name" />
        {/*<label>Email</label>*/}
        <input type="email" placeholder="Enter your email" />
        {/*<label>Password</label>*/}
        <input type="password" placeholder="Enter password" />
        {/*<label>Confirm Password</label>*/}
        <input type="password" placeholder="Confirm password" />
        <button type="submit">Register Now</button>
      </form>
    </div>
  );
};
export default Signup;