import { useState } from "react";
import { Input, Button } from "antd";
// import { registerUser } from "../api/auth";
import { useNavigate } from "react-router-dom";

function Register() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
  });

  const navigate = useNavigate();

  const handleRegister = async () => {
    try {
    //   await registerUser(form);
      navigate("/");
    } catch (err) {
      console.error(err);
      alert("Registration failed");
    }
  };

  return (
    <div style={{ maxWidth: 300, margin: "100px auto" }}>
      <Input
        placeholder="Name"
        onChange={(e) => setForm({ ...form, name: e.target.value })}
      />
      <Input
        placeholder="Email"
        style={{ marginTop: 10 }}
        onChange={(e) => setForm({ ...form, email: e.target.value })}
      />
      <Input.Password
        placeholder="Password"
        style={{ marginTop: 10 }}
        onChange={(e) => setForm({ ...form, password: e.target.value })}
      />
      <Button type="primary" block style={{ marginTop: 10 }} onClick={handleRegister}>
        Register
      </Button>
    </div>
  );
}

export default Register;
