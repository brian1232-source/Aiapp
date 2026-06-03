import { useState, useEffect } from 'react'
import LandingPage from './Components/LandingPage'
import MainApp from './Components/MainApp'
import './App.css'

function App() {
  const [isLoading, setIsLoading] = useState(true);
  const [isStarted, setIsStarted] = useState(false);
  const [lang, setLang] = useState('en'); // Global language state
  const [user, setUser] = useState(null); // Global user state

  useEffect(() => {
    // Simulate initial loading time
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 2000);
    return () => clearTimeout(timer);
  }, []);

  const handleAuthSuccess = (userData) => {
    setUser(userData);
    setIsStarted(true);
  };

  if (isLoading) {
    return (
      <div className="loading-screen">
        <div className="loader-content">
          <h1 className="loader-logo">Afya<span>Tech</span></h1>
          <div className="loader-bar">
            <div className="loader-progress"></div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <>
      {!isStarted ? (
        <LandingPage 
          onStartJourney={handleAuthSuccess} 
          lang={lang} 
          setLang={setLang} 
        />
      ) : (
        <MainApp lang={lang} user={user} />
      )}
    </>
  )
}

export default App
