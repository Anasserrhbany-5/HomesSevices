import React from 'react';
import Layout from '../../components/layout/Layout';
import ChatPage from '../../components/chat/ChatPage';
import { useAuth } from '../../context/AuthContext';
const WorkerChat = () => {
  const { user } = useAuth();
  return (
    <Layout role="worker" user={user}>
      <ChatPage title="Chat avec un client" />
    </Layout>
  );
};
export default WorkerChat;
