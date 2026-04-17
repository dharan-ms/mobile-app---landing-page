import { useState } from 'react';
import WelcomeScreen from './screens/WelcomeScreen';
import SignupScreen from './screens/SignupScreen';
import LoginScreen from './screens/LoginScreen';
import SettingsScreen from './screens/SettingsScreen';

export default function App() {
  const [currentPage, setCurrentPage] = useState('welcome');
  const [userData, setUserData] = useState({
    fullName: '',
    email: '',
    profileImage: null,
    bio: ''
  });

  const navigate = (page) => {
    setCurrentPage(page);
  };

  const updateUser = (data) => {
    setUserData(prev => ({ ...prev, ...data }));
  };

  const renderScreen = () => {
    switch (currentPage) {
      case 'welcome':
        return <WelcomeScreen onNavigate={navigate} />;
      case 'signup':
        return <SignupScreen onNavigate={navigate} onUpdateUser={updateUser} />;
      case 'login':
        return <LoginScreen onNavigate={navigate} onUpdateUser={updateUser} />;
      case 'settings':
        return <SettingsScreen onNavigate={navigate} userData={userData} onUpdateUser={updateUser} />;
      default:
        return <WelcomeScreen onNavigate={navigate} />;
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen p-4">
      <div 
        className="w-[375px] h-[812px] rounded-[40px] shadow-2xl overflow-hidden relative"
        style={{
          boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.25), 0 0 0 1px rgba(0, 0, 0, 0.05)'
        }}
      >
        <video
          autoPlay
          loop
          muted
          playsInline
          className="absolute inset-0 w-full h-full object-cover"
        >
          <source src="/background.mp4" type="video/mp4" />
        </video>
        
        <div className="absolute inset-0 bg-black/50" />
        
        <div className="relative z-10 w-full h-full overflow-hidden">
          {renderScreen()}
        </div>
      </div>
    </div>
  );
}
