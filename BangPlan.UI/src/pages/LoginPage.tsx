import { useState } from "react";
import { api } from "../api";
import { useAuth } from "../context/AuthContext";
import { useNavigate, Link } from "react-router-dom";
import "../App.css";

export default function LoginPage() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const { login } = useAuth();
    const navigate = useNavigate();

    const handleLogin = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            const data = await api.login(email, password);
            login(data.token, data.user);
            navigate("/app"); // Başarılıysa uygulamaya git
        } catch (error) {
            alert("Giriş başarısız! E-posta veya şifre yanlış.");
        }
    };

    return (
        <div className="app-container">
            <div className="todo-card" style={{ maxWidth: "400px" }}>
                <div className="header">
                    <h1>Giriş Yap 🔐</h1>
                    <p>Planlarına geri dön</p>
                </div>
                <div className="content">
                    <form onSubmit={handleLogin} style={{ display: "flex", flexDirection: "column", gap: "15px" }}>
                        <input
                            type="email"
                            className="todo-input"
                            placeholder="E-posta Adresi"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                        />
                        <input
                            type="password"
                            className="todo-input"
                            placeholder="Şifre"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            required
                        />
                        <button type="submit" className="add-btn" style={{ width: "100%", marginTop: "10px" }}>
                            GİRİŞ YAP
                        </button>
                    </form>
                    <p style={{ textAlign: "center", marginTop: "20px", fontSize: "14px" }}>
                        Hesabın yok mu? <Link to="/register" style={{ color: "#667eea", fontWeight: "bold" }}>Kayıt Ol</Link>
                    </p>
                </div>
            </div>
        </div>
    );
}