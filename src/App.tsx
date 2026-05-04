import { useState, useEffect } from 'react';
import AuthScreen from './components/AuthScreen';
import Dashboard from './components/Dashboard';

export default function App() {
  const [currentUser, setCurrentUser] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Check if there is a logged in user in this session
    const currentEmail = localStorage.getItem("bac2026_current_user");
    if (currentEmail) {
      const storedUser = localStorage.getItem(`bac2026_user_${currentEmail}`);
      if (storedUser) {
        setCurrentUser(JSON.parse(storedUser));
      }
    }
    // Also clear the old simple auth if it exists
    localStorage.removeItem("bac2026_auth");
    
    setIsLoading(false);
  }, []);

  if (isLoading) return <div className="min-h-screen bg-[#0A0A0A]" />;

  if (!currentUser) {
    return <AuthScreen onAuthenticated={(user) => {
      setCurrentUser(user);
    }} />
  }

  return <Dashboard currentUser={currentUser} onLogout={() => {
    localStorage.removeItem("bac2026_current_user");
    setCurrentUser(null);
  }} />;
}
