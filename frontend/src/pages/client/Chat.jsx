import React from 'react';
import Layout from '../../components/layout/Layout';
import ChatPage from '../../components/chat/ChatPage';
import { useAuth } from '../../context/AuthContext';
const Chat = () => {
  const { user } = useAuth();
  return (
    <Layout role="client" user={user}>
      <ChatPage title="Chat avec un travailleur" />
    </Layout>
  );
};
export default Chat;
