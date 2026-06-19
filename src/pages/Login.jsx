import { useState } from "react";
import api from "../services/api"; 
import { useNavigate } from "react-router-dom";

function Login() {
  const navigate = useNavigate();

  const [credentials, setCredentials] = useState({
    email: "",
    password: ""
  });

  function handleChange(e) {
    setCredentials({
      ...credentials,
      [e.target.name]: e.target.value
    });
  }

  async function handleLogin(e) {
    e.preventDefault();
    try {
      
      const res = await api.get("/users");
      
      
      const user = res.data.find(
        (u) => u.email === credentials.email && u.password === credentials.password
      );

      if (user) {
       
        localStorage.setItem("user", JSON.stringify(user));
        alert("Login successful!");
        navigate("/");
        window.location.reload(); 
      } else {
        alert("Invalid Credentials");
      }
    } catch (error) {
      console.error("Login crash log details:", error);
      alert("Check Your Server!");
    }
  }

  return (
    <div className="auth-container">
      <div className="auth-card">
        
        <h1 style={{ textAlign: "center", color: "#eff3f5", marginBottom: "20px" }}>
          Login
        </h1>

        <form onSubmit={handleLogin}>
          <input
            type="email"
            name="email" 
            placeholder="Email"
            value={credentials.email}
            onChange={handleChange}
            required
          />

          <input
            type="password"
            name="password"
            placeholder="Password"
            value={credentials.password}
            onChange={handleChange}
            required
          />

          <button type="submit">
            Login
          </button>
        </form>
      </div>
    </div>
  );
}

export default Login;