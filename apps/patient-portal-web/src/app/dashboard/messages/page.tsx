'use client';

import { useState, useEffect } from 'react';
import { Send, Search, User, Calendar } from 'lucide-react';
import { messagesStorage } from '../../../../lib/localStorage';
import type { Message } from '../../../../lib/mockData';

export default function MessagesPage() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [selectedThread, setSelectedThread] = useState<string | null>(null);
  const [replyText, setReplyText] = useState('');
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    const allMessages = messagesStorage.getAll();
    setMessages(allMessages);
    if (allMessages.length > 0 && !selectedThread) {
      setSelectedThread(allMessages[0].threadId);
    }
  }, []);

  let threads = messages.reduce((acc, msg) => {
    if (!acc.find(m => m.threadId === msg.threadId)) {
      acc.push(msg);
    }
    return acc;
  }, [] as Message[]);

  // Filter threads by search query - search across all messages in each thread
  if (searchQuery) {
    const query = searchQuery.toLowerCase();
    threads = threads.filter(thread => {
      // Get all messages in this thread
      const threadMessages = messages.filter(m => m.threadId === thread.threadId);
      // Check if any message in the thread matches the search query
      return threadMessages.some(msg =>
        msg.from.toLowerCase().includes(query) ||
        msg.subject.toLowerCase().includes(query) ||
        msg.content.toLowerCase().includes(query)
      );
    });
  }

  const selectedMessages = selectedThread 
    ? messages.filter(m => m.threadId === selectedThread).sort((a, b) => 
        new Date(a.timestamp).getTime() - new Date(b.timestamp).getTime()
      )
    : [];

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffDays = Math.floor((now.getTime() - date.getTime()) / (1000 * 60 * 60 * 24));
    
    if (diffDays === 0) return 'Today';
    if (diffDays === 1) return 'Yesterday';
    if (diffDays < 7) return `${diffDays} days ago`;
    
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
  };

  const formatTime = (dateString: string) => {
    return new Date(dateString).toLocaleTimeString('en-US', { 
      hour: 'numeric', 
      minute: '2-digit',
      hour12: true 
    });
  };

  const handleSendReply = () => {
    if (!replyText.trim() || !selectedThread) return;
    
    // Create new message
    const newMessage: Message = {
      id: `msg_${Date.now()}`,
      threadId: selectedThread,
      from: 'You',
      fromType: 'patient',
      to: selectedMessages[0]?.from || '',
      subject: selectedMessages[0]?.subject || '',
      content: replyText,
      timestamp: new Date().toISOString(),
      read: true,
    };

    setMessages([...messages, newMessage]);
    messagesStorage.add(newMessage);
    setReplyText('');
  };

  return (
    <div className="flex-1 overflow-auto">
      <div className="p-4 md:p-6 ">
        {/* Header */}
        <div className="mb-6">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Messages</h1>
          <p className="text-gray-600">Communicate securely with your healthcare providers</p>
        </div>

        {/* Messages Layout */}
        <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
          <div className="flex flex-col lg:flex-row h-[calc(100vh-250px)] min-h-[600px]">
            {/* Thread List - Left Side */}
            <div className="lg:w-1/3 border-b lg:border-b-0 lg:border-r border-gray-200">
              {/* Search */}
              <div className="p-4 border-b border-gray-200">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <input
                    type="text"
                    placeholder="Search messages..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="h-12 w-full pl-10 pr-4 text-base border-2 border-gray-300 rounded-lg focus:border-emerald-500 focus:ring-0 transition-colors"
                  />
                </div>
              </div>

              {/* Thread List */}
              <div className="overflow-y-auto h-[calc(100%-73px)]">
                {threads.length === 0 ? (
                  <div className="p-6 text-center">
                    <p className="text-gray-600">No messages</p>
                  </div>
                ) : (
                  threads.map((thread) => {
                    const unreadCount = messages.filter(m => 
                      m.threadId === thread.threadId && !m.read
                    ).length;
                    
                    return (
                      <div
                        key={thread.threadId}
                        onClick={() => setSelectedThread(thread.threadId)}
                        className={`p-4 border-b border-gray-100 cursor-pointer transition-colors ${
                          selectedThread === thread.threadId
                            ? 'bg-emerald-50 border-l-4 border-l-emerald-500'
                            : 'hover:bg-gray-50'
                        }`}
                      >
                        <div className="flex items-start gap-3">
                          <div className="w-10 h-10 bg-gradient-to-br from-emerald-500 to-teal-600 rounded-full flex items-center justify-center text-white font-bold flex-shrink-0">
                            {thread.from.charAt(0)}
                          </div>
                          
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center justify-between mb-1">
                              <h4 className={`font-semibold truncate ${
                                !thread.read ? 'text-gray-900' : 'text-gray-700'
                              }`}>
                                {thread.from}
                              </h4>
                              {unreadCount > 0 && (
                                <span className="ml-2 px-2 py-0.5 text-xs rounded-full bg-emerald-500 text-white">
                                  {unreadCount}
                                </span>
                              )}
                            </div>
                            <p className={`text-sm truncate mb-1 ${
                              !thread.read ? 'font-semibold text-gray-900' : 'text-gray-600'
                            }`}>
                              {thread.subject}
                            </p>
                            <p className="text-xs text-gray-500">{formatDate(thread.timestamp)}</p>
                          </div>
                        </div>
                      </div>
                    );
                  })
                )}
              </div>
            </div>

            {/* Conversation View - Right Side */}
            <div className="flex-1 flex flex-col">
              {selectedMessages.length === 0 ? (
                <div className="flex-1 flex items-center justify-center p-6">
                  <div className="text-center">
                    <User className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                    <p className="text-gray-600">Select a conversation to view messages</p>
                  </div>
                </div>
              ) : (
                <>
                  {/* Conversation Header */}
                  <div className="p-4 border-b border-gray-200">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 bg-gradient-to-br from-emerald-500 to-teal-600 rounded-full flex items-center justify-center text-white font-bold">
                        {selectedMessages[0].from.charAt(0)}
                      </div>
                      <div>
                        <h3 className="font-semibold text-gray-900">{selectedMessages[0].from}</h3>
                        <p className="text-sm text-gray-600">{selectedMessages[0].subject}</p>
                      </div>
                    </div>
                  </div>

                  {/* Messages */}
                  <div className="flex-1 overflow-y-auto p-4 space-y-4">
                    {selectedMessages.map((message) => (
                      <div
                        key={message.id}
                        className={`flex ${message.from === 'You' ? 'justify-end' : 'justify-start'}`}
                      >
                        <div className={`max-w-[70%] ${
                          message.from === 'You' 
                            ? 'bg-gradient-to-r from-emerald-500 to-teal-600 text-white' 
                            : 'bg-gray-100 text-gray-900'
                        } rounded-xl p-4`}>
                          <p className="text-sm mb-2">{message.content}</p>
                          <div className="flex items-center gap-2 text-xs opacity-75">
                            <Calendar className="w-3 h-3" />
                            <span>{formatDate(message.timestamp)} at {formatTime(message.timestamp)}</span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Reply Input */}
                  <div className="p-4 border-t border-gray-200">
                    <div className="flex gap-3">
                      <input
                        type="text"
                        value={replyText}
                        onChange={(e) => setReplyText(e.target.value)}
                        onKeyPress={(e) => {
                          if (e.key === 'Enter' && !e.shiftKey) {
                            e.preventDefault();
                            handleSendReply();
                          }
                        }}
                        placeholder="Type your message..."
                        className="flex-1 h-12 px-4 text-base border-2 border-gray-300 rounded-lg focus:border-emerald-500 focus:ring-0 transition-colors"
                      />
                      <button
                        onClick={handleSendReply}
                        disabled={!replyText.trim()}
                        className="h-12 px-6 text-base bg-gradient-to-r from-emerald-500 to-teal-600 text-white font-semibold rounded-lg hover:from-emerald-600 hover:to-teal-700 transition-all duration-200 inline-flex items-center justify-center disabled:opacity-50 disabled:cursor-not-allowed"
                      >
                        <Send className="w-5 h-5 mr-2" />
                        Send
                      </button>
                    </div>
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
