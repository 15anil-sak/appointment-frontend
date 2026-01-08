import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const AdminLogin = () => {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const navigate = useNavigate();

    const login = async () => {
        const res = await axios.post("http://localhost:5000/auth/login", {
            email,
            password,
        });

        localStorage.setItem("token", res.data.token);
        navigate("/admin/dashboard");
    };

    return (
        <div style={{ padding: "40px", textAlign: "center" }}>
            <h2>Admin Login</h2>

            <input placeholder="Email" onChange={e => setEmail(e.target.value)} /><br /><br />
            <input type="password" placeholder="Password" onChange={e => setPassword(e.target.value)} /><br /><br />

            <button onClick={login}>Login</button>
        </div>
    );
};

export default AdminLogin;
