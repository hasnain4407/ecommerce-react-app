import React, { useState } from 'react'
import "./Login.css";


const Login = () => {

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = (e) => {
    e.preventDefault();

    console.log("Email:", email);
    console.log("Password:", password);

    
    setEmail("");
    setPassword("");
  };

  return (
    <div className="container mt-5">
      <div className="col-md-4 mx-auto">

        <div className="card p-4">

          <h3 className="text-center mb-3">Login</h3>

          <form onSubmit={handleLogin}>

            <div className="mb-3">
              <label className="form-label">Email address</label>
              <input
                type="email"
                className="form-control"
                value={email}
                onChange={(e)=>setEmail(e.target.value)}
              />
            </div>

            <div className="mb-3">
              <label className="form-label">Password</label>
              <input
                type="password"
                className="form-control"
                value={password}
                onChange={(e)=>setPassword(e.target.value)}
              />
            </div>

            <div className="mb-3 form-check">
              <input type="checkbox" className="form-check-input" />
              <label className="form-check-label">
                Remember me
              </label>
            </div>

            <button type="submit" className="btn btn-primary w-100">
              Login
            </button>

          </form>

        </div>
      </div>
    </div>
  )
}

export default Login