import { useState, useEffect, useRef } from 'react';
import { useSelector } from 'react-redux';
import { MessageCircle, X, Send, Sparkles, AlertTriangle, ShieldCheck, Heart, ShoppingCart } from 'lucide-react';

function Chatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    {
      id: 1,
      sender: 'bot',
      text: "Hello! I am your Sachika Luxe virtual stylist and guide. How may I assist you with your shopping experience today?",
      timestamp: new Date()
    }
  ]);
  const [inputText, setInputText] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [showNotification, setShowNotification] = useState(true);

  const products = useSelector((state) => state.products.items);
  const messagesEndRef = useRef(null);

  // Auto scroll to bottom
  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  const handleSendMessage = (e) => {
    if (e) e.preventDefault();
    if (!inputText.trim()) return;

    const userMessage = {
      id: Date.now(),
      sender: 'user',
      text: inputText,
      timestamp: new Date()
    };

    setMessages((prev) => [...prev, userMessage]);
    const query = inputText;
    setInputText('');
    setIsTyping(true);

    setTimeout(() => {
      const reply = generateBotResponse(query);
      setMessages((prev) => [...prev, {
        id: Date.now() + 1,
        sender: 'bot',
        text: reply,
        timestamp: new Date()
      }]);
      setIsTyping(false);
    }, 800);
  };

  // Chatbot intelligence / response mapping
  const generateBotResponse = (input) => {
    const rawInput = input.toLowerCase().trim();

    // Safety Interceptor for Adult Inappropriate Queries
    const adultKeywords = [
      'sexy', 'porn', 'naked', 'nudity', 'sex', 'ass', 'bitch', 'boobs', 'dick', 'fuck', 'bastard', 'adult', 'masturbat'
    ];
    if (adultKeywords.some(keyword => rawInput.includes(keyword))) {
      return "I can only assist you with questions regarding Sachika Luxe's products, services, and policies. Please let me know how I can help with your shopping experience!";
    }

    // FAQ mapping
    if (rawInput.includes('shipping') || rawInput.includes('delivery')) {
      return "Sachika Luxe offers free express shipping worldwide on orders above $100. Deliveries typically arrive in 3-5 business days.";
    }

    if (rawInput.includes('return') || rawInput.includes('refund')) {
      return "We offer a 30-day hassle-free return policy on all unworn items in original packaging. Please contact our support team to generate a return label.";
    }

    if (rawInput.includes('about') || rawInput.includes('who are you') || rawInput.includes('brand')) {
      return "Sachika Luxe is a premium storefront delivering luxury items ranging from beauty care to designer categories. We emphasize aesthetics, VIP membership options, and elite service.";
    }

    if (rawInput.includes('vip') || rawInput.includes('member') || rawInput.includes('tier')) {
      return "Our membership features VIP tiers (like Luxe VIP). Signing up or checking out as a VIP unlocks free shipping on all orders and custom loyalty cashback rates.";
    }

    if (rawInput.includes('product') || rawInput.includes('items') || rawInput.includes('buy') || rawInput.includes('recommend')) {
      if (products && products.length > 0) {
        const topProducts = products.slice(0, 3).map(p => `• ${p.title} ($${p.price})`).join('\n');
        return `Here are some of our popular products right now:\n${topProducts}\n\nYou can search for them using the search icon in the top-right corner of the screen!`;
      }
      return "We have an exquisite catalog of products covering beauty, fragrances, and luxury furniture. Use our category scroll filters at the top of the store to browse them.";
    }

    return "Thank you for reaching out! I'm here to help with orders, products, and policies. You can ask me things like 'What are your products?', 'What is your shipping policy?', or 'Tell me about VIP tiers'.";
  };

  const handleSuggestionClick = (text) => {
    setInputText(text);
    // Submit in next tick
    setTimeout(() => {
      const trigger = document.getElementById('chat-submit-btn');
      trigger?.click();
    }, 50);
  };

  const toggleChat = () => {
    setIsOpen(!isOpen);
    if (showNotification) setShowNotification(false);
  };

  return (
    <div className="fixed bottom-6 right-6 z-[400] font-sans">
      {/* Floating Chat Bubble */}
      {!isOpen && (
        <button
          onClick={toggleChat}
          className="w-14 h-14 rounded-full bg-gradient-to-tr from-primary to-accent text-white flex items-center justify-center cursor-pointer shadow-lg hover:scale-105 active:scale-95 transition-all duration-200 relative border border-white/20"
          aria-label="Open chat assistant"
        >
          <MessageCircle size={24} />
          {showNotification && (
            <span className="absolute top-0 right-0 w-3.5 h-3.5 bg-danger rounded-full border-2 border-bg-surface animate-ping" />
          )}
        </button>
      )}

      {/* Chat Window */}
      {isOpen && (
        <div className="bg-bg-surface border border-border-custom w-[340px] sm:w-[380px] h-[480px] rounded-2xl shadow-2xl flex flex-col overflow-hidden glass animate-[scaleIn_0.25s_cubic-bezier(0.16,1,0.3,1)]">
          {/* Chat Header */}
          <div className="p-4 border-b border-border-custom bg-gradient-to-r from-primary/10 to-accent/10 flex justify-between items-center">
            <div className="flex items-center gap-2">
              <Sparkles className="text-accent animate-pulse" size={16} />
              <div className="flex flex-col">
                <span className="font-bold text-xs text-text-primary">Luxe Assistant</span>
                <span className="text-[10px] text-success font-semibold flex items-center gap-1">
                  <span className="w-1.5 h-1.5 bg-success rounded-full" />
                  Online
                </span>
              </div>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="bg-none border-0 text-text-secondary cursor-pointer p-1 rounded-full flex items-center justify-center hover:bg-bg-surface-hover hover:text-text-primary transition-colors"
            >
              <X size={18} />
            </button>
          </div>

          {/* Messages Container */}
          <div className="flex-grow p-4 overflow-y-auto flex flex-col gap-3 scrollbar-thin">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`max-w-[80%] p-3 rounded-2xl text-xs leading-relaxed whitespace-pre-line ${
                  msg.sender === 'bot'
                    ? 'bg-bg-app border border-border-custom text-text-primary self-start rounded-tl-none'
                    : 'bg-primary text-white self-end rounded-tr-none shadow-sm'
                }`}
              >
                {msg.text}
              </div>
            ))}
            
            {/* Thinking Indicator */}
            {isTyping && (
              <div className="bg-bg-app border border-border-custom text-text-primary self-start rounded-2xl rounded-tl-none p-3 max-w-[80%] flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 bg-text-muted rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                <span className="w-1.5 h-1.5 bg-text-muted rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                <span className="w-1.5 h-1.5 bg-text-muted rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Quick Query Suggestion Chips */}
          <div className="px-4 py-2 border-t border-border-custom/50 flex gap-2 overflow-x-auto whitespace-nowrap scrollbar-none">
            <button
              onClick={() => handleSuggestionClick('What products do you have?')}
              className="bg-bg-app hover:bg-bg-surface-hover text-text-secondary border border-border-custom rounded-full px-2.5 py-1 text-[10px] font-semibold cursor-pointer transition-colors"
            >
              Browse Catalog
            </button>
            <button
              onClick={() => handleSuggestionClick('What is your shipping policy?')}
              className="bg-bg-app hover:bg-bg-surface-hover text-text-secondary border border-border-custom rounded-full px-2.5 py-1 text-[10px] font-semibold cursor-pointer transition-colors"
            >
              Shipping Policy
            </button>
            <button
              onClick={() => handleSuggestionClick('Tell me about VIP tiers')}
              className="bg-bg-app hover:bg-bg-surface-hover text-text-secondary border border-border-custom rounded-full px-2.5 py-1 text-[10px] font-semibold cursor-pointer transition-colors"
            >
              VIP Membership
            </button>
          </div>

          {/* Message Input Bar */}
          <form onSubmit={handleSendMessage} className="p-4 border-t border-border-custom flex gap-2">
            <input
              type="text"
              placeholder="Ask me about products, shipping..."
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              className="flex-grow pl-3.5 pr-3 py-2 rounded-xl border border-border-custom bg-bg-app text-text-primary text-xs focus:outline-none focus:border-primary transition-colors"
            />
            <button
              type="submit"
              id="chat-submit-btn"
              className="bg-primary text-white p-2 rounded-xl cursor-pointer hover:bg-primary-hover flex items-center justify-center transition-colors shadow-sm"
              aria-label="Send message"
            >
              <Send size={14} />
            </button>
          </form>
        </div>
      )}
    </div>
  );
}

export default Chatbot;
