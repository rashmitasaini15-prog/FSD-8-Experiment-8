import axios from "axios";
import { useNavigate } from "react-router-dom";

function Login() {
  const navigate = useNavigate();

  const login = async () => {
    try {
      const res = await axios.post("http://localhost:3001/api/auth/login", {
        username: "admin",
        password: "1234"
      });

      localStorage.setItem("token", res.data.token);
      localStorage.setItem("role", res.data.role);

      navigate("/dashboard");
    } catch (err) {
      alert("Login failed");
    }
  };

  return (
    <div>
      <h2>Login Page</h2>
      <button onClick={login}>Login as Admin</button>
    </div>
  );
}

export default Login;