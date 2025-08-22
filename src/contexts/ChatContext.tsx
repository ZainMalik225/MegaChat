'use client';

import React, { createContext, useContext, useEffect, useState } from 'react';
import { 
  collection, 
  query, 
  orderBy, 
  onSnapshot, 
  addDoc, 
  serverTimestamp,
  where,
  or,
  Timestamp
} from 'firebase/firestore';
import { db } from '@/lib/firebase';
import { useAuth } from './AuthContext';

export interface Message {
  id: string;
  text: string;
  senderId: string;
  timestamp: Timestamp;
  imageUrl?: string;
}

export interface Conversation {
  id: string;
  participants: string[];
  lastMessage?: Message;
  lastMessageTime?: Timestamp;
}

interface ChatContextType {
  conversations: Conversation[];
  currentConversation: Conversation | null;
  messages: Message[];
  sendMessage: (text: string, conversationId: string) => Promise<void>;
  createConversation: (participantIds: string[]) => Promise<string>;
  setCurrentConversation: (conversation: Conversation | null) => void;
  loading: boolean;
}

const ChatContext = createContext<ChatContextType | undefined>(undefined);

export function ChatProvider({ children }: { children: React.ReactNode }) {
  const { user } = useAuth();
  const [conversations, setConversations] = useState<Conversation[]>([]);
  const [currentConversation, setCurrentConversation] = useState<Conversation | null>(null);
  const [messages, setMessages] = useState<Message[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) return;

    // Listen to conversations where user is a participant
    const conversationsQuery = query(
      collection(db, 'conversations'),
      where('participants', 'array-contains', user.uid),
      orderBy('lastMessageTime', 'desc')
    );

    const unsubscribeConversations = onSnapshot(conversationsQuery, (snapshot) => {
      const conversationsData: Conversation[] = [];
      snapshot.forEach((doc) => {
        conversationsData.push({ id: doc.id, ...doc.data() } as Conversation);
      });
      setConversations(conversationsData);
      setLoading(false);
    });

    return () => unsubscribeConversations();
  }, [user]);

  useEffect(() => {
    if (!currentConversation || !user) return;

    // Listen to messages in current conversation
    const messagesQuery = query(
      collection(db, `conversations/${currentConversation.id}/messages`),
      orderBy('timestamp', 'asc')
    );

    const unsubscribeMessages = onSnapshot(messagesQuery, (snapshot) => {
      const messagesData: Message[] = [];
      snapshot.forEach((doc) => {
        messagesData.push({ id: doc.id, ...doc.data() } as Message);
      });
      setMessages(messagesData);
    });

    return () => unsubscribeMessages();
  }, [currentConversation, user]);

  const sendMessage = async (text: string, conversationId: string) => {
    if (!user) return;

    const messageData = {
      text,
      senderId: user.uid,
      timestamp: serverTimestamp(),
    };

    await addDoc(collection(db, `conversations/${conversationId}/messages`), messageData);

    // Update conversation's last message
    // This would typically be done with a Cloud Function, but for simplicity we'll do it here
  };

  const createConversation = async (participantIds: string[]): Promise<string> => {
    if (!user) throw new Error('User not authenticated');

    const conversationData = {
      participants: [...participantIds, user.uid],
      createdAt: serverTimestamp(),
    };

    const docRef = await addDoc(collection(db, 'conversations'), conversationData);
    return docRef.id;
  };

  const value = {
    conversations,
    currentConversation,
    messages,
    sendMessage,
    createConversation,
    setCurrentConversation,
    loading,
  };

  return (
    <ChatContext.Provider value={value}>
      {children}
    </ChatContext.Provider>
  );
}

export function useChat() {
  const context = useContext(ChatContext);
  if (context === undefined) {
    throw new Error('useChat must be used within a ChatProvider');
  }
  return context;
}