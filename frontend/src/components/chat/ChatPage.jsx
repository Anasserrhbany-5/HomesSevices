import React, { useEffect, useMemo, useRef, useState, useCallback } from 'react';
import Card from '../common/Card';
import Button from '../common/Button';
import Input from '../common/Input';
import { useAuth } from '../../context/AuthContext';
import { useLocation } from 'react-router-dom';
import { sendMessage, getConversations, getMessages, getWorkers } from '../../utils/api';
const formatDateTime = (value) => {
  if (!value) return '-';
  const d = new Date(value);
  return isNaN(d.getTime()) ? value : d.toLocaleString();
};
const ChatPage = ({ title }) => {
  const { user } = useAuth();
  const location = useLocation();
  const [conversations, setConversations] = useState([]);
  const [workers, setWorkers] = useState([]);
  const [selectedUser, setSelectedUser] = useState(null);
  const [messages, setMessages] = useState([]);
  const [newMessage, setNewMessage] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const listRef = useRef(null);
  const isClient = user?.role === 'client';
  const listItems = isClient ? workers : conversations;
  const loadConversations = useCallback(async () => {
    try {
      const data = await getConversations();
      const conversations = Array.isArray(data) ? data : data.conversations || [];
      setConversations(conversations);
      const selectedWorkerId = location.state?.selectedWorkerId;
      if (selectedWorkerId && !selectedUser) {
        const workerFromConversations = conversations.find(conv => conv.id === selectedWorkerId);
        if (workerFromConversations) {
          setSelectedUser(workerFromConversations);
        }
      } else if (!selectedUser && conversations.length > 0) {
        setSelectedUser(conversations[0]);
      }
    } catch (err) {
      console.error('Failed to load conversations:', err);
      setError(err.message || 'Impossible de charger les conversations');
    }
  }, [selectedUser, location.state]);
  const loadWorkers = useCallback(async () => {
    try {
      const data = await getWorkers();
      const workers = Array.isArray(data) ? data : data.workers || [];
      setWorkers(workers);
      const selectedWorkerId = location.state?.selectedWorkerId;
      if (selectedWorkerId && !selectedUser) {
        const worker = workers.find(w => w.id === selectedWorkerId);
        if (worker) {
          setSelectedUser(worker);
        }
      } else if (!selectedUser && workers.length > 0) {
        setSelectedUser(workers[0]);
      }
    } catch (err) {
      console.error('Failed to load workers:', err);
      setError(err.message || 'Impossible de charger les travailleurs');
    }
  }, [selectedUser, location.state]);
  const loadMessages = useCallback(async (partnerId) => {
    if (!partnerId) return;
    setLoading(true);
    setError('');
    try {
      const data = await getMessages(partnerId);
      const messages = Array.isArray(data) ? data : data.messages || [];
      setMessages(messages);
      requestAnimationFrame(() => {
        if (listRef.current) {
          listRef.current.scrollTop = listRef.current.scrollHeight;
        }
      });
    } catch (err) {
      console.error('Failed to load messages:', err);
      setError(err.message || 'Impossible de charger les messages');
    } finally {
      setLoading(false);
    }
  }, []);
  useEffect(() => {
    if (isClient) {
      loadWorkers();
    } else {
      loadConversations();
    }
  }, [isClient, loadWorkers, loadConversations]);
  useEffect(() => {
    if (selectedUser) {
      loadMessages(selectedUser.id);
    }
  }, [selectedUser, loadMessages]);
  useEffect(() => {
    if (!selectedUser) return undefined;
    const interval = setInterval(() => {
      loadMessages(selectedUser.id);
    }, 5000);
    return () => clearInterval(interval);
  }, [selectedUser, loadMessages]);
  const handleSend = async () => {
    if (!newMessage.trim() || !selectedUser) return;
    try {
      await sendMessage(selectedUser.id, newMessage.trim());
      setNewMessage('');
      await loadMessages(selectedUser.id);
    } catch (err) {
      console.error('Failed to send message:', err);
      setError(err.message || 'Impossible d\'envoyer le message');
    }
  };
  const handleSelectUser = (user) => {
    setSelectedUser(user);
  };
  const partnerName = useMemo(() => {
    if (!selectedUser) return '...';
    return selectedUser.name || `Utilisateur ${selectedUser.id}`;
  }, [selectedUser]);
  return (
    <div className="w-full flex flex-col lg:flex-row gap-6">
      <div className="lg:w-1/3">
        <h1 className="text-3xl font-bold text-gray-900 mb-4">{title}</h1>
        <Card>
          <div className="space-y-2">
            <h2 className="text-lg font-semibold">{isClient ? 'Travailleurs' : 'Conversations'}</h2>
            {listItems.length === 0 ? (
              <p className="text-gray-500">{isClient ? 'Aucun travailleur disponible.' : 'Aucune conversation pour le moment.'}</p>
            ) : (
              <div className="space-y-2">
                {listItems.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleSelectUser(item)}
                    className={`w-full text-left p-3 rounded-lg transition-colors ${
                      selectedUser?.id === item.id ? 'bg-blue-50 border border-blue-200' : 'bg-white border border-gray-200'
                    }`}
                  >
                    <div className="flex justify-between items-center">
                      <span className="font-medium text-gray-900">{item.name}</span>
                      {item.last_at && <span className="text-xs text-gray-400">{formatDateTime(item.last_at)}</span>}
                    </div>
                    {item.last_message && <p className="text-sm text-gray-600 truncate">{item.last_message}</p>}
                  </button>
                ))}
              </div>
            )}
          </div>
        </Card>
      </div>
      <div className="lg:w-2/3 flex flex-col">
        <Card className="flex-1 flex flex-col">
          <div className="p-4 border-b border-gray-200">
            <h2 className="text-xl font-semibold text-gray-900">Conversation avec {partnerName}</h2>
          </div>
          <div ref={listRef} className="flex-1 overflow-y-auto p-4 space-y-3">
            {loading && <p className="text-gray-600">Chargement des messages…</p>}
            {error && <p className="text-red-500">{error}</p>}
            {!loading && !error && messages.length === 0 && (
              <p className="text-gray-500">Aucun message pour l'instant. Envoyez le premier message !</p>
            )}
            {!loading && !error && messages.map((msg) => (
              <div
                key={msg.id}
                className={`max-w-[80%] p-3 rounded-xl ${msg.sender_id === selectedUser?.id ? 'bg-gray-100 text-gray-900 self-start' : 'bg-blue-500 text-white self-end'}`}
              >
                <p className="text-sm">{msg.message}</p>
                <p className="text-xs opacity-70 mt-1">{formatDateTime(msg.created_at)}</p>
              </div>
            ))}
          </div>
          <div className="border-t p-4 flex gap-2">
            <Input
              value={newMessage}
              onChange={(e) => setNewMessage(e.target.value)}
              placeholder="Écrire un message..."
              className="flex-1"
              onKeyPress={(e) => e.key === 'Enter' && handleSend()}
              disabled={!selectedUser}
            />
            <Button onClick={handleSend} disabled={!selectedUser || !newMessage.trim()}>
              Envoyer
            </Button>
          </div>
        </Card>
      </div>
    </div>
  );
};
export default ChatPage;
