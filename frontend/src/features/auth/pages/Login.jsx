
import React, { useState } from "react";
import { Link } from "react-router-dom";
import "../auth.form.scss";
import { useAuth } from "../hooks/useAuth";
import { useNavigate } from "react-router-dom";
import {useAuth} from './hooks/useAuth'

const Login = () => {

  // 1. Call all hooks first
  const { loading, handleLogin } = useAuth();
  const navigate = useNavigate()

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

 

  // 2. Define functions
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await handleLogin({ email, password });
      navigate('/')
    } catch (err) {
      alert(
        err.response?.data?.message || "Login failed"
      );
    }
  };

  // 3. Conditional rendering comes AFTER hooks
  if (loading) {
    return (
      <main>
        <h1>Loading...</h1>
      </main>
    );
  }

  // 4. Normal UI
  return (
    <main>
      <div className="form-container">
        <h1>Login</h1>

        <form onSubmit={handleSubmit}>
          <div className="input-group">
            <label htmlFor="email">Email</label>
            <input
             onChangeCapture={(e)=> {setEmail(e.target.value)}}
              type="email"
              id="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter email address"
              required
            />
          </div>

          <div className="input-group">
            <label htmlFor="password">Password</label>
            <input
            onChangeCapture={(e)=> {setPassword(e.target.value)}}
              type="password"
              id="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter Password"
              required
            />
          </div>

          <button
            type="submit"
            className="button primary-button"
            disabled={loading}
          >
            Login
          </button>
        </form>

        <p>
          Don't have an account?{" "}
          <Link to="/register">Register</Link>
        </p>
      </div>
    </main>
  );
};

export default Login;
