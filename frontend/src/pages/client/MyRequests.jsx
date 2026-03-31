import React, { useState, useEffect } from 'react';
import Layout from '../../components/layout/Layout';
import Card from '../../components/common/Card';
import Button from '../../components/common/Button';
import { useAuth } from '../../context/AuthContext';
import { getRequests } from '../../utils/api';
import { useNavigate } from 'react-router-dom';
const MyRequests = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  useEffect(() => {
    const loadRequests = async () => {
      try {
        setLoading(true);
        const data = await getRequests();
        setRequests(data);
      } catch (err) {
        console.error('Failed to load requests:', err);
        setError(err.message || 'Impossible de charger les demandes');
      } finally {
        setLoading(false);
      }
    };
    loadRequests();
  }, []);
  const pendingRequests = requests.filter(r => r.status === 'pending');
  const acceptedRequests = requests.filter(r => r.status === 'accepted');
  const completedRequests = requests.filter(r => r.status === 'completed');
  const getStatusColor = (status) => {
    switch(status) {
      case 'pending': return 'bg-yellow-100 text-yellow-800';
      case 'accepted': return 'bg-blue-100 text-blue-800';
      case 'completed': return 'bg-green-100 text-green-800';
      case 'cancelled': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };
  const formatStatus = (status) => {
    const map = {
      'pending': 'En attente',
      'accepted': 'Acceptée',
      'completed': 'Complétée',
      'cancelled': 'Annulée'
    };
    return map[status] || status;
  };
  const formatDate = (dateStr) => {
    if (!dateStr) return '-';
    const d = new Date(dateStr);
    return isNaN(d.getTime()) ? dateStr : d.toLocaleDateString('fr-FR');
  };
  const handleChat = (workerId) => {
    navigate('/client/chat', { state: { selectedWorkerId: workerId } });
  };
  const handleContact = (workerId) => {
    navigate('/client/chat', { state: { selectedWorkerId: workerId } });
  };
  const handleRateWorker = (workerId, workerName) => {
    if (!workerId) return;
    navigate(`/client/rate-worker/${workerId}`, { state: { workerName } });
  };
  return (
    <Layout role="client" user={user}>
      <div className="space-y-6">
        <h1 className="text-3xl font-bold text-gray-900">Mes Demandes de Service</h1>
        {error && <p className="text-red-500">{error}</p>}
        {loading && <p className="text-gray-600">Chargement des demandes...</p>}
        {!loading && !error && (
          <>
            {}
            <div>
              <h2 className="text-2xl font-semibold text-gray-800 mb-4">Demandes en attente ({pendingRequests.length})</h2>
              {pendingRequests.length === 0 ? (
                <p className="text-gray-500">Aucune demande en attente.</p>
              ) : (
                <div className="grid gap-4">
                  {pendingRequests.map((request) => (
                    <Card key={request.id}>
                      <div className="flex justify-between items-start">
                        <div className="flex-1">
                          <h3 className="text-lg font-semibold text-gray-900">{request.service_name}</h3>
                          <p className="text-gray-600 mt-1">{request.description}</p>
                          <div className="mt-3 space-y-1 text-sm text-gray-600">
                            {request.location && <p>ðŸ“ Lieu: {request.location}</p>}
                            {request.budget && <p>ðŸ’° Budget: {parseFloat(request.budget).toFixed(2)} DH</p>}
                            {request.preferred_time && <p>ðŸ• Préféré: {new Date(request.preferred_time).toLocaleString('fr-FR')}</p>}
                            <p>ðŸ“… Créée: {formatDate(request.created_at)}</p>
                          </div>
                        </div>
                        <span className={`px-3 py-1 rounded-full text-sm font-medium whitespace-nowrap ml-4 ${getStatusColor(request.status)}`}>
                          {formatStatus(request.status)}
                        </span>
                      </div>
                    </Card>
                  ))}
                </div>
              )}
            </div>
            {}
            <div>
              <h2 className="text-2xl font-semibold text-gray-800 mb-4">Demandes acceptées ({acceptedRequests.length})</h2>
              {acceptedRequests.length === 0 ? (
                <p className="text-gray-500">Aucune demande acceptée.</p>
              ) : (
                <div className="grid gap-4">
                  {acceptedRequests.map((request) => (
                    <Card key={request.id}>
                      <div className="grid md:grid-cols-3 gap-4">
                        <div>
                          <h3 className="text-lg font-semibold text-gray-900">{request.service_name}</h3>
                          <p className="text-gray-600 mt-1">{request.description}</p>
                          <div className="mt-3 space-y-1 text-sm text-gray-600">
                            {request.location && <p>ðŸ“ Lieu: {request.location}</p>}
                            {request.budget && <p>ðŸ’° Budget: {parseFloat(request.budget).toFixed(2)} DH</p>}
                            {request.preferred_time && <p>ðŸ• Préféré: {new Date(request.preferred_time).toLocaleString('fr-FR')}</p>}
                          </div>
                        </div>
                        {}
                        {request.worker_id && (
                          <Card className="bg-blue-50 border border-blue-200">
                            <div className="space-y-3">
                              <h4 className="font-semibold text-gray-900">ðŸ‘¨â€ðŸ’¼ Travailleur acceptant</h4>
                              <div className="space-y-2 text-sm">
                                <p className="font-medium text-gray-900">{request.worker_name}</p>
                                <p className="text-gray-600">ðŸ“§ {request.worker_email}</p>
                              </div>
                              <Button size="sm" className="w-full" onClick={() => handleContact(request.worker_id)}>Contacter</Button>
                            </div>
                          </Card>
                        )}
                        {}
                        <div className="flex flex-col justify-between">
                          <span className={`px-3 py-1 rounded-full text-sm font-medium text-center ${getStatusColor(request.status)}`}>
                            {formatStatus(request.status)}
                          </span>
                          <div className="space-y-2 mt-2">
                            {request.worker_id && (
                              <>
                                <Button size="sm" variant="secondary" className="w-full" onClick={() => handleChat(request.worker_id)}>Chat</Button>
                                <Button size="sm" variant="secondary" className="w-full">Détails</Button>
                              </>
                            )}
                          </div>
                        </div>
                      </div>
                    </Card>
                  ))}
                </div>
              )}
            </div>
            {}
            <div>
              <h2 className="text-2xl font-semibold text-gray-800 mb-4">Demandes complétées ({completedRequests.length})</h2>
              {completedRequests.length === 0 ? (
                <p className="text-gray-500">Aucune demande complétée.</p>
              ) : (
                <div className="grid gap-4">
                  {completedRequests.map((request) => (
                    <Card key={request.id}>
                      <div className="grid md:grid-cols-3 gap-4">
                        <div>
                          <h3 className="text-lg font-semibold text-gray-900">{request.service_name}</h3>
                          <p className="text-gray-600 mt-1">{request.description}</p>
                          <div className="mt-3 space-y-1 text-sm text-gray-600">
                            {request.location && <p>ðŸ“ Lieu: {request.location}</p>}
                            {request.budget && <p>ðŸ’° Budget: {parseFloat(request.budget).toFixed(2)} DH</p>}
                            {request.preferred_time && <p>ðŸ• Préféré: {new Date(request.preferred_time).toLocaleString('fr-FR')}</p>}
                          </div>
                        </div>
                        {}
                        {request.worker_id && (
                          <Card className="bg-blue-50 border border-blue-200">
                            <div className="space-y-3">
                              <h4 className="font-semibold text-gray-900">ðŸ‘¨â€ðŸ’¼ Travailleur</h4>
                              <div className="space-y-2 text-sm">
                                <p className="font-medium text-gray-900">{request.worker_name}</p>
                                <p className="text-gray-600">ðŸ“§ {request.worker_email}</p>
                              </div>
                              <Button size="sm" className="w-full" onClick={() => handleContact(request.worker_id)}>Contacter</Button>
                            </div>
                          </Card>
                        )}
                        {}
                        <div className="flex flex-col justify-between">
                          <span className={`px-3 py-1 rounded-full text-sm font-medium text-center ${getStatusColor(request.status)}`}>
                            {formatStatus(request.status)}
                          </span>
                          <div className="space-y-2 mt-2">
                            {request.worker_id && (
                              <>
                                <Button size="sm" variant="secondary" className="w-full" onClick={() => handleChat(request.worker_id)}>Chat</Button>
                                <Button size="sm" variant="secondary" className="w-full" onClick={() => handleRateWorker(request.worker_id, request.worker_name)}>Noter le travailleur</Button>
                              </>
                            )}
                          </div>
                        </div>
                      </div>
                    </Card>
                  ))}
                </div>
              )}
            </div>
          </>
        )}
      </div>
    </Layout>
  );
};
export default MyRequests;