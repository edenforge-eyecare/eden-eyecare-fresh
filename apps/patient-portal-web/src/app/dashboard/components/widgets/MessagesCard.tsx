'use client';

import { MessageSquare, ChevronRight } from 'lucide-react';
import { useEffect, useState } from 'react';
import { messagesStorage } from '../../../../../lib/localStorage';
import type { Message } from '../../../../../lib/mockData';

export default function MessagesCard() {
  const [unreadCount, setUnreadCount] = useState(0);
  const [latestMessage, setLatestMessage] = useState<Message | null>(null);

  useEffect(() => {
    const messages = messagesStorage.getAll();
    const unread = messages.filter(msg => !msg.read);
    setUnreadCount(unread.length);
    
    if (unread.length > 0) {
      setLatestMessage(unread[0]);
    } else if (messages.length > 0) {
      setLatestMessage(messages[0]);
    }
  }, []);

  const formatTimestamp = (timestamp: string) => {
    const date = new Date(timestamp);
    const now = new Date();
    const diffMs = now.getTime() - date.getTime();
    const diffHours = Math.floor(diffMs / (1000 * 60 * 60));
    
    if (diffHours < 24) {
      return date.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' });
    }
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
  };

  const truncateText = (text: string, maxLength: number) => {
    if (text.length <= maxLength) return text;
    return text.slice(0, maxLength) + '...';
  };

  return (
    <div className="bg-white rounded-xl border border-gray-200 p-6">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-emerald-100 rounded-lg flex items-center justify-center">
            <MessageSquare className="w-5 h-5 text-emerald-600" />
          </div>
          <div>
            <h3 className="font-semibold text-gray-900">Messages</h3>
            <p className="text-sm text-gray-500">{unreadCount} unread</p>
          </div>
        </div>
        {unreadCount > 0 && (
          <span className="bg-red-500 text-white text-xs font-bold px-2 py-1 rounded-full">
            {unreadCount}
          </span>
        )}
      </div>

      {latestMessage ? (
        <div className="space-y-3">
          <div className="pb-3 border-b border-gray-100">
            <div className="flex items-start justify-between mb-1">
              <span className="font-medium text-gray-900 text-sm">
                {latestMessage.from}
              </span>
              <span className="text-xs text-gray-500">
                {formatTimestamp(latestMessage.timestamp)}
              </span>
            </div>
            <p className="text-sm font-medium text-gray-700 mb-1">
              {latestMessage.subject}
            </p>
            <p className="text-sm text-gray-600">
              {truncateText(latestMessage.content, 80)}
            </p>
          </div>

          <button className="w-full h-11 flex items-center justify-center gap-2 text-emerald-600 hover:text-emerald-700 font-medium text-base rounded-lg hover:bg-emerald-50 transition">
            Open Inbox
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      ) : (
        <div className="text-center py-8">
          <MessageSquare className="w-12 h-12 text-gray-300 mx-auto mb-3" />
          <p className="text-gray-500 text-sm">No messages yet</p>
        </div>
      )}
    </div>
  );
}
