import React, { useState } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { 
  faChartLine,
  faShieldHalved,
  faBolt,
  faPhone,
  faArrowRight,
  faTimes
} from '@fortawesome/free-solid-svg-icons';
import preImg from '../assets/pre.jpg';
import './LandingPage.css';

export default function LandingPage({ onStartJourney, lang, setLang }) {
  const [authMode, setAuthMode] = useState('none'); // 'none', 'login', 'register'
  const [formData, setFormData] = useState({ name: '', email: '', password: '' });
  const [error, setError] = useState('');

  const content = {
    en: {
      heroTitle: "Your Health, Intelligently Supported.",
      heroSubtitle: "AfyaTech provides AI-driven maternal support and real-time triage for Kenyan communities. Secure, localized, and always there for you.",
      heroButton: "Start Your Journey",
      featuresTitle: "Why Mamas Trust AfyaTech",
      login: "Login",
      register: "Register",
      langLabel: "Kiswahili",
      loginTitle: "Welcome Back",
      registerTitle: "Create Account",
      emailLabel: "Email Address",
      passwordLabel: "Password",
      nameLabel: "Full Name",
      submitLogin: "Login",
      submitRegister: "Sign Up",
      toggleToRegister: "Don't have an account? Sign up",
      toggleToLogin: "Already have an account? Login",
      features: [
        { title: "Data Sovereignty", desc: "Your medical records stay within Kenya. We follow the Data Protection Act to keep your information private." },
        { title: "Real-time Triage", desc: "Our AI scout detects emergency symptoms instantly and alerts local midwives to ensure you get care." },
        { title: "Midwife-in-the-Loop", desc: "We don't replace doctors. We bridge the gap between you and your nearest clinical professional." }
      ]
    },
    sw: {
      heroTitle: "Afya Yako, Ikisaidiwa na Akili Bandia.",
      heroSubtitle: "AfyaTech hutoa usaidizi wa uzazi na uchunguzi wa dharura kwa jamii za Kenya. Salama, ya nyumbani, na inapatikana kila wakati.",
      heroButton: "Anza Safari Yako",
      featuresTitle: "Kwa Nini Akina Mama Wanaamini AfyaTech",
      login: "Ingia",
      register: "Jisajili",
      langLabel: "English",
      loginTitle: "Karibu Tena",
      registerTitle: "Unda Akaunti",
      emailLabel: "Barua Pepe",
      passwordLabel: "Nywila",
      nameLabel: "Jina Kamili",
      submitLogin: "Ingia",
      submitRegister: "Jisajili",
      toggleToRegister: "Hauna akaunti? Jisajili",
      toggleToLogin: "Tayari unayo akaunti? Ingia",
      features: [
        { title: "Uhuru wa Data", desc: "Rekodi zako za matibabu zinabaki Kenya. Tunafuata Sheria ya Kulinda Data ili kuweka siri zako." },
        { title: "Uchunguzi wa Haraka", desc: "AI yetu hugundua dalili za hatari mara moja na kuwataarifu wakunga wa karibu ili upate huduma." },
        { title: "Msaada wa Mkunga", desc: "Hatumtoi daktari. Tunajenga daraja kati yako na mtaalamu wa matibabu aliye karibu nawe." }
      ]
    }
  };

  const t = content[lang];

  const handleAuthSubmit = (e) => {
    e.preventDefault();
    setError('');

    // Get existing users from localStorage or initialize an empty array
    const storedUsers = JSON.parse(localStorage.getItem('afya_tech_users') || '[]');

    if (authMode === 'register') {
      const userExists = storedUsers.find(u => u.email === formData.email);
      if (userExists) {
        setError(lang === 'sw' ? 'Mtumiaji tayari yupo' : 'User already exists');
        return;
      }
      
      storedUsers.push({ ...formData });
      localStorage.setItem('afya_tech_users', JSON.stringify(storedUsers));
      setAuthMode('none');
      onStartJourney({ name: formData.name, email: formData.email });
    } else {
      const user = storedUsers.find(u => u.email === formData.email && u.password === formData.password);
      if (!user) {
        setError(lang === 'sw' ? 'Maelezo si sahihi' : 'Invalid credentials');
        return;
      }
      setAuthMode('none');
      onStartJourney({ name: user.name, email: user.email });
    }
  };

  return (
    <div className="landing-page">
      {/* Navigation */}
      <nav className="navbar">
        <div className="navbar-brand">
          <FontAwesomeIcon icon={faChartLine} className="brand-icon" />
          <span className="brand-text">Afya<span className="brand-highlight">Tech</span></span>
        </div>
        <div className="navbar-actions">
          <div className="auth-group">
            <button className="nav-login" onClick={() => setAuthMode('login')}>{t.login}</button>
            <button className="nav-register" onClick={() => setAuthMode('register')}>{t.register}</button>
          </div>
          <button className="lang-switch" onClick={() => setLang(lang === 'en' ? 'sw' : 'en')}>
            {t.langLabel}
          </button>
        </div>
      </nav>

      <header className="hero">
        <div className="hero-content text-left">
          <h1 className="hero-title">
            {t.heroTitle.split(',')[0]}, <span className="hero-highlight">{t.heroTitle.split(',')[1]}</span>
          </h1>
          <p className="hero-subtitle">
            {t.heroSubtitle}
          </p>
          <button 
            onClick={onStartJourney}
            className="hero-button"
          > 
            {t.heroButton} <FontAwesomeIcon icon={faArrowRight} />
          </button>
        </div>
        <div className="hero-image-wrapper">
          <img src={preImg} alt="Pregnant Woman" className="hero-image" />
        </div>
      </header>

      {/* Features Grid */}
      <section className="features-section" id="features"> 
        <h2 className="features-title">{t.featuresTitle}</h2>
        <div className="features-grid">
          <FeatureCard 
            icon={<FontAwesomeIcon icon={faShieldHalved} className="text-blue-600" />} 
            title={t.features[0].title} 
            desc={t.features[0].desc} 
          />
          <FeatureCard 
            icon={<FontAwesomeIcon icon={faBolt} className="text-yellow-600" />} 
            title={t.features[1].title} 
            desc={t.features[1].desc} 
          />
          <FeatureCard 
            icon={<FontAwesomeIcon icon={faPhone} className="text-red-600" />} 
            title={t.features[2].title} 
            desc={t.features[2].desc} 
          />
        </div>
      </section>

      <footer className="footer">
        © 2026 AfyaTech Kenya. Building a healthier future for every mother.
      </footer>

      {/* Auth Modal Overlay */}
      {authMode !== 'none' && (
        <div className="auth-overlay" onClick={() => setAuthMode('none')}>
          <div className="auth-modal" onClick={e => e.stopPropagation()}>
            <button className="modal-close" onClick={() => setAuthMode('none')}>
              <FontAwesomeIcon icon={faTimes} />
            </button>
            <h2 className="modal-title">
              {authMode === 'login' ? t.loginTitle : t.registerTitle}
            </h2>
            {error && <p style={{ color: '#ef4444', textAlign: 'center', marginBottom: '1rem', fontSize: '0.875rem' }}>{error}</p>}
            <form className="auth-form" onSubmit={handleAuthSubmit}>
              {authMode === 'register' && (
                <div className="form-group">
                  <label>{t.nameLabel}</label>
                  <input 
                    type="text" 
                    placeholder="John Doe" 
                    required 
                    value={formData.name}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                  />
                </div>
              )}
              <div className="form-group">
                <label>{t.emailLabel}</label>
                <input 
                  type="email" 
                  placeholder="example@gmail.com" 
                  required 
                  value={formData.email}
                  onChange={(e) => setFormData({...formData, email: e.target.value})}
                />
              </div>
              <div className="form-group">
                <label>{t.passwordLabel}</label>
                <input 
                  type="password" 
                  placeholder="••••••••" 
                  required 
                  value={formData.password}
                  onChange={(e) => setFormData({...formData, password: e.target.value})}
                />
              </div>
              <button type="submit" className="auth-submit">
                {authMode === 'login' ? t.submitLogin : t.submitRegister}
              </button>
            </form>
            <p className="auth-toggle">
              {authMode === 'login' ? (
                <>
                  {t.toggleToRegister}{' '}
                  <span className="toggle-link" onClick={() => setAuthMode('register')}>
                    {t.register}
                  </span>
                </>
              ) : (
                <>
                  {t.toggleToLogin}{' '}
                  <span className="toggle-link" onClick={() => setAuthMode('login')}>
                    {t.login}
                  </span>
                </>
              )}
            </p>
          </div>
        </div>
      )}
    </div>
  );
}

function FeatureCard({ icon, title, desc }) {
  return (
    <div className="feature-card">
      <div className="feature-icon">{icon}</div>
      <h3 className="feature-title">{title}</h3>
      <p className="feature-desc">{desc}</p>
    </div>
  );
}