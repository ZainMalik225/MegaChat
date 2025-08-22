'use client';

import React, { useState } from 'react';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Separator } from '@/components/ui/separator';
import { useChat } from '@/contexts/ChatContext';
import { useAuth } from '@/contexts/AuthContext';
import { formatTime, formatDate } from '@/lib/utils';
import { Message, Conversation } from '@/contexts/ChatContext';
import { Plus, Search } from 'lucide-react';
import NewChatModal from './NewChatModal';

export default function Sidebar() {
  const { conversations, currentConversation, setCurrentConversation, loading } = useChat();
  const { user } = useAuth();
  const [isNewChatModalOpen, setIsNewChatModalOpen] = useState(false);

  const getConversationName = (conversation: Conversation) => {
    // For now, just show the other participant's ID
    // In a real app, you'd fetch user profiles
    const otherParticipant = conversation.participants.find(id => id !== user?.uid);
    return otherParticipant ? `User ${otherParticipant.slice(0, 8)}` : 'Unknown User';
  };

  const getLastMessagePreview = (conversation: Conversation) => {
    if (!conversation.lastMessage) return 'No messages yet';
    return conversation.lastMessage.text.length > 30 
      ? conversation.lastMessage.text.substring(0, 30) + '...'
      : conversation.lastMessage.text;
  };

  const getLastMessageTime = (conversation: Conversation) => {
    if (!conversation.lastMessageTime) return '';
    const date = conversation.lastMessageTime.toDate();
    const now = new Date();
    const diffTime = Math.abs(now.getTime() - date.getTime());
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    
    if (diffDays === 0) return formatTime(date);
    if (diffDays === 1) return 'Yesterday';
    if (diffDays < 7) return formatDate(date);
    return formatDate(date);
  };

  if (loading) {
    return (
      <div className="w-80 bg-white border-r border-gray-200 flex items-center justify-center">
        <div className="text-gray-500">Loading conversations...</div>
      </div>
    );
  }

  return (
    <div className="w-80 bg-white border-r border-gray-200 flex flex-col">
      {/* Header */}
      <div className="p-4 border-b border-gray-200">
        <div className="flex items-center justify-between">
          <h1 className="text-xl font-semibold text-gray-900">Chats</h1>
          <button 
            className="p-2 rounded-full hover:bg-gray-100"
            onClick={() => setIsNewChatModalOpen(true)}
          >
            <Plus className="h-5 w-5 text-gray-600" />
          </button>
        </div>
        
        {/* Search */}
        <div className="mt-4 relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
          <input
            type="text"
            placeholder="Search or start new chat"
            className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
          />
        </div>
      </div>

      {/* Conversations List */}
      <ScrollArea className="flex-1">
        <div className="p-2">
          {conversations.length === 0 ? (
            <div className="text-center py-8 text-gray-500">
              <p>No conversations yet</p>
              <p className="text-sm">Start a new chat to begin messaging</p>
            </div>
          ) : (
            conversations.map((conversation) => (
              <div
                key={conversation.id}
                className={`p-3 rounded-lg cursor-pointer transition-colors ${
                  currentConversation?.id === conversation.id
                    ? 'bg-green-50 border border-green-200'
                    : 'hover:bg-gray-50'
                }`}
                onClick={() => setCurrentConversation(conversation)}
              >
                <div className="flex items-center space-x-3">
                  <Avatar className="h-10 w-10">
                    <AvatarImage src="" />
                    <AvatarFallback className="bg-green-100 text-green-600">
                      {getConversationName(conversation).charAt(0)}
                    </AvatarFallback>
                  </Avatar>
                  
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between">
                      <h3 className="text-sm font-medium text-gray-900 truncate">
                        {getConversationName(conversation)}
                      </h3>
                      <span className="text-xs text-gray-500">
                        {getLastMessageTime(conversation)}
                      </span>
                    </div>
                    <p className="text-sm text-gray-500 truncate">
                      {getLastMessagePreview(conversation)}
                    </p>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </ScrollArea>
      
      <NewChatModal 
        isOpen={isNewChatModalOpen}
        onClose={() => setIsNewChatModalOpen(false)}
      />
    </div>
  );
}