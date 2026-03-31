import React, { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import Layout from '../../components/layout/Layout';
import Card from '../../components/common/Card';
import Button from '../../components/common/Button';
import { Plus, MessageSquare, Briefcase, TrendingUp, AlertCircle, Loader, CheckCircle, XCircle, FilePlus, History, HelpCircle, Settings } from 'lucide-react';
import { getRequests, getConversations, updateJobStatus } from '../../utils/api';

const ClientDashboard = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [requests, setRequests] = useState([]);
  const [conversations, setConversations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    loadDashboardData();
  }, []);

  const loadDashboardData = async () => {
    try {
      setLoading(true);
      const requestsRes = await getRequests();
      const conversationsRes = await getConversations();

      setRequests(Array.isArray(requestsRes) ? requestsRes : (requestsRes.requests || []));
      setConversations(Array.isArray(conversationsRes) ? conversationsRes : (conversationsRes.conversations || []));
    } catch (err) {
      console.error('Client dashboard load error:', err);
      if (err.message && (err.message.includes('Authorization token missing') || err.message.includes('401') || err.message.includes('Invalid token'))) {
        setError('Session expirée, veuillez vous reconnecter.');
      } else {
        setError('Erreur lors du chargement');
      }
    } finally {
      setLoading(false);
    }
  };

  const updateRequestStatus = async (id, status) => {
    setRequests(prev => prev.map(req => req.id === id ? { ...req, status } : req));
    try {
      await updateJobStatus(id, status);
    } catch (err) {
      console.error('Failed to update request status:', err);
    }
  };

  const stats = [
    { label: 'Actives', value: requests.filter(r => r.status === 'pending').length, icon: Briefcase, bgColor: 'bg-blue-50' },
    { label: 'Complétées', value: requests.filter(r => r.status === 'completed').length, icon: TrendingUp, bgColor: 'bg-green-50' },
    { label: 'Messages', value: conversations.length, icon: MessageSquare, bgColor: 'bg-purple-50' }
  ];

  if (loading) return (<Layout role="client" user={user}><div className="flex justify-center py-12"><Loader className="w-8 h-8 text-blue-600 animate-spin" /></div></Layout>);

  return (
    <Layout role="client" user={user}>
      <div className="space-y-8">
        <div>
          <h1 className="text-3xl font-bold">Tableau de bord Client</h1>
          <p className="text-gray-600 mt-2">Bienvenue, {user?.name || 'Client'}</p>
        </div>
        {error && <div className="p-4 bg-red-50 border border-red-200 rounded-lg"><p className="text-red-700">{error}</p></div>}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {stats.map((stat, i) => {
            const Icon = stat.icon;
            return (
              <Card key={i} className={stat.bgColor}>
                <div className="flex items-start justify-between">
                  <div>
                    <p className="text-gray-600 text-sm font-medium">{stat.label}</p>
                    <p className="text-3xl font-bold text-gray-900 mt-2">{stat.value}</p>
                  </div>
                  <Icon className="w-8 h-8 opacity-50" />
                </div>
              </Card>
            );
          })}
        </div>

        <div className="bg-white border border-gray-200 rounded-lg p-4 shadow-sm">
          <h2 className="text-xl font-semibold mb-3">Actions rapides</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <button
              className="flex items-center gap-3 p-4 rounded-xl border border-gray-200 hover:shadow-lg transition-all bg-indigo-50"
              onClick={() => navigate('/client/request-service')}
            >
              <div className="w-10 h-10 rounded-lg bg-blue-600 text-white flex items-center justify-center">
                <FilePlus className="w-5 h-5" />
              </div>
              <span className="font-semibold text-gray-800">Nouvelle demande</span>
            </button>
            <button
              className="flex items-center gap-3 p-4 rounded-xl border border-gray-200 hover:shadow-lg transition-all bg-green-50"
              onClick={() => navigate('/client/my-requests')}
            >
              <div className="w-10 h-10 rounded-lg bg-green-600 text-white flex items-center justify-center">
                <History className="w-5 h-5" />
              </div>
              <span className="font-semibold text-gray-800">Historique</span>
            </button>
            <button
              className="flex items-center gap-3 p-4 rounded-xl border border-gray-200 hover:shadow-lg transition-all bg-red-50"
              onClick={() => navigate('/client/support')}
            >
              <div className="w-10 h-10 rounded-lg bg-red-600 text-white flex items-center justify-center">
                <HelpCircle className="w-5 h-5" />
              </div>
              <span className="font-semibold text-gray-800">Assistance</span>
            </button>
            <button
              className="flex items-center gap-3 p-4 rounded-xl border border-gray-200 hover:shadow-lg transition-all bg-purple-50"
              onClick={() => navigate('/settings')}
            >
              <div className="w-10 h-10 rounded-lg bg-purple-600 text-white flex items-center justify-center">
                <Settings className="w-5 h-5" />
              </div>
              <span className="font-semibold text-gray-800">Paramètres</span>
            </button>
          </div>
        </div>

        <div className="bg-white border border-gray-200 rounded-lg p-4 shadow-sm">
          <h2 className="text-xl font-semibold mb-3">Demandes récentes</h2>
          {requests.length === 0 ? (
            <p className="text-gray-500">Aucune demande récente.</p>
          ) : (
            <div className="space-y-3">
              {requests
                .slice()
                .sort((a, b) => new Date(b.created_at || b.updated_at || b.id) - new Date(a.created_at || a.updated_at || a.id))
                .slice(0, 5)
                .map((request) => (
                  <Card key={request.id} className="bg-gray-50">
                    <div className="flex flex-col gap-3">
                      <div className="flex justify-between items-start">
                        <div>
                          <p className="font-semibold text-gray-800">{request.service_name || request.service}</p>
                          <p className="text-gray-600 text-sm mt-1">{request.description || 'Pas de description'}</p>
                          <p className="text-gray-500 text-xs mt-1">{request.status && request.status.charAt(0).toUpperCase() + request.status.slice(1)}</p>
                        </div>
                        <span className="text-xs text-gray-500">{request.created_at ? new Date(request.created_at).toLocaleString('fr-FR') : '-'}</span>
                      </div>
                      <div className="flex gap-2">
                        <Button
                          className="bg-emerald-600 text-white hover:bg-emerald-700 border border-emerald-700"
                          onClick={() => updateRequestStatus(request.id, 'completed')}
                        >
                          <CheckCircle className="w-4 h-4" /> Terminé
                        </Button>
                        <Button
                          className="bg-gray-200 text-gray-800 hover:bg-gray-300 border border-gray-400"
                          onClick={() => updateRequestStatus(request.id, 'pending')}
                        >
                          <XCircle className="w-4 h-4" /> Non terminé
                        </Button>
                      </div>
                    </div>
                  </Card>
                ))}
            </div>
          )}
        </div>
      </div>
    </Layout>
  );
};
export default ClientDashboard;
