import React, { useState, useEffect } from 'react';
import { useLanguage } from './context/LanguageContext';
import { useAuth } from './context/AuthContext';

import TopNavBar from './components/TopNavBar';
import SideNavBar from './components/SideNavBar';
import ChatList from './components/ChatList';
import ChatArea from './components/ChatArea';
import CRMProfile from './components/CRMProfile';
import SettingsModal from './components/SettingsModal';
import SalesAIDashboard from './components/SalesAIDashboard';
import SupportAIDashboard from './components/SupportAIDashboard';
import ContactsView from './components/ContactsView';
import AnalyticsView from './components/AnalyticsView';
import TeamView from './components/TeamView';
import LoginScreen from './components/LoginScreen';
import { initialThreads, initialMessages, defaultSettings } from './data/mockData';

function App() {
  const { t } = useLanguage();
  const { isAuthenticated, currentUser, switchUser } = useAuth();

  const [threads, setThreads] = useState(initialThreads);
  const [messagesByThread, setMessagesByThread] = useState(initialMessages);
  const [activeThreadId, setActiveThreadId] = useState('1');
  const [settings, setSettings] = useState(defaultSettings);
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [currentView, setCurrentView] = useState('omnichannel');
  const [globalSearch, setGlobalSearch] = useState('');
  const [isTypingByThread, setIsTypingByThread] = useState({});

  const activeThread = threads.find(t => t.id === activeThreadId) || threads[0];
  const activeMessages = messagesByThread[activeThreadId] || [];

  // If not authenticated, show login screen
  if (!isAuthenticated) {
    return <LoginScreen />;
  }

  // Logic: Handle Thread Selection
  const handleSelectThread = (id) => {
    setActiveThreadId(id);
  };

  // Logic: Handle Sending Message
  const handleSendMessage = (text) => {
    const newMessage = {
      id: Date.now(),
      text,
      sender: 'human',
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', hour12: false })
    };
    
    setMessagesByThread(prev => ({
      ...prev,
      [activeThreadId]: [...(prev[activeThreadId] || []), newMessage]
    }));

    // If bot is active, simulate AI response
    if (activeThread.botActive) {
      setIsTypingByThread(prev => ({ ...prev, [activeThreadId]: true }));
      
      setTimeout(() => {
        const aiMessage = {
          id: Date.now() + 1,
          text: activeThread.phase === 'Sales_Phase' 
            ? t('mock_sales_response')
            : t('mock_cs_response'),
          sender: activeThread.phase === 'Sales_Phase' ? 'sales_ai' : 'cs_ai',
          time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', hour12: false })
        };

        setMessagesByThread(prev => ({
          ...prev,
          [activeThreadId]: [...(prev[activeThreadId] || []), aiMessage]
        }));
        setIsTypingByThread(prev => ({ ...prev, [activeThreadId]: false }));
      }, 3000);
    } else {
      // If human responds and bot was inactive, just ensure status is updated
      handleUpdateThread(activeThreadId, { status: 'Human Handover' });
    }
  };

  // Logic: Update Thread Metadata
  const handleUpdateThread = (id, updates) => {
    setThreads(prev => prev.map(t => t.id === id ? { ...t, ...updates } : t));
  };

  // Logic: AI Suggestion (Mock)
  const generateAISuggestion = () => {
    return t('mock_ai_suggestion');
  };

  const renderView = () => {
    switch (currentView) {
      case 'sales_ai':
        return <SalesAIDashboard onSelectThread={handleSelectThread} onViewChange={setCurrentView} />;
      case 'support_ai':
        return <SupportAIDashboard onSelectThread={handleSelectThread} onViewChange={setCurrentView} />;
      case 'contacts':
        return <ContactsView onSelectThread={handleSelectThread} onViewChange={setCurrentView} globalSearch={globalSearch} />;
      case 'analytics':
        return <AnalyticsView globalSearch={globalSearch} onSelectThread={handleSelectThread} onViewChange={setCurrentView} />;
      case 'team':
        return <TeamView onSelectThread={handleSelectThread} onViewChange={setCurrentView} globalSearch={globalSearch} />;
      case 'omnichannel':
      default:
        return (
          <main className="flex-1 flex overflow-hidden">
            <ChatList 
              threads={threads} 
              activeThreadId={activeThreadId} 
              onSelectThread={handleSelectThread} 
              globalSearch={globalSearch}
            />
            <ChatArea 
              thread={activeThread} 
              messages={activeMessages} 
              isTyping={isTypingByThread[activeThreadId]}
              onSendMessage={handleSendMessage}
              onUpdateThread={(updates) => handleUpdateThread(activeThreadId, updates)}
              onGenerateSuggestion={generateAISuggestion}
            />
            <CRMProfile 
              thread={activeThread} 
              onUpdateThread={(updates) => handleUpdateThread(activeThreadId, updates)}
            />
          </main>
        );
    }
  };

  return (
    <div className="flex flex-col h-screen overflow-hidden bg-background text-on-surface">
      <TopNavBar 
        currentView={currentView} 
        onViewChange={setCurrentView} 
        globalSearch={globalSearch}
        setGlobalSearch={setGlobalSearch}
      />
      <div className="flex flex-1 overflow-hidden">
        <SideNavBar 
          onOpenSettings={() => setIsSettingsOpen(true)} 
          currentView={currentView}
          onViewChange={setCurrentView}
        />
        <div className="flex-1 flex flex-col overflow-hidden animate-in fade-in duration-700">
          {renderView()}
        </div>
      </div>

      {isSettingsOpen && (
        <SettingsModal 
          settings={settings} 
          onClose={() => setIsSettingsOpen(false)} 
          onSave={setSettings} 
        />
      )}
    </div>
  );
}

export default App;
