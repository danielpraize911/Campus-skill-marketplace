import { Link } from "react-router-dom";
import { useState, useRef, useEffect } from "react";

const ArrowLeftIcon = () => (
  <svg className="w-5 h-5 text-slate-700" fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
  </svg>
);

const InfoIcon = () => (
  <svg className="w-6 h-6 text-slate-500 hover:text-slate-700 transition" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
  </svg>
);

const PaperClipIcon = () => (
  <svg className="w-5 h-5 text-slate-400" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" d="M15.172 7l-6.586 6.586a2 2 0 102.828 2.828l6.414-6.586a4 4 0 00-5.656-5.656l-6.415 6.585a6 6 0 108.486 8.486L20.5 13" />
  </svg>
);

const SendIcon = () => (
  <svg className="w-5 h-5 text-white transform -rotate-45" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
  </svg>
);

const PaymentIcon = () => (
  <svg className="w-4 h-4 text-blue-600 mr-2" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" d="M17 9V7a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2m2 4h10a2 2 0 002-2v-6a2 2 0 00-2-2H9a2 2 0 00-2 2v6a2 2 0 002 2zm7-5a2 2 0 11-4 0 2 2 0 014 0z" />
  </svg>
);

const ApplyIcon = () => (
  <svg className="w-4 h-4 text-blue-600 mr-2" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01" />
  </svg>
);

const ReportIcon = () => (
  <svg className="w-4 h-4 text-blue-600 mr-2" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
  </svg>
);


