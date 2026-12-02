import { useState, useCallback } from 'react';
import { supabase } from '@/lib/customSupabaseClient';

export const useChatbot = () => {
  const [messages, setMessages] = useState([
    {
      type: 'bot',
      text: "👋 Hello! I'm the Dzikwa Trust AI assistant. I can help you with information about our education programs, sponsorship, and how to get involved. What would you like to know?",
      timestamp: new Date(),
    }
  ]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const addMessage = useCallback((text, type) => {
    setMessages((prev) => [
      ...prev,
      {
        type,
        text,
        timestamp: new Date(),
      },
    ]);
  }, []);

  const clearHistory = useCallback(() => {
    setMessages([
      {
        type: 'bot',
        text: "Chat history cleared. How can I help you?",
        timestamp: new Date(),
      }
    ]);
  }, []);

  const sendMessage = useCallback(async (text) => {
    if (!text.trim()) return;

    setLoading(true);
    setError(null);
    addMessage(text, 'user');

    try {
      // Prepare context for the AI
      const conversationHistory = messages.map(msg => ({
        role: msg.type === 'user' ? 'user' : 'assistant',
        content: msg.text
      }));

      // Call Supabase Edge Function
      const { data, error: funcError } = await supabase.functions.invoke('chat-with-ai', {
        body: { 
          message: text,
          history: conversationHistory 
        }
      });

      if (funcError) throw funcError;

      if (data && data.response) {
        addMessage(data.response, 'bot');
      } else {
        throw new Error("Invalid response format from AI service");
      }

    } catch (err) {
      console.error('Chatbot error:', err);
      setError('Failed to get response.');
      addMessage("I'm sorry, I'm having trouble connecting to my knowledge base right now. Please try again later.", 'bot');
    } finally {
      setLoading(false);
    }
  }, [messages, addMessage]);

  return {
    messages,
    loading,
    error,
    sendMessage,
    clearHistory
  };
};