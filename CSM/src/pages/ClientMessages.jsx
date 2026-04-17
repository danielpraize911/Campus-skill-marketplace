import { Link, useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import { useAuth } from "../hooks/useAuth";
import { messageAPI } from "../utils/api";
import { LoadingSpinner, ErrorMessage } from "../components/LoadingSpinner";

// Icons
const ArrowLeftIcon = () => (
  <svg
    className="w-5 h-5"
    fill="none"
    stroke="currentColor"
    strokeWidth={2.5}
    viewBox="0 0 24 24"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M10 19l-7-7m0 0l7-7m-7 7h18"
    />
  </svg>
);

const BellIcon = () => (
  <svg
    className="w-6 h-6 text-slate-600 hover:text-slate-800 transition-colors"
    fill="none"
    stroke="currentColor"
    strokeWidth={2}
    viewBox="0 0 24 24"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"
    />
  </svg>
);

const VideoIcon = () => (
  <svg
    className="w-5 h-5 text-slate-500"
    fill="none"
    stroke="currentColor"
    strokeWidth={2}
    viewBox="0 0 24 24"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z"
    />
  </svg>
);

const DotsIcon = () => (
  <svg
    className="w-5 h-5 text-slate-500"
    fill="none"
    stroke="currentColor"
    strokeWidth={2}
    viewBox="0 0 24 24"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M12 5v.01M12 12v.01M12 19v.01M12 6a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2z"
    />
  </svg>
);

const SendIcon = () => (
  <svg
    className="w-5 h-5 text-white transform -rotate-45"
    fill="none"
    stroke="currentColor"
    strokeWidth={2}
    viewBox="0 0 24 24"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8"
    />
  </svg>
);

const CheckDoubleIcon = () => (
  <svg
    className="w-3.5 h-3.5 text-blue-400"
    fill="none"
    stroke="currentColor"
    strokeWidth={2.5}
    viewBox="0 0 24 24"
  >
    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
    <path strokeLinecap="round" strokeLinejoin="round" d="M16 17l4-4" />
  </svg>
);

// Bottom Nav Icons
const HomeOutline = () => (
  <svg
    className="w-6 h-6 mx-auto mb-1 text-slate-400 group-hover:text-slate-600 transition-colors"
    fill="none"
    stroke="currentColor"
    strokeWidth={2}
    viewBox="0 0 24 24"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"
    />
  </svg>
);

const SearchOutline = () => (
  <svg
    className="w-6 h-6 mx-auto mb-1 text-slate-400 group-hover:text-slate-600 transition-colors"
    fill="none"
    stroke="currentColor"
    strokeWidth={2}
    viewBox="0 0 24 24"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
    />
  </svg>
);

const ChatSolid = () => (
  <svg
    className="w-6 h-6 mx-auto mb-1 text-blue-600"
    fill="currentColor"
    viewBox="0 0 20 20"
  >
    <path
      fillRule="evenodd"
      d="M18 10c0 3.866-3.582 7-8 7a8.841 8.841 0 01-4.083-.98L2 17l1.338-3.123C2.493 12.767 2 11.434 2 10c0-3.866 3.582-7 8-7s8 3.134 8 7zM7 9H5v2h2V9zm8 0h-2v2h2V9zM9 9h2v2H9V9z"
      clipRule="evenodd"
    />
  </svg>
);

const UserOutline = () => (
  <svg
    className="w-6 h-6 mx-auto mb-1 text-slate-400 group-hover:text-slate-600 transition-colors"
    fill="none"
    stroke="currentColor"
    strokeWidth={2}
    viewBox="0 0 24 24"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
    />
  </svg>
);

// Data
// Removed hardcoded conversations, now fetching from API

function ClientMessages() {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [activeConvo, setActiveConvo] = useState(null);
  const [conversations, setConversations] = useState([]);
  const [inputText, setInputText] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [sendingMessage, setSendingMessage] = useState(false);

  useEffect(() => {
    const fetchConversations = async () => {
      try {
        setLoading(true);
        setError(null);
        const data = await messageAPI.getConversations();
        setConversations(Array.isArray(data) ? data : []);
      } catch (err) {
        console.error("Error fetching conversations:", err);
        setError(err?.message || "Failed to load messages");
      } finally {
        setLoading(false);
      }
    };

    if (user?.id) {
      fetchConversations();
    }
  }, [user?.id]);

  const openConvo = async (convo) => {
    try {
      // Fetch full conversation messages
      const messages = await messageAPI.getConversation(
        convo.participantId || convo.id,
      );
      setActiveConvo({ ...convo, messages: messages?.messages || [] });
    } catch (err) {
      console.error("Error fetching conversation:", err);
      setError("Failed to load conversation");
    }
  };

  const sendMessage = async (e) => {
    e?.preventDefault();
    if (!inputText.trim() || !activeConvo) return;

    try {
      setSendingMessage(true);
      const newMsg = {
        id: Date.now(),
        sender: "client",
        text: inputText,
        time: new Date().toLocaleTimeString([], {
          hour: "2-digit",
          minute: "2-digit",
        }),
      };

      // Add message optimistically
      setActiveConvo((prev) => ({
        ...prev,
        messages: [...(prev.messages || []), newMsg],
      }));

      // Send to API
      await messageAPI.send(
        activeConvo.participantId || activeConvo.id,
        inputText,
      );
      setInputText("");
    } catch (err) {
      console.error("Error sending message:", err);
      setError("Failed to send message");
    } finally {
      setSendingMessage(false);
    }
  };

  if (loading) {
    return <LoadingSpinner message="Loading messages..." />;
  }

  if (error && !activeConvo) {
    return (
      <ErrorMessage
        title="Failed to load messages"
        message={error}
        onRetry={() => window.location.reload()}
      />
    );
  }

  const totalUnread = conversations.reduce(
    (sum, c) => sum + (c.unread || 0),
    0,
  );

  // List View
  if (!activeConvo) {
    return (
      <div className="min-h-screen bg-[#F8F9FB] flex flex-col font-sans pb-24">
        {/* Header */}
        <div className="bg-white px-5 py-4 flex items-center justify-between border-b border-slate-100 sticky top-0 z-10 shadow-sm">
          <div className="flex items-center gap-3">
            <button
              onClick={() => navigate(-1)}
              className="p-2 -ml-2 rounded-full hover:bg-slate-50 transition text-slate-700"
            >
              <ArrowLeftIcon />
            </button>
            <div>
              <h1 className="text-[19px] font-black text-slate-900">
                Messages
              </h1>
              {totalUnread > 0 && (
                <p className="text-xs font-bold text-blue-600">
                  {totalUnread} unread
                </p>
              )}
            </div>
          </div>
          <Link
            to="/client-notifications"
            className="relative p-2 hover:bg-slate-100 rounded-full transition-colors"
            aria-label="Notifications"
          >
            <BellIcon />
            {totalUnread > 0 && (
              <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
            )}
          </Link>
        </div>

        {/* Conversation List */}
        <div className="flex-1 overflow-y-auto px-4 pt-4 pb-24 space-y-2">
          {conversations.map((convo) => (
            <button
              key={convo.id}
              onClick={() => openConvo(convo)}
              className="w-full bg-white rounded-2xl shadow-sm border border-slate-100 px-4 py-4 flex items-center gap-4 hover:shadow-md transition-all active:scale-[0.99] text-left"
            >
              {/* Avatar */}
              <div className="relative flex-shrink-0">
                <div className="w-12 h-12 rounded-full overflow-hidden bg-slate-200">
                  <img
                    src={convo.avatar}
                    alt={convo.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                {convo.online && (
                  <div className="absolute bottom-0 right-0 w-3.5 h-3.5 bg-green-500 border-2 border-white rounded-full" />
                )}
              </div>

              {/* Text */}
              <div className="flex-1 min-w-0">
                <div className="flex justify-between items-baseline mb-0.5">
                  <p
                    className={`text-[15px] font-extrabold truncate ${convo.unread > 0 ? "text-slate-900" : "text-slate-700"}`}
                  >
                    {convo.name}
                  </p>
                  <span className="text-[11px] text-slate-400 font-semibold flex-shrink-0 ml-2">
                    {convo.time}
                  </span>
                </div>
                <p className="text-[12px] font-semibold text-blue-500 mb-1 truncate">
                  {convo.job}
                </p>
                <p
                  className={`text-[13px] truncate ${convo.unread > 0 ? "font-bold text-slate-700" : "font-medium text-slate-400"}`}
                >
                  {convo.lastMessage}
                </p>
              </div>

              {/* Unread Badge */}
              {convo.unread > 0 && (
                <div className="w-5 h-5 bg-red-500 rounded-full flex items-center justify-center flex-shrink-0">
                  <span className="text-[10px] font-extrabold text-white">
                    {convo.unread}
                  </span>
                </div>
              )}
            </button>
          ))}
        </div>

        {/* Bottom Navigation */}
        <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-slate-100 flex justify-around items-center px-2 py-2 pb-safe z-20">
          <Link
            to="/client-dashboard"
            className="flex flex-col items-center p-1.5 group"
          >
            <HomeOutline />
            <span className="text-[10px] font-bold text-slate-400 group-hover:text-slate-600">
              Home
            </span>
          </Link>
          <Link
            to="/client-search"
            className="flex flex-col items-center p-1.5 group"
          >
            <SearchOutline />
            <span className="text-[10px] font-bold text-slate-400 group-hover:text-slate-600">
              Search
            </span>
          </Link>
          <Link
            to="/client-messages"
            className="flex flex-col items-center p-1.5"
          >
            <ChatSolid />
            <span className="text-[10px] font-bold text-blue-600">
              Messages
            </span>
          </Link>
          <Link
            to="/client-profile"
            className="flex flex-col items-center p-1.5 group"
          >
            <UserOutline />
            <span className="text-[10px] font-bold text-slate-400 group-hover:text-slate-600">
              Profile
            </span>
          </Link>
        </div>
      </div>
    );
  }

  // Thread View
  return (
    <div className="min-h-screen bg-[#F8F9FB] flex flex-col font-sans">
      {/* Header */}
      <div className="bg-white px-4 py-3 flex items-center justify-between border-b border-slate-100 sticky top-0 z-10 shadow-sm">
        <div className="flex items-center gap-3">
          <button
            onClick={() => {
              setActiveConvo(null);
              setInputText("");
            }}
            className="p-2 -ml-2 rounded-full hover:bg-slate-50 transition text-slate-700"
          >
            <ArrowLeftIcon />
          </button>
          <div className="flex items-center gap-3">
            <div className="relative">
              <div className="w-10 h-10 rounded-full overflow-hidden bg-slate-200">
                <img
                  src={activeConvo.avatar}
                  alt={activeConvo.name}
                  className="w-full h-full object-cover"
                />
              </div>
              {activeConvo.online && (
                <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 border-2 border-white rounded-full" />
              )}
            </div>
            <div>
              <p className="text-[15px] font-extrabold text-slate-900 leading-tight">
                {activeConvo.name}
              </p>
              <p className="text-[11px] font-bold text-blue-600">
                {activeConvo.job}
              </p>
            </div>
          </div>
        </div>
        <div className="flex items-center gap-1">
          <button
            onClick={() => alert("Video calls coming soon")}
            className="p-2 rounded-full hover:bg-slate-50 transition"
          >
            <VideoIcon />
          </button>
          <button
            onClick={() => alert("More options coming soon")}
            className="p-2 rounded-full hover:bg-slate-50 transition"
          >
            <DotsIcon />
          </button>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto px-4 py-6 pb-32 flex flex-col gap-4">
        <div className="flex justify-center mb-2">
          <span className="bg-slate-100 text-slate-400 text-[10px] font-extrabold px-4 py-1.5 rounded-full tracking-wider uppercase">
            TODAY
          </span>
        </div>

        {activeConvo.messages.map((msg) => (
          <div
            key={msg.id}
            className={`flex flex-col gap-1 max-w-[85%] ${msg.sender === "client" ? "self-end items-end" : "self-start items-start"}`}
          >
            {msg.sender === "student" && (
              <span className="text-[11px] font-extrabold text-slate-400 ml-1">
                {activeConvo.name}
              </span>
            )}
            <div
              className={`px-4 py-3 rounded-2xl text-[14.5px] font-medium leading-relaxed shadow-sm ${
                msg.sender === "client"
                  ? "bg-blue-600 text-white rounded-tr-sm"
                  : "bg-white border border-slate-100 text-slate-700 rounded-tl-sm"
              }`}
            >
              {msg.text}
            </div>
            <div
              className={`flex items-center gap-1 ${msg.sender === "client" ? "mr-1" : "ml-1"}`}
            >
              <span className="text-[10px] text-slate-400 font-semibold">
                {msg.time}
              </span>
              {msg.sender === "client" && <CheckDoubleIcon />}
            </div>
          </div>
        ))}
      </div>

      {/* Input */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-slate-100 px-4 py-3 shadow-lg">
        <form onSubmit={sendMessage} className="flex items-center gap-3">
          <div className="flex-1 bg-[#F1F5F9] rounded-full flex items-center px-4 py-2.5 border border-slate-200 focus-within:border-blue-300 focus-within:bg-white transition-all">
            <input
              type="text"
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              placeholder="Type a message..."
              className="flex-1 bg-transparent border-none focus:outline-none text-[15px] text-slate-700 placeholder:text-slate-400 font-medium"
            />
          </div>
          <button
            type="submit"
            disabled={!inputText.trim()}
            className="w-11 h-11 rounded-full bg-blue-600 flex items-center justify-center shadow-md shadow-blue-200 disabled:opacity-40 active:scale-90 transition-all flex-shrink-0"
          >
            <SendIcon />
          </button>
        </form>
        <div className="flex justify-center mt-2">
          <div className="w-28 h-1 bg-slate-200 rounded-full" />
        </div>
      </div>
    </div>
  );
}

export default ClientMessages;
