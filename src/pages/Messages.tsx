import { Search, Send, Paperclip, MoreHorizontal, Phone, Video, Plus, MessageCircle, Smartphone } from "lucide-react";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Card, CardContent } from "../components/ui/card";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { ScrollArea } from "@/components/ui/scroll-area";
import React, { useState, useRef, useEffect } from "react";
import { cn } from "../lib/utils";
import { toast } from "sonner";

interface Message {
  id: string;
  senderId: string;
  text: string;
  time: string;
  isMe: boolean;
  type: 'text' | 'whatsapp';
}

interface Contact {
  id: string;
  name: string;
  lastMsg: string;
  time: string;
  unread: number;
  online: boolean;
  avatar: string;
  messages: Message[];
}

const initialContacts: Contact[] = [
  { 
    id: "1", 
    name: "Alex Johnson", 
    lastMsg: "Thanks for the update!", 
    time: "2m ago", 
    unread: 2, 
    online: true,
    avatar: "AJ",
    messages: [
      { id: "m1", senderId: "1", text: "Hi Sarah, I've just finished the technical assessment. Should I upload it here or send it via email?", time: "10:45 AM", isMe: false, type: 'text' },
      { id: "m2", senderId: "me", text: "Hi Alex! You can upload it right here. Our system will automatically process it and notify the team.", time: "10:48 AM", isMe: true, type: 'text' },
      { id: "m3", senderId: "1", text: "Perfect, doing it now. Thanks for the update!", time: "10:50 AM", isMe: false, type: 'text' },
    ]
  },
  { 
    id: "2", 
    name: "Sarah Williams", 
    lastMsg: "When is the next round?", 
    time: "1h ago", 
    unread: 0, 
    online: true,
    avatar: "SW",
    messages: [
      { id: "m4", senderId: "2", text: "Hello! I was wondering when the next interview round will be scheduled?", time: "09:15 AM", isMe: false, type: 'text' },
    ]
  },
  { 
    id: "3", 
    name: "Michael Chen", 
    lastMsg: "I've sent the documents.", 
    time: "3h ago", 
    unread: 0, 
    online: false,
    avatar: "MC",
    messages: [
      { id: "m5", senderId: "3", text: "I've sent the requested documents to your email.", time: "Yesterday", isMe: false, type: 'text' },
    ]
  },
];