function StudentSupport() {
  const [messages, setMessages] = useState([
    {
      id: 1,
      sender: 'bot',
      text: "Hi there! I'm CampusBot. How can I help you today? I can assist with payments, applications, or reporting issues."
    },
    {
      id: 2,
      sender: 'user',
      text: "I'm having a problem with my recent payment for the tutoring service."
    }
  ]);
  const [inputMessage, setInputMessage] = useState("");
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSendMessage = (e) => {
    e?.preventDefault();
    if (!inputMessage.trim()) return;

    // Add user message
    const newMsg = { id: Date.now(), sender: 'user', text: inputMessage };
    setMessages(prev => [...prev, newMsg]);
    setInputMessage("");

    // Simulate bot response
    setTimeout(() => {
      setMessages(prev => [...prev, {
        id: Date.now() + 1,
        sender: 'bot',
        text: "I've logged your issue. A specialized agent will look into this and get back to you shortly."
      }]);
    }, 1000);
  };

  const ActionChip = ({ icon, text, onClick }) => (
    <button
      onClick={onClick}
      className="flex items-center px-4 py-2 bg-[#EEF2FF] text-blue-700 text-sm font-bold rounded-full border border-blue-200 shadow-sm hover:bg-[#E0E7FF] transition-colors active:scale-95 whitespace-nowrap"
    >
      {icon}
      {text}
    </button>
  );

  return (
    <div className="min-h-screen bg-[#F8F9FB] flex flex-col font-sans">
      
      {/* Header */}
      <div className="bg-white px-5 py-4 flex items-center justify-between border-b border-slate-100 sticky top-0 z-10 w-full shadow-sm">
        <div className="flex items-center gap-4">
          <Link to="/student-dashboard" className="p-2 -ml-2 rounded-full hover:bg-slate-50 transition">
            <ArrowLeftIcon />
          </Link>
          <div>
            <h1 className="text-[19px] font-black text-slate-900 tracking-tight leading-none">CampusBot</h1>
            <div className="flex items-center gap-1.5 mt-1.5">
              <div className="w-2 h-2 bg-green-500 rounded-full"></div>
              <span className="text-[12px] font-extrabold text-slate-500 tracking-wide uppercase">Online</span>
            </div>
          </div>
        </div>
        <button 
          onClick={() => alert("Support info coming soon")}
          className="p-2 -mr-2 rounded-full hover:bg-slate-50 transition"
        >
          <InfoIcon />
        </button>
      </div>

      {/* Timestamp */}
      <div className="flex justify-center mt-6 mb-4">
        <span className="px-3 py-1 bg-slate-100 text-[10px] font-black text-slate-400 tracking-widest uppercase rounded-full">
          TODAY
        </span>
      </div>

      {/* Chat Area */}
      <div className="flex-1 overflow-y-auto px-5 pb-4 space-y-6">
        
        {messages.map((msg) => (
          <div key={msg.id} className={`flex flex-col gap-1 ${msg.sender === 'user' ? 'items-end' : 'items-start'}`}>
            <span className="text-[11px] font-extrabold text-slate-400 ml-1 mr-1">
              {msg.sender === 'bot' ? 'CampusBot' : 'You'}
            </span>
            <div className={`flex gap-3 max-w-[85%] ${msg.sender === 'user' ? 'flex-row-reverse' : ''}`}>
              
              {/* Avatar */}
              <div className="w-9 h-9 rounded-full overflow-hidden flex-shrink-0 bg-white border border-slate-200 shadow-sm mt-auto mb-1">
                {msg.sender === 'bot' ? (
                  <div className="w-full h-full bg-[#EBF8FF] flex items-center justify-center p-1.5">
                     <svg viewBox="0 0 24 24" fill="none" className="w-full h-full text-[#1B4B66]">
                        <rect x="5" y="9" width="14" height="10" rx="2" fill="currentColor" />
                        <path d="M8 9V7C8 5.89543 8.89543 5 10 5H14C15.1046 5 16 5.89543 16 7V9" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
                        <circle cx="9" cy="13" r="1.5" fill="white" />
                        <circle cx="15" cy="13" r="1.5" fill="white" />
                        <path d="M10 16H14" stroke="white" strokeWidth="2" strokeLinecap="round" />
                        <path d="M3 12H5M19 12H21" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                     </svg>
                  </div>
                ) : (
                  <img src="https://i.pravatar.cc/150?img=7" alt="You" className="w-full h-full object-cover" />
                )}
              </div>

              {/* Message Bubble */}
              <div className={`p-4 rounded-[20px] shadow-sm text-[15px] font-medium leading-relaxed ${
                msg.sender === 'bot' 
                  ? 'bg-white text-slate-800 rounded-bl-sm border border-slate-100' 
                  : 'bg-[#1C4ED8] text-white rounded-br-sm'
              }`}>
                {msg.text}
              </div>
            </div>
          </div>
        ))}
        
        {/* Chips for follow-ups (only if last message is user or specifically requested) */}
        {messages[messages.length-1].sender === 'user' && (
           <div className="flex flex-wrap gap-2.5 pt-4">
              <ActionChip icon={<PaymentIcon />} text="Payment Issues" onClick={() => setInputMessage("I want to discuss payment issues.")} />
              <ActionChip icon={<ApplyIcon />} text="How to Apply" onClick={() => setInputMessage("How do I apply for a job?")} />
              <ActionChip icon={<ReportIcon />} text="Report a User" onClick={() => setInputMessage("I need to report a user.")} />
           </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Input Area */}
      <div className="bg-white px-4 py-3 border-t border-slate-100 flex items-center gap-3">
        <div className="flex-1 bg-[#F1F5F9] rounded-full flex items-center px-4 py-2 border border-slate-200 focus-within:border-blue-300 focus-within:bg-white transition-all shadow-inner relative">
          <button 
            onClick={() => alert("File attachments coming soon")}
            className="p-1 -ml-1 text-slate-400 hover:text-slate-600 transition"
          >
            <PaperClipIcon />
          </button>
          
          <form onSubmit={handleSendMessage} className="flex-1 flex w-full relative">
            <input 
              type="text" 
              value={inputMessage}
              onChange={(e) => setInputMessage(e.target.value)}
              placeholder="Type a message..."
              className="w-full bg-transparent border-none px-3 py-1.5 focus:outline-none focus:ring-0 text-[15px] font-medium text-slate-800 placeholder:text-slate-400"
            />
            
            {/* Action button inside input specifically on mobile design pattern */}
            <button 
              type="submit"
              disabled={!inputMessage.trim()}
              className="absolute right-0 top-1/2 -translate-y-1/2 w-10 h-10 bg-[#1C4ED8] text-white rounded-full flex items-center justify-center shadow-md shadow-blue-200 disabled:opacity-50 disabled:active:scale-100 active:scale-90 transition-all z-10"
            >
              <SendIcon />
            </button>
          </form>
        </div>
      </div>
      
      {/* Home Indicator Spacing (iOS) */}
      <div className="bg-white h-5 flex justify-center items-center pb-2">
         <div className="w-32 h-1 bg-slate-200 rounded-full"></div>
      </div>

    </div>
  );
}

export default StudentSupport;
