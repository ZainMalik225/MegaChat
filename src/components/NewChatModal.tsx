'use client';

import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useChat } from '@/contexts/ChatContext';
import { useAuth } from '@/contexts/AuthContext';

interface NewChatModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function NewChatModal({ isOpen, onClose }: NewChatModalProps) {
  const [participantEmail, setParticipantEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const { createConversation, setCurrentConversation } = useChat();
  const { user } = useAuth();

  const handleCreateChat = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!participantEmail.trim()) return;

    setLoading(true);
    setError('');

    try {
      // For demo purposes, we'll create a conversation with a dummy participant ID
      // In a real app, you'd look up the user by email
      const dummyParticipantId = `user_${Date.now()}`;
      const conversationId = await createConversation([dummyParticipantId]);
      
      // Close modal and reset form
      setParticipantEmail('');
      onClose();
      
      // Optionally, you could set this as the current conversation
      // setCurrentConversation({ id: conversationId, participants: [user?.uid, dummyParticipantId] });
    } catch (err: any) {
      setError(err.message || 'Failed to create conversation');
    } finally {
      setLoading(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg p-6 w-full max-w-md mx-4">
        <h2 className="text-xl font-semibold mb-4">Start New Chat</h2>
        
        <form onSubmit={handleCreateChat}>
          <div className="mb-4">
            <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
              Participant Email
            </label>
            <Input
              id="email"
              type="email"
              value={participantEmail}
              onChange={(e) => setParticipantEmail(e.target.value)}
              placeholder="Enter email address"
              required
            />
          </div>

          {error && (
            <div className="text-red-600 text-sm mb-4">{error}</div>
          )}

          <div className="flex space-x-3">
            <Button
              type="button"
              variant="outline"
              onClick={onClose}
              className="flex-1"
            >
              Cancel
            </Button>
            <Button
              type="submit"
              disabled={loading || !participantEmail.trim()}
              className="flex-1 bg-green-600 hover:bg-green-700"
            >
              {loading ? 'Creating...' : 'Create Chat'}
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}