export function Messages() {
  const [contacts, setContacts] = useState<Contact[]>(initialContacts);
  const [selectedContactId, setSelectedContactId] = useState<string>(initialContacts[0].id);
  const [newMessage, setNewMessage] = useState("");
  const [messageType, setMessageType] = useState<'text' | 'whatsapp'>('text');
  const [isNewChatModal, setIsNewChatModal] = useState(false);
  const [newChatName, setNewChatName] = useState("");
  const scrollRef = useRef<HTMLDivElement>(null);

  const [isMobileView, setIsMobileView] = useState(false);
  const [showContacts, setShowContacts] = useState(true);

  useEffect(() => {
    const checkMobile = () => {
      setIsMobileView(window.innerWidth < 1024);
    };
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  const selectedContact = contacts.find(c => c.id === selectedContactId) || contacts[0];

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [selectedContact.messages]);

  const handleSendMessage = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!newMessage.trim()) return;

    const message: Message = {
      id: Date.now().toString(),
      senderId: "me",
      text: newMessage,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      isMe: true,
      type: messageType
    };

    setContacts(prev => prev.map(contact => {
      if (contact.id === selectedContactId) {
        return {
          ...contact,
          messages: [...contact.messages, message],
          lastMsg: newMessage,
          time: "Just now"
        };
      }
      return contact;
    }));

    setNewMessage("");

    // Simulate auto-reply
    setTimeout(() => {
      const reply: Message = {
        id: (Date.now() + 1).toString(),
        senderId: selectedContactId,
        text: "Thanks for your message! I'll get back to you shortly.",
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        isMe: false,
        type: messageType
      };

      setContacts(prev => prev.map(contact => {
        if (contact.id === selectedContactId) {
          return {
            ...contact,
            messages: [...contact.messages, reply],
            lastMsg: reply.text,
            time: "Just now"
          };
        }
        return contact;
      }));
    }, 1500);
  };

  const handleSelectContact = (id: string) => {
    setSelectedContactId(id);
    setContacts(prev => prev.map(c => c.id === id ? { ...c, unread: 0 } : c));
    if (isMobileView) setShowContacts(false);
  };

  const handleCreateNewChat = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newChatName.trim()) return;

    const newContact: Contact = {
      id: Date.now().toString(),
      name: newChatName,
      lastMsg: "New conversation started",
      time: "Just now",
      unread: 0,
      online: true,
      avatar: newChatName.split(' ').map(n => n[0]).join(''),
      messages: []
    };

    setContacts([newContact, ...contacts]);
    setSelectedContactId(newContact.id);
    setNewChatName("");
    setIsNewChatModal(false);
    if (isMobileView) setShowContacts(false);
    toast.success(`New chat started with ${newChatName}`);
  };

  return (
    <div className="flex-1 flex min-h-0 relative h-full overflow-hidden">
      {/* New Chat Modal */}
      {isNewChatModal && (
        <div className="absolute inset-0 z-[60] flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
          <Card className="w-full max-w-md glass-card border-none shadow-2xl">
            <CardContent className="p-5 sm:p-6 space-y-6">
              <h3 className="text-lg sm:text-xl font-black tracking-tight text-slate-900 dark:text-white">Start New Conversation</h3>
              <form onSubmit={handleCreateNewChat} className="space-y-4">
                <div className="space-y-1.5">
                  <label className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">Candidate Name</label>
                  <Input 
                    placeholder="e.g. David Smith" 
                    value={newChatName}
                    onChange={(e) => setNewChatName(e.target.value)}
                    className="rounded-xl h-10 text-sm"
                    autoFocus
                  />
                </div>
                <div className="flex gap-3 pt-2">
                  <Button type="button" variant="outline" className="flex-1 rounded-xl h-10 text-xs font-bold" onClick={() => setIsNewChatModal(false)}>Cancel</Button>
                  <Button type="submit" className="flex-1 rounded-xl h-10 text-xs font-bold shadow-lg shadow-primary/20">Start Chat</Button>
                </div>
              </form>
            </CardContent>
          </Card>
        </div>
      )}

      {/* Contact List */}
      <div className={cn(
        "w-full lg:w-72 border-r border-slate-200/50 dark:border-slate-800/50 flex flex-col bg-white/30 dark:bg-black/20 backdrop-blur-sm transition-all duration-300 absolute lg:relative z-40 h-full",
        !showContacts && isMobileView ? "-translate-x-full" : "translate-x-0"
      )}>
        <div className="p-4 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-black tracking-tight text-slate-900 dark:text-white">Messages</h2>
            <Button 
              size="icon" 
              variant="ghost" 
              className="rounded-full h-8 w-8 bg-primary/10 text-primary hover:bg-primary/20"
              onClick={() => setIsNewChatModal(true)}
            >
              <Plus className="h-4 w-4" />
            </Button>
          </div>
          <div className="relative">
            <Search className="absolute left-3 top-2.5 h-3.5 w-3.5 text-muted-foreground" />
            <Input placeholder="Search chats..." className="pl-9 h-9 rounded-xl bg-white/50 dark:bg-slate-900/50 border-none text-xs" />
          </div>
        </div>
        <ScrollArea className="flex-1">
          <div className="px-2 space-y-0.5">
            {contacts.map((contact) => (
              <div 
                key={contact.id} 
                onClick={() => handleSelectContact(contact.id)}
                className={cn(
                  "flex items-center gap-2.5 p-2.5 rounded-xl cursor-pointer transition-all group",
                  selectedContactId === contact.id 
                    ? "bg-white/80 dark:bg-slate-900/80 shadow-sm" 
                    : "hover:bg-white/50 dark:hover:bg-slate-900/50"
                )}
              >
                <div className="relative shrink-0">
                  <Avatar className="h-10 w-10 border-2 border-transparent group-hover:border-primary/20 transition-all">
                    <AvatarFallback className="bg-primary/10 text-primary font-bold text-xs">{contact.avatar}</AvatarFallback>
                  </Avatar>
                  {contact.online && <div className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-green-500 rounded-full border-2 border-white dark:border-slate-950" />}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between mb-0.5">
                    <p className="font-bold text-xs truncate text-slate-900 dark:text-white">{contact.name}</p>
                    <span className="text-[9px] text-muted-foreground font-medium">{contact.time}</span>
                  </div>
                  <p className={cn(
                    "text-[10px] truncate font-medium",
                    contact.unread > 0 ? "text-foreground font-black" : "text-muted-foreground"
                  )}>{contact.lastMsg}</p>
                </div>
                {contact.unread > 0 && (
                  <div className="w-4 h-4 bg-primary text-white text-[9px] font-black rounded-full flex items-center justify-center shrink-0">
                    {contact.unread}
                  </div>
                )}
              </div>
            ))}
          </div>
        </ScrollArea>
      </div>

      {/* Chat Area */}
      <div className="flex-1 flex flex-col bg-white/10 dark:bg-black/10 h-full">
        <div className="h-14 sm:h-16 border-b border-slate-200/50 dark:border-slate-800/50 flex items-center justify-between px-4 sm:px-6 backdrop-blur-md shrink-0">
          <div className="flex items-center gap-3">
            {isMobileView && (
              <Button variant="ghost" size="icon" className="rounded-full h-8 w-8 -ml-2" onClick={() => setShowContacts(true)}>
                <MessageCircle className="h-4 w-4" />
              </Button>
            )}
            <Avatar className="h-8 w-8 sm:h-9 sm:w-9">
              <AvatarFallback className="bg-primary/10 text-primary font-bold text-xs">{selectedContact.avatar}</AvatarFallback>
            </Avatar>
            <div className="min-w-0">
              <p className="font-bold text-sm truncate text-slate-900 dark:text-white">{selectedContact.name}</p>
              <p className={cn(
                "text-[10px] font-black uppercase tracking-widest",
                selectedContact.online ? "text-green-500" : "text-muted-foreground"
              )}>{selectedContact.online ? "Online" : "Offline"}</p>
            </div>
          </div>
          <div className="flex items-center gap-1 sm:gap-2">
            <Button variant="ghost" size="icon" className="rounded-full h-8 w-8"><Phone className="h-4 w-4" /></Button>
            <Button variant="ghost" size="icon" className="rounded-full h-8 w-8"><Video className="h-4 w-4" /></Button>
            <Button variant="ghost" size="icon" className="rounded-full h-8 w-8"><MoreHorizontal className="h-4 w-4" /></Button>
          </div>
        </div>

        <ScrollArea className="flex-1 p-4 sm:p-6">
          <div className="space-y-4 sm:space-y-6">
            <div className="flex justify-center">
              <span className="text-[9px] font-black text-muted-foreground uppercase tracking-widest bg-slate-100 dark:bg-slate-900 px-3 py-1 rounded-full">Conversation Started</span>
            </div>
            
            {selectedContact.messages.map((msg, idx) => (
              <div 
                key={msg.id} 
                className={cn(
                  "flex gap-2.5 max-w-[85%] sm:max-w-[70%]",
                  msg.isMe ? "ml-auto flex-row-reverse" : ""
                )}
                ref={idx === selectedContact.messages.length - 1 ? scrollRef : null}
              >
                {!msg.isMe && (
                  <Avatar className="h-7 w-7 mt-1 shrink-0">
                    <AvatarFallback className="text-[9px] font-bold">{selectedContact.avatar}</AvatarFallback>
                  </Avatar>
                )}
                <div className={cn("space-y-1", msg.isMe ? "items-end flex flex-col" : "")}>
                  <div className={cn(
                    "p-3 sm:p-4 rounded-2xl shadow-sm border relative group",
                    msg.isMe 
                      ? "bg-primary text-white rounded-tr-none border-primary shadow-lg shadow-primary/20" 
                      : "bg-white dark:bg-slate-900 rounded-tl-none border-slate-100 dark:border-slate-800"
                  )}>
                    <p className="text-xs sm:text-sm font-medium leading-relaxed">{msg.text}</p>
                    <div className={cn(
                      "absolute -bottom-5 flex items-center gap-1 text-[8px] font-black uppercase tracking-tighter opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap",
                      msg.isMe ? "right-0" : "left-0"
                    )}>
                      {msg.type === 'whatsapp' ? (
                        <><MessageCircle className="h-2 w-2 text-green-500" /> WhatsApp</>
                      ) : (
                        <><Smartphone className="h-2 w-2 text-blue-500" /> Text</>
                      )}
                    </div>
                  </div>
                  <span className="text-[9px] text-muted-foreground font-bold mt-1">{msg.time}</span>
                </div>
              </div>
            ))}
          </div>
        </ScrollArea>

        <div className="p-3 sm:p-4 bg-white/30 dark:bg-black/20 backdrop-blur-md shrink-0">
          <form 
            onSubmit={handleSendMessage}
            className="flex flex-col gap-2"
          >
            <div className="flex items-center gap-2 px-1">
              <Button 
                type="button"
                variant="ghost" 
                size="sm" 
                onClick={() => setMessageType('text')}
                className={cn(
                  "h-6 rounded-lg text-[9px] font-black uppercase gap-1.5 px-2",
                  messageType === 'text' ? "bg-blue-500/10 text-blue-500" : "text-muted-foreground"
                )}
              >
                <Smartphone className="h-2.5 w-2.5" />
                Text
              </Button>
              <Button 
                type="button"
                variant="ghost" 
                size="sm" 
                onClick={() => setMessageType('whatsapp')}
                className={cn(
                  "h-6 rounded-lg text-[9px] font-black uppercase gap-1.5 px-2",
                  messageType === 'whatsapp' ? "bg-green-500/10 text-green-500" : "text-muted-foreground"
                )}
              >
                <MessageCircle className="h-2.5 w-2.5" />
                WhatsApp
              </Button>
            </div>
            <div className="flex items-center gap-2 sm:gap-3 bg-white dark:bg-slate-900 p-1.5 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm">
              <Button type="button" variant="ghost" size="icon" className="rounded-lg h-8 w-8 text-muted-foreground shrink-0"><Paperclip className="h-4 w-4" /></Button>
              <Input 
                placeholder={`Type ${messageType}...`}
                className="border-none bg-transparent focus-visible:ring-0 h-8 text-xs px-0" 
                value={newMessage}
                onChange={(e) => setNewMessage(e.target.value)}
              />
              <Button 
                type="submit"
                className={cn(
                  "rounded-lg h-8 w-8 p-0 shadow-lg transition-all shrink-0",
                  messageType === 'whatsapp' ? "bg-green-500 hover:bg-green-600 shadow-green-500/20" : "shadow-primary/20"
                )}
                disabled={!newMessage.trim()}
              >
                <Send className="h-3.5 w-3.5" />
              </Button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
