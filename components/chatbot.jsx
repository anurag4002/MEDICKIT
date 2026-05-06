"use client";

import { useState, useRef, useEffect } from "react";
import { 
  MessageCircle, 
  X, 
  Send, 
  User, 
  Bot, 
  HelpCircle, 
  Video, 
  Calendar, 
  CreditCard,
  ChevronRight,
  Maximize2,
  Minimize2
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

const QUICK_ACTIONS = [
  { id: "booking", label: "Booking Issues", icon: <Calendar className="h-3 w-3" /> },
  { id: "video", label: "Video Call Help", icon: <Video className="h-3 w-3" /> },
  { id: "credits", label: "Credits & Billing", icon: <CreditCard className="h-3 w-3" /> },
  { id: "account", label: "Account Support", icon: <User className="h-3 w-3" /> },
];

const INITIAL_MESSAGE = {
  id: "1",
  type: "bot",
  content: "Hello! I'm your Medickit assistant. How can I help you today?",
  timestamp: new Date(),
};

export function Chatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [isMinimized, setIsMinimized] = useState(false);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState([INITIAL_MESSAGE]);
  const [isTyping, setIsTyping] = useState(false);
  const scrollRef = useRef(null);

  // Auto-scroll to bottom
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isTyping]);

  const handleSend = (content = input) => {
    if (!content.trim()) return;

    // Add user message
    const userMsg = {
      id: Date.now().toString(),
      type: "user",
      content: content,
      timestamp: new Date(),
    };
    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setIsTyping(true);

    // Simulate bot response
    setTimeout(() => {
      let botResponse = "I understand you're asking about '" + content + "'. Let me find that information for you. For immediate assistance, please check our help center or contact support@medickit.com.";
      
      if (content.toLowerCase().includes("booking")) {
        botResponse = "To book an appointment, browse our specialists, select a convenient time slot, and confirm. If you're having trouble with a specific doctor, ensure you have enough credits in your account.";
      } else if (content.toLowerCase().includes("video") || content.toLowerCase().includes("call")) {
        botResponse = "You can join your video consultation 30 minutes before the scheduled time from your 'My Appointments' page. Please ensure you've granted camera and microphone permissions to your browser.";
      } else if (content.toLowerCase().includes("credit")) {
        botResponse = "Each consultation costs 2 credits. You can purchase more credits from the 'Pricing' page using our secure payment gateway.";
      }

      const botMsg = {
        id: (Date.now() + 1).toString(),
        type: "bot",
        content: botResponse,
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, botMsg]);
      setIsTyping(false);
    }, 1500);
  };

  const toggleChat = () => {
    setIsOpen(!isOpen);
    if (isMinimized) setIsMinimized(false);
  };

  if (!isOpen) {
    return (
      <Button
        onClick={toggleChat}
        className="fixed bottom-6 right-6 h-14 w-14 rounded-full bg-[#1a73e8] hover:bg-[#1557b0] shadow-2xl shadow-blue-600/30 z-50 animate-bounce-slow flex items-center justify-center border-2 border-white/20 p-0"
      >
        <MessageCircle className="h-6 w-6 text-white" />
      </Button>
    );
  }

  return (
    <div 
      className={cn(
        "fixed bottom-6 right-6 z-50 transition-all duration-500 ease-in-out origin-bottom-right",
        isMinimized ? "h-14 w-64" : "h-[600px] w-[400px] max-w-[calc(100vw-48px)] max-h-[calc(100vh-48px)]"
      )}
    >
      <Card className="h-full border-slate-200 shadow-2xl rounded-2xl overflow-hidden flex flex-col bg-white border-2">
        {/* Header */}
        <CardHeader className="bg-[#1a73e8] text-white p-4 flex flex-row items-center justify-between space-y-0 shrink-0">
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-xl bg-white/20 flex items-center justify-center backdrop-blur-sm border border-white/30">
              <Bot className="h-5 w-5 text-white" />
            </div>
            <div>
              <CardTitle className="text-sm font-bold tracking-tight">Medickit Assistant</CardTitle>
              <div className="flex items-center gap-1.5">
                <span className="h-1.5 w-1.5 rounded-full bg-green-400 animate-pulse"></span>
                <span className="text-[10px] font-medium text-blue-100">Online & Ready</span>
              </div>
            </div>
          </div>
          <div className="flex items-center gap-1">
            <Button 
              variant="ghost" 
              size="icon" 
              className="h-8 w-8 text-white/70 hover:text-white hover:bg-white/10"
              onClick={() => setIsMinimized(!isMinimized)}
            >
              {isMinimized ? <Maximize2 className="h-4 w-4" /> : <Minimize2 className="h-4 w-4" />}
            </Button>
            <Button 
              variant="ghost" 
              size="icon" 
              className="h-8 w-8 text-white/70 hover:text-white hover:bg-white/10"
              onClick={toggleChat}
            >
              <X className="h-4 w-4" />
            </Button>
          </div>
        </CardHeader>

        {!isMinimized && (
          <>
            {/* Messages Area */}
            <CardContent className="flex-1 p-0 flex flex-col overflow-hidden bg-slate-50/50">
              <div 
                ref={scrollRef} 
                className="flex-1 p-4 overflow-y-auto custom-scrollbar"
              >
                <div className="space-y-4 pb-4">
                  {messages.map((msg) => (
                    <div 
                      key={msg.id}
                      className={cn(
                        "flex flex-col max-w-[85%] animate-in fade-in slide-in-from-bottom-2 duration-300",
                        msg.type === "user" ? "ml-auto items-end" : "mr-auto items-start"
                      )}
                    >
                      <div className={cn(
                        "p-3 rounded-2xl text-sm shadow-sm",
                        msg.type === "user" 
                          ? "bg-[#1a73e8] text-white rounded-tr-none" 
                          : "bg-white border border-slate-200 text-slate-700 rounded-tl-none"
                      )}>
                        {msg.content}
                      </div>
                      <span className="text-[10px] text-slate-400 mt-1.5 font-medium px-1">
                        {msg.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                      </span>
                    </div>
                  ))}
                  {isTyping && (
                    <div className="mr-auto items-start flex flex-col max-w-[85%]">
                      <div className="bg-white border border-slate-200 p-3 rounded-2xl rounded-tl-none flex gap-1">
                        <span className="h-1.5 w-1.5 rounded-full bg-slate-300 animate-bounce"></span>
                        <span className="h-1.5 w-1.5 rounded-full bg-slate-300 animate-bounce [animation-delay:0.2s]"></span>
                        <span className="h-1.5 w-1.5 rounded-full bg-slate-300 animate-bounce [animation-delay:0.4s]"></span>
                      </div>
                    </div>
                  )}
                </div>
              </div>
              
              {/* Quick Actions */}
              {messages.length < 3 && (
                <div className="p-4 pt-0 flex flex-wrap gap-2">
                  {QUICK_ACTIONS.map((action) => (
                    <Badge 
                      key={action.id}
                      variant="outline"
                      className="bg-white hover:bg-blue-50 border-slate-200 hover:border-blue-200 text-slate-600 hover:text-[#1a73e8] py-1.5 px-3 cursor-pointer transition-all flex items-center gap-2 text-[11px] font-semibold"
                      onClick={() => handleSend(action.label)}
                    >
                      {action.icon}
                      {action.label}
                    </Badge>
                  ))}
                </div>
              )}
            </CardContent>

            {/* Input Area */}
            <CardFooter className="p-4 border-t border-slate-100 bg-white shrink-0">
              <form 
                className="flex w-full gap-2"
                onSubmit={(e) => {
                  e.preventDefault();
                  handleSend();
                }}
              >
                <Input 
                  placeholder="Type your issue..." 
                  className="flex-1 bg-slate-50 border-slate-200 focus:border-[#1a73e8] focus:ring-[#1a73e8]/10 h-11 rounded-xl text-sm"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  disabled={isTyping}
                />
                <Button 
                  size="icon" 
                  className="h-11 w-11 rounded-xl bg-[#1a73e8] hover:bg-[#1557b0] shrink-0"
                  disabled={!input.trim() || isTyping}
                >
                  <Send className="h-4 w-4" />
                </Button>
              </form>
            </CardFooter>
          </>
        )}

        {isMinimized && (
          <div className="flex-1 flex items-center px-4 cursor-pointer" onClick={() => setIsMinimized(false)}>
            <p className="text-xs font-bold text-slate-500 uppercase tracking-widest">Medickit Assistant</p>
            <ChevronRight className="ml-auto h-4 w-4 text-slate-400" />
          </div>
        )}
      </Card>
      
      <style jsx global>{`
        @keyframes bounce-slow {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-10px); }
        }
        .animate-bounce-slow {
          animation: bounce-slow 3s ease-in-out infinite;
        }
        .custom-scrollbar::-webkit-scrollbar {
          width: 5px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: transparent;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: #e2e8f0;
          border-radius: 10px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background: #cbd5e1;
        }
      `}</style>
    </div>
  );
}
