import { Link } from 'react-router-dom';
import '../App.css'; // Aynı CSS dosyasını kullanacağız, altına eklemeler yapacağız

export default function LandingPage() {
    return (
        <div className="landing-container">
            {/* Navbar */}
            <nav className="navbar">
                <div className="logo">BangPlan 🚀</div>
                <div className="nav-links">
                    {/* Giriş Yap butonu Dashboard'a yönlendirecek şimdilik */}
                    <Link to="/app" className="login-btn">Giriş Yap</Link>
                </div>
            </nav>

            {/* Hero Section (Ana Vitrin) */}
            <header className="hero-section">
                <div className="hero-content">
                    <h1>Geleceğini Şansa Bırakma,<br /> <span className="highlight">BangPlan</span> ile Tasarla.</h1>
                    <p>
                        Üniversite öğrencileri ve kendini geliştirmek isteyenler için yapay zeka destekli,
                        kişiselleştirilmiş çalışma programı oluşturucu.
                    </p>
                    <Link to="/app" className="cta-btn">Hemen Başla</Link>
                </div>
            </header>

            {/* Features Section (Özellikler) */}
            <section className="features-section">
                <div className="feature-card">
                    <h3>🎯 Hedef Odaklı</h3>
                    <p>Sadece hedefini gir, gününü nasıl planlaman gerektiğini biz hesaplayalım.</p>
                </div>
                <div className="feature-card">
                    <h3>📅 Akıllı Takvim</h3>
                    <p>Günlük, haftalık ve aylık programların otomatik olarak optimize edilir.</p>
                </div>
                <div className="feature-card">
                    <h3>📈 İlerleme Takibi</h3>
                    <p>Neyi ne kadar başardığını gör, motivasyonunu asla kaybetme.</p>
                </div>
            </section>

            <footer className="footer">
                <p>&copy; 2024 BangPlan. Tüm hakları saklıdır.</p>
            </footer>
        </div>
    );
}