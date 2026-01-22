import { useState } from "react";
import { api } from "../api";
import { useNavigate, Link } from "react-router-dom";
import "../App.css";

export default function RegisterPage() {
    const [fullName, setFullName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const navigate = useNavigate();

    const handleRegister = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            await api.register(fullName, email, password);
            alert("Kayıt başarılı! Şimdi giriş yapabilirsiniz.");
            navigate("/login");
        } catch (error: any) {
            alert("Kayıt hatası: " + error.message);
        }
    };

    return (
        <div className="app-container">
            <div className="todo-card" style={{ maxWidth: "400px" }}>
                <div className="header">
                    <h1>Kayıt Ol 🚀</h1>
                    <p>BangPlan ailesine katıl</p>
                </div>
                <div className="content">
                    <form onSubmit={handleRegister} style={{ display: "flex", flexDirection: "column", gap: "15px" }}>
                        <input type="text" className="todo-input" placeholder="Ad Soyad" value={fullName} onChange={(e) => setFullName(e.target.value)} required />
                        <input type="email" className="todo-input" placeholder="E-posta" value={email} onChange={(e) => setEmail(e.target.value)} required />
                        <input type="password" className="todo-input" placeholder="Şifre (En az 6 karakter)" value={password} onChange={(e) => setPassword(e.target.value)} required />
                        <button type="submit" className="add-btn" style={{ width: "100%", marginTop: "10px" }}>KAYIT OL</button>
                    </form>
                    <p style={{ textAlign: "center", marginTop: "20px", fontSize: "14px" }}>
                        Zaten üye misin? <Link to="/login" style={{ color: "#667eea", fontWeight: "bold" }}>Giriş Yap</Link>
                    </p>
                </div>
            </div>
        </div>
    );
}