import React, { useState } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { 
  faHome, 
  faUserCircle, 
  faCalendarCheck, 
  faComments, 
  faChartBar,
  faSignOutAlt,
  faPlus,
  faChartLine,
  faPaperPlane,
  faExclamationTriangle,
  faPhoneAlt,
  faUtensils
} from '@fortawesome/free-solid-svg-icons';
import './MainApp.css';

export default function MainApp({ lang, user }) {
  const [step, setStep] = useState('onboarding');
  const [activeTab, setActiveTab] = useState('dashboard');
  const [userData, setUserData] = useState({ months: '', livelihood: '' });
  const [messages, setMessages] = useState([]);
  const [inputValue, setInputValue] = useState('');
  const [healthLogs, setHealthLogs] = useState([
    { date: '2026-05-20', weight: 68, bp: '110/70' },
    { date: '2026-05-27', weight: 68.5, bp: '115/75' },
  ]);
  const [newLog, setNewLog] = useState({ weight: '', bp: '' });

  // --- AI Chat Logic (4D Framework) ---

  const identifyDangerSigns = (message) => {
    const signs = [];
    const lowerMsg = message.toLowerCase();
    if (lowerMsg.includes('bleeding') || lowerMsg.includes('spotting')) signs.push('Vaginal bleeding/spotting');
    if (lowerMsg.includes('severe pain') || lowerMsg.includes('severe headache')) signs.push('Severe pain or headache');
    if (lowerMsg.includes('swelling') && lowerMsg.includes('face')) signs.push('Facial swelling (pre-eclampsia risk)');
    if (lowerMsg.includes('very depressed') || lowerMsg.includes('suicidal')) signs.push('Mental health crisis');
    if (lowerMsg.includes('fever') || lowerMsg.includes('chills')) signs.push('Fever or chills (Malaria risk)');
    if (lowerMsg.includes('baby not moving') || lowerMsg.includes('reduced movement')) signs.push('Reduced baby movement');
    return signs;
  };

  const getEmpathy = (message) => {
    const lowerMsg = message.toLowerCase();
    if (lowerMsg.includes('tired') || lowerMsg.includes('dizzy')) return "Kufa kwa uzoefu (tiredness is real at Month " + userData.months + ") 💚";
    if (lowerMsg.includes('pain') || lowerMsg.includes('bleeding')) return "Hii ni hali ngumu, lakini unaweza (this is tough, but you can) 💪";
    if (lowerMsg.includes('kick')) return "Mtoto akicheza na kupiga teke ni ishara nzuri ya afya na nguvu! (Baby kicking is a great sign of health!) 🦶✨";
    if (lowerMsg.includes('bored')) return "Siku zinaweza kuwa ndefu unapongoja mgeni wako, lakini tuko hapa nawe (Waiting can be long, but we are with you) 🤝";
    return "Wasiwasi ni kawaida (worry is normal), we'll figure this together 🤝";
  };

  const getAffordableActions = (message) => {
    const actions = [];
    const lowerMsg = message.toLowerCase();

    if (lowerMsg.includes('weak')) {
      actions.push('Drink warm uji (porridge) or tea with a little sugar for a quick energy boost.');
      actions.push('Eat iron-rich foods like managu, terere, or ndengu (mung beans).');
    }
    if (lowerMsg.includes('kick')) {
      actions.push('If the kicks are uncomfortable, try changing your sitting or lying position.');
      actions.push('Try lying on your left side; it improves blood flow to the baby.');
    }
    if (lowerMsg.includes('bored')) {
      actions.push('Talk or sing to your baby! They can hear your voice and it helps you bond.');
      actions.push('Listen to the radio or visit a trusted neighbor for a short chat.');
    }

    if (userData.livelihood.toLowerCase().includes('vendor') || userData.livelihood.toLowerCase().includes('soko')) {
      actions.push('Rest 1 hour after market work if possible');
      actions.push('Use M-Pesa to save small amounts (KES 50-100) daily for clinic fees.');
    } else {
      if (actions.length === 0) actions.push('Drink 8 cups of clean water daily for strength.');
    }
    actions.push('Ensure you sleep under a treated mosquito net every night.');
    return actions;
  };

  const handleSendMessage = (e) => {
    e.preventDefault();
    if (!inputValue.trim()) return;

    const userMsg = { sender: 'user', text: inputValue };
    setMessages(prev => [...prev, userMsg]);

    // Generate Response
    const dangerSigns = identifyDangerSigns(inputValue);
    const empathy = getEmpathy(inputValue);
    const actions = getAffordableActions(inputValue);

    let aiText = `${empathy}\n\n`;
    if (dangerSigns.length > 0) {
      aiText += `🚨 URGENT - Tell a midwife NOW if you have:\n` + dangerSigns.map(s => `• ${s}`).join('\n') + `\n\n📱 Call Midwife Mary: +254 712 555 333\n\n`;
    }
    aiText += `✅ What you can do TODAY:\n` + actions.map((a, i) => `${i + 1}. ${a}`).join('\n');
    aiText += `\n\n⚠️ Kama uchungu unazidi, tafadhali nenda hospitali mara moja (If pain increases, please visit a doctor immediately).`;

    setTimeout(() => {
      setMessages(prev => [...prev, { 
        sender: 'afya', 
        text: aiText, 
        isUrgent: dangerSigns.length > 0 
      }]);
    }, 800);

    setInputValue('');
  };

  const startDashboard = () => {
    setStep('dashboard');
    setMessages([{
      sender: 'afya',
      text: `Habari Mama! I'm your Afya Assistant. Supporting your journey as a ${userData.livelihood}. How are you feeling today?`,
    }]);
  };

  const translations = {
    en: {
      welcome: "Welcome, Mama!",
      onboardingSubtitle: "Tell us a bit about your journey",
      monthsLabel: "How many months pregnant are you?",
      selectMonths: "Select Months",
      livelihoodLabel: "What is your livelihood/occupation?",
      livelihoodPlaceholder: "e.g. Market vendor, Farmer",
      goDashboard: "Go to Dashboard",
      morning: "Good morning, Mama",
      afternoon: "Good afternoon, Mama",
      evening: "Good evening, Mama",
      supportText: `Support for your work as a ${userData.livelihood} and your health.`,
      babyProgress: "Baby's Progress",
      monthOf: `Month ${userData.months} of 9`,
      heartRate: "Heart Rate",
      weightGain: "Weight Gain",
      upcomingApts: "Upcoming Appointments",
      pastApts: "Past Visits",
      prenatalCheckup: "Prenatal Checkup",
      generalHospital: "General Hospital",
      confirmed: "Confirmed",
      askAi: "Ask Afya AI Assistant",
      aiQuestion: "What should I eat for breakfast today for better iron absorption?",
      nutrition: "Nutrition",
      nutritionTitle: "Nutrition Guide",
      nutritionSubtitle: "Healthy local foods for you and your baby",
      foods: [
        { name: "Managu (Nightshade)", benefits: "High in Iron and Vitamin C. Prevents anemia and boosts immunity." },
        { name: "Terere (Amaranth)", benefits: "Rich in Calcium and Protein. Vital for baby's bone development." },
        { name: "Ndengu (Mung Beans)", benefits: "Excellent source of Folate and Fiber. Supports brain development." },
        { name: "Uji (Porridge)", benefits: "Provides essential energy and keeps you hydrated throughout the day." },
        { name: "Sukuma Wiki (Kales)", benefits: "Vitamin A and K. Good for baby's vision and blood health." },
        { name: "Traditional Eggs", benefits: "Excellent protein and Choline for baby's brain health." }
      ],
      healthStatsTitle: "Health Statistics",
      latestReadings: "Latest Readings",
      history: "History",
      addLog: "Add New Log",
      weightLabel: "Weight (kg)",
      bpLabel: "Blood Pressure (e.g. 120/80)",
      nameLabel: "Full Name",
      emailLabel: "Email Address",
      profileTitle: "My Profile",
      accountInfo: "Account Information",
      pregnancyInfo: "Pregnancy Information",
      updateProfile: "Update Profile"
    },
    sw: {
      welcome: "Karibu, Mama!",
      onboardingSubtitle: "Tueleze kidogo kuhusu safari yako",
      monthsLabel: "Una mimba ya miezi mingapi?",
      selectMonths: "Chagua Miezi",
      livelihoodLabel: "Kazi yako ni nini?",
      livelihoodPlaceholder: "mfano. Muuza soko, Mkulima",
      goDashboard: "Nenda kwenye Dashibodi",
      morning: "Habari ya asubuhi, Mama",
      afternoon: "Habari ya mchana, Mama",
      evening: "Habari ya jioni, Mama",
      supportText: `Usaidizi kwa kazi yako kama ${userData.livelihood} na afya yako.`,
      babyProgress: "Maendeleo ya Mtoto",
      monthOf: `Mwezi ${userData.months} wa 9`,
      heartRate: "Mapigo ya Moyo",
      weightGain: "Kuongezeka kwa Uzito",
      upcomingApts: "Miadi Inayokuja",
      pastApts: "Ziara za Kale",
      prenatalCheckup: "Uchunguzi wa Kabla ya Uzazi",
      generalHospital: "Hospitali Kuu",
      confirmed: "Imethibitishwa",
      askAi: "Muulize Msaidizi wa Afya wa AI",
      aiQuestion: "Nile nini kwa kiamsha kinywa leo ili nipate madini ya chuma vizuri?",
      nutrition: "Lishe",
      nutritionTitle: "Mwongozo wa Lishe",
      nutritionSubtitle: "Vyakula vya kienyeji vyenye afya kwako na mtoto wako",
      foods: [
        { name: "Managu", benefits: "Ina madini ya chuma na Vitamini C kwa wingi. Husaidia kuzuia upungufu wa damu." },
        { name: "Terere", benefits: "Ina kalsiamu na protini nyingi. Muhimu kwa ukuaji wa mifupa ya mtoto." },
        { name: "Ndengu", benefits: "Chanzo bora cha Folate na Nyuzi. Husaidia ukuaji wa ubongo wa mtoto." },
        { name: "Uji", benefits: "Hutoa nishati muhimu na kukuweka na maji ya kutosha mwilini." },
        { name: "Sukuma Wiki", benefits: "Vitamini A na K. Ni nzuri kwa uoni wa mtoto na afya ya damu." },
        { name: "Mayai ya Kienyeji", benefits: "Protini bora na Choline kwa ajili ya afya ya ubongo wa mtoto." }
      ],
      healthStatsTitle: "Takwimu za Afya",
      latestReadings: "Vipimo vya Karibuni",
      history: "Historia",
      addLog: "Ongeza Kumbukumbu",
      weightLabel: "Uzito (kg)",
      bpLabel: "Shinikizo la Damu (mfano. 120/80)",
      nameLabel: "Jina Kamili",
      emailLabel: "Barua Pepe",
      profileTitle: "Wasifu Wangu",
      accountInfo: "Habari za Akaunti",
      pregnancyInfo: "Habari za Mimba",
      updateProfile: "Sasisha Wasifu"
    }
  };

  const t = translations[lang] || translations.en;

  const handleAddLog = (e) => {
    e.preventDefault();
    if (!newLog.weight || !newLog.bp) return;
    const log = { ...newLog, date: new Date().toISOString().split('T')[0] };
    setHealthLogs([log, ...healthLogs]);
    setNewLog({ weight: '', bp: '' });
  };

  const getGreeting = () => {
    const hour = new Date().getHours();
    const base = hour < 12 ? t.morning : hour < 18 ? t.afternoon : t.evening;
    return `${base}, ${user?.name || 'Mama'}`;
  };

  if (step === 'onboarding') {
    return (
      <div className="onboarding-container">
        <div className="onboarding-card">
          <div className="navbar-brand mb-8 justify-center">
            <FontAwesomeIcon icon={faChartLine} className="brand-icon" />
            <span className="brand-text">Afya<span className="brand-highlight">Tech</span></span>
          </div>
          <h2 className="onboarding-title">{t.welcome}</h2>
          <p className="onboarding-subtitle">{t.onboardingSubtitle}</p>
          
          <div className="form-group">
            <label>{t.monthsLabel}</label>
            <select 
              value={userData.months}
              onChange={(e) => setUserData({...userData, months: e.target.value})}
              className="onboarding-input"
            >
              <option value="">{t.selectMonths}</option>
              {[1,2,3,4,5,6,7,8,9].map(m => <option key={m} value={m}>{m} Months</option>)}
            </select>
          </div>

          <div className="form-group">
            <label>{t.livelihoodLabel}</label>
            <input 
              type="text" 
              placeholder={t.livelihoodPlaceholder}
              value={userData.livelihood}
              onChange={(e) => setUserData({...userData, livelihood: e.target.value})}
              className="onboarding-input"
            />
          </div>

          <button 
            className="onboarding-btn"
            disabled={!userData.months || !userData.livelihood}
            onClick={startDashboard}
          >
            {t.goDashboard}
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="main-app">
      {/* Sidebar Navigation */}
      <aside className="sidebar">
        <div className="sidebar-brand">
          <div className="navbar-brand">
            <FontAwesomeIcon icon={faChartLine} className="brand-icon" />
            <span className="brand-text">Afya<span className="brand-highlight">Tech</span></span>
          </div>
        </div>
        <nav className="sidebar-nav">
          <a 
            href="#" 
            className={`nav-item ${activeTab === 'dashboard' ? 'active' : ''}`}
            onClick={(e) => { e.preventDefault(); setActiveTab('dashboard'); }}
          >
            <FontAwesomeIcon icon={faHome} className="nav-icon" /> Dashboard
          </a>
          <a 
            href="#" 
            className={`nav-item ${activeTab === 'appointments' ? 'active' : ''}`}
            onClick={(e) => { e.preventDefault(); setActiveTab('appointments'); }}
          >
            <FontAwesomeIcon icon={faCalendarCheck} className="nav-icon" /> Appointments
          </a>
          <a 
            href="#" 
            className={`nav-item ${activeTab === 'chat' ? 'active' : ''}`}
            onClick={(e) => { e.preventDefault(); setActiveTab('chat'); }}
          >
            <FontAwesomeIcon icon={faComments} className="nav-icon" /> AI Chat
          </a>
          <a 
            href="#" 
            className={`nav-item ${activeTab === 'stats' ? 'active' : ''}`}
            onClick={(e) => { e.preventDefault(); setActiveTab('stats'); }}
          >
            <FontAwesomeIcon icon={faChartBar} className="nav-icon" /> Health Stats
          </a>
          <a 
            href="#" 
            className={`nav-item ${activeTab === 'nutrition' ? 'active' : ''}`}
            onClick={(e) => { e.preventDefault(); setActiveTab('nutrition'); }}
          >
            <FontAwesomeIcon icon={faUtensils} className="nav-icon" /> {t.nutrition}
          </a>
          <a 
            href="#" 
            className={`nav-item ${activeTab === 'profile' ? 'active' : ''}`}
            onClick={(e) => { e.preventDefault(); setActiveTab('profile'); }}
          >
            <FontAwesomeIcon icon={faUserCircle} className="nav-icon" /> Profile
          </a>
        </nav>
        <div className="sidebar-footer">
          <button className="logout-btn" onClick={() => window.location.reload()}>
            <FontAwesomeIcon icon={faSignOutAlt} /> Logout
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="content">
        {activeTab === 'dashboard' ? (
          <>
        <header className="content-header">
          <div className="welcome-msg">
            <h1>{getGreeting()}</h1>
            <p>{t.supportText}</p>
          </div>
          <div className="header-actions">
            <button className="add-log-btn" onClick={() => setActiveTab('stats')}>
              <FontAwesomeIcon icon={faPlus} /> Daily Log
            </button>
          </div>
        </header>

        <section className="stats-grid">
          <div className="stat-card">
            <h3>{t.babyProgress}</h3>
            <div className="progress-container">
              <div className="progress-bar" style={{ width: `${(userData.months / 9) * 100}%` }}></div>
            </div>
            <p>{t.monthOf}</p>
          </div>
          <div className="stat-card">
            <h3>{t.heartRate}</h3>
            <div className="stat-value">118 <span className="stat-unit">bpm</span></div>
            <p className="stat-status positive">Stable</p>
          </div>
          <div className="stat-card">
            <h3>{t.weightGain}</h3>
            <div className="stat-value">{healthLogs[0]?.weight || '--'} <span className="stat-unit">kg</span></div>
            <p className="stat-status neutral">On Track</p>
          </div>
        </section>
            {/* Mini Appointments Preview on Dashboard */}
            <section className="appointments-section">
              <div className="section-card">
                <h3>{t.upcomingApts}</h3>
                <div className="appointment-list">
                  <div className="appointment-item">
                    <div className="apt-date">Jun 15</div>
                    <div className="apt-details">
                      <strong>{t.prenatalCheckup}</strong>
                      <span>{t.generalHospital} • 09:00 AM</span>
                    </div>
                    <div className="apt-status">{t.confirmed}</div>
                  </div>
                </div>
                <button 
                  className="onboarding-btn" 
                  style={{ marginTop: '1.5rem', background: 'none', color: '#0056b3', border: '1px solid #0056b3', padding: '0.5rem' }}
                  onClick={() => setActiveTab('appointments')}
                >
                  View All Appointments
                </button>
              </div>
            </section>

        <section className="ai-assistant-preview">
          <div className="ai-card">
            <div className="ai-icon">
              <FontAwesomeIcon icon={faComments} />
            </div>
            <div className="ai-text">
              <h3>{t.askAi}</h3>
              <p>"{t.aiQuestion}"</p>
            </div>
            <button className="ask-btn" onClick={() => setActiveTab('chat')}>Chat Now</button>
          </div>
        </section>
          </>
        ) : activeTab === 'appointments' ? (
          <div className="appointments-grid">
            <div className="section-card">
              <h3>{t.pastApts}</h3>
              <div className="appointment-list">
                <div className="appointment-item">
                  <div className="apt-date" style={{ background: '#64748b' }}>May 10</div>
                  <div className="apt-details">
                    <strong>{t.prenatalCheckup}</strong>
                    <span>{t.generalHospital} • 10:30 AM</span>
                  </div>
                  <div className="apt-status" style={{ background: '#f1f5f9', color: '#64748b' }}>{t.confirmed}</div>
                </div>
              </div>
            </div>

            <div className="section-card">
              <h3>{t.upcomingApts}</h3>
              <div className="appointment-list">
                <div className="appointment-item">
                  <div className="apt-date">Jun 15</div>
                  <div className="apt-details">
                    <strong>{t.prenatalCheckup}</strong>
                    <span>{t.generalHospital} • 09:00 AM</span>
                  </div>
                  <div className="apt-status">{t.confirmed}</div>
                </div>
              </div>
            </div>
          </div>
        ) : activeTab === 'chat' ? (
          <div className="chat-container">
            <div className="chat-messages">
              {messages.map((msg, i) => (
                <div key={i} className={`message-wrapper ${msg.sender}`}>
                  <div className={`message-bubble ${msg.isUrgent ? 'urgent' : ''}`}>
                    {msg.isUrgent && (
                      <div className="urgent-tag">
                        <FontAwesomeIcon icon={faExclamationTriangle} /> URGENT
                      </div>
                    )}
                    <p className="message-text">{msg.text}</p>
                  </div>
                </div>
              ))}
            </div>
            <form className="chat-input-form" onSubmit={handleSendMessage}>
              <input 
                type="text" 
                placeholder="Ask about symptoms, diet, or worries..."
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
              />
              <button type="submit" className="send-button">
                <FontAwesomeIcon icon={faPaperPlane} />
              </button>
            </form>
            <div className="chat-footer-info">
              <FontAwesomeIcon icon={faPhoneAlt} /> Emergency? Call Midwife: +254 712 555 333
            </div>
          </div>
        ) : activeTab === 'nutrition' ? (
          <section className="nutrition-section">
            <div className="welcome-msg">
              <h1>{t.nutritionTitle}</h1>
              <p>{t.nutritionSubtitle}</p>
            </div>
            <div className="nutrition-grid">
              {t.foods.map((food, index) => (
                <div key={index} className="food-card">
                  <div className="food-header">
                    <div className="food-icon-circle">
                      <FontAwesomeIcon icon={faUtensils} />
                    </div>
                    <h3 className="food-name">{food.name}</h3>
                  </div>
                  <p className="food-benefits">{food.benefits}</p>
                </div>
              ))}
            </div>
          </section>
        ) : activeTab === 'stats' ? (
          <section className="stats-section">
            <div className="welcome-msg">
              <h1>{t.healthStatsTitle}</h1>
            </div>

            <div className="appointments-grid">
              <div className="section-card">
                <h3>{t.addLog}</h3>
                <form onSubmit={handleAddLog} className="auth-form" style={{ marginTop: '1rem' }}>
                  <div className="form-group">
                    <label>{t.weightLabel}</label>
                    <input 
                      type="number" 
                      step="0.1"
                      value={newLog.weight}
                      onChange={(e) => setNewLog({...newLog, weight: e.target.value})}
                      placeholder="65.5"
                    />
                  </div>
                  <div className="form-group">
                    <label>{t.bpLabel}</label>
                    <input 
                      type="text" 
                      value={newLog.bp}
                      onChange={(e) => setNewLog({...newLog, bp: e.target.value})}
                      placeholder="120/80"
                    />
                  </div>
                  <button type="submit" className="onboarding-btn">{t.addLog}</button>
                </form>
              </div>

              <div className="section-card">
                <h3>{t.history}</h3>
                <div className="appointment-list">
                  {healthLogs.map((log, index) => (
                    <div key={index} className="appointment-item" style={{ marginBottom: '1rem' }}>
                      <div className="apt-date" style={{ background: index === 0 ? 'var(--primary)' : '#64748b' }}>
                        {log.date.split('-')[2]}/{log.date.split('-')[1]}
                      </div>
                      <div className="apt-details">
                        <strong>{log.weight} kg</strong>
                        <span>{t.bpLabel}: {log.bp}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </section>
        ) : activeTab === 'profile' ? (
          <section className="profile-section">
            <div className="welcome-msg">
              <h1>{t.profileTitle}</h1>
            </div>

            <div className="appointments-grid">
              <div className="section-card">
                <h3>{t.accountInfo}</h3>
                <div className="form-group" style={{ marginTop: '1.5rem', textAlign: 'left' }}>
                  <label>{t.nameLabel}</label>
                  <p style={{ fontWeight: '700', fontSize: '1.1rem', marginBottom: '1rem', marginTop: '0.25rem' }}>{user?.name}</p>
                  
                  <label>{t.emailLabel}</label>
                  <p style={{ fontWeight: '700', fontSize: '1.1rem', marginTop: '0.25rem' }}>{user?.email}</p>
                </div>
              </div>

              <div className="section-card">
                <h3>{t.pregnancyInfo}</h3>
                <form className="auth-form" style={{ marginTop: '1rem' }} onSubmit={(e) => e.preventDefault()}>
                  <div className="form-group">
                    <label>{t.monthsLabel}</label>
                    <select 
                      value={userData.months}
                      onChange={(e) => setUserData({...userData, months: e.target.value})}
                      className="onboarding-input"
                    >
                      {[1,2,3,4,5,6,7,8,9].map(m => <option key={m} value={m}>{m} Months</option>)}
                    </select>
                  </div>

                  <div className="form-group">
                    <label>{t.livelihoodLabel}</label>
                    <input 
                      type="text" 
                      value={userData.livelihood}
                      onChange={(e) => setUserData({...userData, livelihood: e.target.value})}
                      className="onboarding-input"
                    />
                  </div>
                  <button type="button" className="onboarding-btn" onClick={() => setActiveTab('dashboard')}>
                    {t.updateProfile}
                  </button>
                </form>
              </div>
            </div>
          </section>
        ) : (
          <div className="welcome-msg">
            <h1>{activeTab.charAt(0).toUpperCase() + activeTab.slice(1)}</h1>
            <p>This section is currently under development.</p>
          </div>
        )}
      </main>
    </div>
  );
}