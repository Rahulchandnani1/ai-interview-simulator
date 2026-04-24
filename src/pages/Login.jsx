import { useState } from "react";
import { Input, Button } from "antd";
// import { loginUser } from "../api/auth";
import { useNavigate } from "react-router-dom";

function Login() {
  const [form, setForm] = useState({ email: "", password: "" });
  const navigate = useNavigate();

  const handleLogin = async () => {
    try {
    //   const res = await loginUser(form);
    //   localStorage.setItem("token", res.data.token);
      navigate("/dashboard");
    } catch (err) {
      console.error(err);
      alert("Login failed");
    }
  };

  return (
    <div style={{ maxWidth: 300, margin: "100px auto" }}>
      <Input
        placeholder="Email"
        onChange={(e) => setForm({ ...form, email: e.target.value })}
      />
      <Input.Password
        placeholder="Password"
        style={{ marginTop: 10 }}
        onChange={(e) => setForm({ ...form, password: e.target.value })}
      />
      <Button type="primary" block style={{ marginTop: 10 }} onClick={handleLogin}>
        Login
      </Button>
    </div>
  );
}

export default Login;
