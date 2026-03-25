import React, { useState, useEffect, useRef } from 'react';
import { useAuth } from '../context/AuthContext';
import { chatAPI } from '../services/api';
import toast from 'react-hot-toast';
import { MessageSquare, Mic, Send, Volume2, Globe, Bot, User } from 'lucide-react';

const LANGUAGE_OPTIONS = [
  { value: 'en', label: 'English' },
  { value: 'hi', label: 'हिंदी' },
  { value: 'bn', label: 'বাংলা' },
];

const QUICK_PROMPTS = [
  'Best fertilizer for rice?',
  'When to harvest wheat?',
  'How do I apply for PM-KISAN?',
  'What is Rice Blast disease?',
  'How often to water maize?',
];

export default function ChatPage() {
  const { user } = useAuth();
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [language, setLanguage] = useState(user?.preferredLanguage || 'en');
  const [listening, setListening] = useState(false);
  const bottomRef = useRef(null);
  const recognitionRef = useRef(null);

  // Load greeting on mount
  useEffect(() => {
    chatAPI.greet(language).then(({ data }) => {
      setMessages([{
        id: 'greet',
        role: 'ai',
        text: data.message,
        timestamp: new Date(),
      }]);
    }).catch(() => {
      setMessages([{
        id: 'greet',
        role: 'ai',
        text: "Namaste! I'm AgriGrow AI. How can I help your farm today?",
        timestamp: new Date(),
      }]);
    });
  }, [language]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, loading]);

  const send = async (text) => {
    const msgText = text || input.trim();
    if (!msgText) return;
    setInput('');

    const userMsg = { id: Date.now(), role: 'user', text: msgText, timestamp: new Date() };
    setMessages(prev => [...prev, userMsg]);
    setLoading(true);

    try {
      const history = messages.slice(-6).map(m => ({ role: m.role === 'ai' ? 'model' : 'user', text: m.text }));
      const { data } = await chatAPI.message(msgText, history, language);
      setMessages(prev => [...prev, {
        id: Date.now() + 1,
        role: 'ai',
        text: data.reply,
        timestamp: new Date(),
      }]);
    } catch {
      toast.error('Could not reach AI service');
    } finally {
      setLoading(false);
    }
  };

  const speak = (text) => {
    if (!window.speechSynthesis) return;
    const utt = new SpeechSynthesisUtterance(text);
    utt.lang = language === 'hi' ? 'hi-IN' : language === 'bn' ? 'bn-IN' : 'en-IN';
    window.speechSynthesis.cancel();
    window.speechSynthesis.speak(utt);
  };

  const startListening = () => {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) return toast.error('Voice input not supported in this browser');

    const rec = new SpeechRecognition();
    rec.lang = language === 'hi' ? 'hi-IN' : language === 'bn' ? 'bn-IN' : 'en-IN';
    rec.onstart = () => setListening(true);
    rec.onend = () => setListening(false);
    rec.onresult = (e) => {
      const transcript = e.results[0][0].transcript;
      setInput(transcript);
    };
    rec.onerror = () => setListening(false);
    rec.start();
    recognitionRef.current = rec;
  };

  const formatText = (text) => text.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>').replace(/\n/g, '<br/>');

  return (
    <div className="max-w-3xl mx-auto h-[calc(100vh-8rem)] flex flex-col animate-fade-in-up">
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <h1 className="text-2xl font-bold text-gray-900 flex items-center gap-3">
          <div className="w-9 h-9 bg-blue-100 rounded-xl flex items-center justify-center">
            <MessageSquare className="w-5 h-5 text-blue-600" />
          </div>
          AI Farm Assistant
        </h1>
        <div className="flex items-center gap-2">
          <Globe className="w-4 h-4 text-gray-400" />
          <select value={language} onChange={e => setLanguage(e.target.value)}
            className="text-sm border border-gray-200 rounded-xl px-3 py-2 focus:outline-none focus:ring-2 focus:ring-green-500 bg-white">
            {LANGUAGE_OPTIONS.map(l => <option key={l.value} value={l.value}>{l.label}</option>)}
          </select>
        </div>
      </div>

      {/* Chat Container */}
      <div className="flex-1 flex flex-col bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
        {/* Quick prompts */}
        <div className="px-4 pt-3 pb-2 flex gap-2 overflow-x-auto border-b border-gray-100">
          {QUICK_PROMPTS.map((p, i) => (
            <button key={i} onClick={() => send(p)}
              className="flex-shrink-0 text-xs font-medium px-3 py-1.5 bg-green-50 text-green-700 rounded-full border border-green-200 hover:bg-green-100 transition-colors">
              {p}
            </button>
          ))}
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-stone-50/60">
          {messages.map((msg) => (
            <div key={msg.id} className={`flex items-end gap-2.5 ${msg.role === 'user' ? 'flex-row-reverse' : 'flex-row'}`}>
              <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 mb-0.5 ${
                msg.role === 'user' ? 'bg-green-700' : 'bg-white border-2 border-green-200'
              }`}>
                {msg.role === 'user'
                  ? <User className="w-4 h-4 text-white" />
                  : <Bot className="w-4 h-4 text-green-600" />
                }
              </div>
              <div className={`max-w-[80%] relative group ${msg.role === 'user' ? 'items-end' : 'items-start'} flex flex-col`}>
                <div className={`px-4 py-3 rounded-2xl text-sm leading-relaxed ${
                  msg.role === 'user'
                    ? 'bg-green-700 text-white rounded-br-sm'
                    : 'bg-white text-gray-800 shadow-sm border border-gray-100 rounded-bl-sm'
                }`}>
                  <div dangerouslySetInnerHTML={{ __html: formatText(msg.text) }} />
                </div>
                {msg.role === 'ai' && (
                  <button onClick={() => speak(msg.text)}
                    className="mt-1 opacity-0 group-hover:opacity-100 transition-opacity flex items-center gap-1 text-xs text-gray-400 hover:text-gray-600">
                    <Volume2 className="w-3 h-3" /> Listen
                  </button>
                )}
              </div>
            </div>
          ))}

          {loading && (
            <div className="flex items-end gap-2.5">
              <div className="w-8 h-8 rounded-full bg-white border-2 border-green-200 flex items-center justify-center">
                <Bot className="w-4 h-4 text-green-600" />
              </div>
              <div className="bg-white rounded-2xl rounded-bl-sm px-4 py-3 shadow-sm border border-gray-100">
                <div className="flex gap-1.5">
                  {[0,1,2].map(i => (
                    <div key={i} className="w-2.5 h-2.5 rounded-full bg-green-300 animate-bounce"
                      style={{ animationDelay: `${i * 0.15}s` }} />
                  ))}
                </div>
              </div>
            </div>
          )}
          <div ref={bottomRef} />
        </div>

        {/* Input area */}
        <div className="p-4 border-t border-gray-100 bg-white flex items-center gap-3">
          <button onClick={startListening}
            className={`w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0 transition-all ${
              listening
                ? 'bg-red-500 text-white animate-pulse-green'
                : 'bg-green-50 text-green-700 hover:bg-green-100'
            }`}
            aria-label="Voice input"
          >
            <Mic className="w-5 h-5" />
          </button>

          <input
            type="text"
            value={input}
            onChange={e => setInput(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && !e.shiftKey && send()}
            placeholder="Ask anything about farming..."
            className="flex-1 px-4 py-3 bg-stone-50 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-green-500"
          />

          <button
            onClick={() => send()}
            disabled={!input.trim() || loading}
            className="w-11 h-11 rounded-xl bg-green-700 hover:bg-green-800 text-white flex items-center justify-center flex-shrink-0 transition-colors disabled:opacity-50"
          >
            <Send className="w-5 h-5" />
          </button>
        </div>
      </div>
    </div>
  );
}
