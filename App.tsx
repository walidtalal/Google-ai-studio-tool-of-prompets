
import React, { useState, useEffect, useCallback } from 'react';
import type { Chat } from '@google/genai';
import { Sidebar } from './components/Sidebar';
import { ChatWindow } from './components/ChatWindow';
import { ChatInput } from './components/ChatInput';
import { Header } from './components/Header';
import { HomeScreen } from './components/HomeScreen';
import { startChat, sendMessage } from './services/geminiService';
import type { ChatMessage } from './types';
import { APP_CONFIG } from './constants';

const App: React.FC = () => {
  const [chat, setChat] = useState<Chat | null>(null);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [isSidebarOpen, setSidebarOpen] = useState<boolean>(false);
  const [isHome, setIsHome] = useState<boolean>(true);

  useEffect(() => {
    const initializeChat = () => {
      const newChat = startChat(APP_CONFIG.system_instruction);
      setChat(newChat);
    };
    initializeChat();
  }, []);

  const handleSendMessage = useCallback(async (text: string, isUserMessage: boolean = true) => {
    if (!chat || isLoading) return;

    if (isUserMessage) {
      setMessages((prev) => [...prev, { role: 'user', content: text }]);
    }
    setIsLoading(true);
    // Ensure we are in chat view
    setIsHome(false);

    try {
      let fullResponse = '';
      const stream = await sendMessage(chat, text);
      
      const modelMessage: ChatMessage = { role: 'model', content: '' };
      setMessages((prev) => [...prev, modelMessage]);

      for await (const chunk of stream) {
        fullResponse += chunk;
        setMessages((prev) => {
          const newMessages = [...prev];
          newMessages[newMessages.length - 1].content = fullResponse;
          return newMessages;
        });
      }
    } catch (error) {
      console.error("Failed to send message:", error);
      setMessages((prev) => [...prev, { role: 'model', content: "عذراً، حدث خطأ ما. يرجى المحاولة مرة أخرى." }]);
    } finally {
      setIsLoading(false);
    }
  }, [chat, isLoading]);


  const handleToolSelect = (toolId: string, toolLabel: string) => {
    const message = `أريد استخدام أداة "${toolLabel}".`;
    handleSendMessage(message, true);
    if(window.innerWidth < 768) {
        setSidebarOpen(false);
    }
  };

  const handleCardClick = (sectionId: string, sectionTitle: string) => {
    // Switch to chat view
    setIsHome(false);
    // Send a context-setting message
    const message = `لقد اخترت ${sectionTitle}. ماذا يمكنك أن تقدم لي؟`;
    handleSendMessage(message, true);
  };

  const handleHomeClick = () => {
    setIsHome(true);
    setSidebarOpen(false);
  };

  return (
    <div className="flex h-screen w-full bg-gray-900 text-gray-200 font-sans overflow-hidden">
      <Sidebar 
        onToolSelect={handleToolSelect} 
        isOpen={isSidebarOpen} 
        setIsOpen={setSidebarOpen} 
        onHomeClick={handleHomeClick}
      />
      <div className="flex flex-col flex-1 h-full relative">
        <Header onMenuClick={() => setSidebarOpen(true)} />
        
        <main className="flex-1 overflow-y-auto p-4 md:p-6 scroll-smooth">
          {isHome ? (
            <HomeScreen onCardClick={handleCardClick} />
          ) : (
            <ChatWindow messages={messages} isLoading={isLoading} />
          )}
        </main>
        
        {!isHome && (
          <div className="p-4 md:p-6 bg-gray-900 border-t border-gray-700">
            <ChatInput onSendMessage={handleSendMessage} isLoading={isLoading} />
          </div>
        )}
      </div>
    </div>
  );
};

export default App;
