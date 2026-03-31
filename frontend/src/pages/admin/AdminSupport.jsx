import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import Layout from '../../components/layout/Layout';
import Card from '../../components/common/Card';
import Button from '../../components/common/Button';
import { Mail, Download, Trash2, AlertCircle, CheckCircle, Clock, MessageSquare, ArrowLeft, Search, Filter } from 'lucide-react';
const AdminSupport = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [filterPriority, setFilterPriority] = useState('all');
  const [filterCategory, setFilterCategory] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedRequest, setSelectedRequest] = useState(null);
  const categories = [
    { value: 'technical', label: '⚙️ Technique' },
    { value: 'payment', label: '💳 Paiement' },
    { value: 'job', label: '🛠️ Travail' },
    { value: 'account', label: '👤 Compte' },
    { value: 'other', label: '➕ Autre' }
  ];
  const priorities = [
    { value: 'low', label: 'Faible' },
    { value: 'normal', label: 'Normal' },
    { value: 'high', label: 'Élevée' },
    { value: 'urgent', label: 'Urgent' }
  ];
  useEffect(() => {
    loadSupportRequests();
  }, []);
  const loadSupportRequests = async () => {
    try {
      setLoading(true);
      setError('');
      const token = localStorage.getItem('token');
      const response = await fetch(
        '/api/admin/support',
        {
          method: 'GET',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}`
          }
        }
      );
      if (!response.ok) {
        throw new Error('Erreur lors du chargement des demandes');
      }
      const data = await response.json();
      setRequests(data.requests || []);
    } catch (err) {
      setError(err.message || 'Erreur lors du chargement');
      setRequests([]);
    } finally {
      setLoading(false);
    }
  };
  const handleExport = async () => {
    try {
      const token = localStorage.getItem('token');
      const response = await fetch(
        '/api/admin/support/export',
        {
          method: 'GET',
          headers: {
            'Authorization': `Bearer ${token}`
          }
        }
      );
      if (response.ok) {
        const blob = await response.blob();
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `support-requests-${new Date().toISOString().split('T')[0]}.csv`;
        document.body.appendChild(a);
        a.click();
        a.remove();
        window.URL.revokeObjectURL(url);
      }
    } catch (error) {
      console.error('Erreur lors de l\'export:', error);
      alert('Erreur lors de l\'export');
    }
  };
  const handleClear = async () => {
    if (!window.confirm('Êtes-vous sûr de vouloir supprimer TOUTES les demandes d\'assistance?')) {
      return;
    }
    try {
      const token = localStorage.getItem('token');
      const response = await fetch(
        '/api/admin/support-clear',
        {
          method: 'DELETE',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}`
          }
        }
      );
      if (response.ok) {
        setRequests([]);
        alert('Demandes supprimées');
      }
    } catch (error) {
      console.error('Erreur lors de la suppression:', error);
      alert('Erreur lors de la suppression');
    }
  };
  const filteredRequests = requests.filter(req => {
    let matches = true;
    if (filterPriority !== 'all' && req.priority !== filterPriority) {
      matches = false;
    }
    if (filterCategory !== 'all' && req.category !== filterCategory) {
      matches = false;
    }
    if (searchTerm) {
      const searchLower = searchTerm.toLowerCase();
      matches = matches && (
        req.name?.toLowerCase().includes(searchLower) ||
        req.email?.toLowerCase().includes(searchLower) ||
        req.subject?.toLowerCase().includes(searchLower)
      );
    }
    return matches;
  });
  const getPriorityColor = (priority) => {
    const colors = {
      low: { bg: 'bg-blue-100', text: 'text-blue-800', label: 'Faible' },
      normal: { bg: 'bg-green-100', text: 'text-green-800', label: 'Normal' },
      high: { bg: 'bg-orange-100', text: 'text-orange-800', label: 'Élevée' },
      urgent: { bg: 'bg-red-100', text: 'text-red-800', label: 'Urgent' }
    };
    return colors[priority] || colors.normal;
  };
  const getCategoryLabel = (category) => {
    const labels = {
      technical: '⚙️ Technique',
      payment: '💳 Paiement',
      job: '🛠️ Travail',
      account: '👤 Compte',
      other: '➕ Autre'
    };
    return labels[category] || category;
  };
  const formatDate = (dateString) => {
    if (!dateString) return '-';
    const date = new Date(dateString);
    return date.toLocaleString('fr-FR');
  };
  return (
    <Layout role="admin" user={user}>
      <div className="space-y-8">
        {}
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
          <div className="flex items-center space-x-3">
            <Button
              variant="outline"
              size="sm"
              onClick={() => navigate('/admin/dashboard')}
            >
              <ArrowLeft className="w-4 h-4" />
            </Button>
            <div>
              <h1 className="text-3xl font-bold bg-gradient-to-r from-gray-900 to-gray-700 bg-clip-text text-transparent">
                Demandes d'Assistance
              </h1>
              <p className="text-gray-600 mt-1">Gérez les messages de support des clients</p>
            </div>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" size="sm" onClick={handleExport}>
              <Download className="w-4 h-4 mr-2" />
              Exporter CSV
            </Button>
            {requests.length > 0 && (
              <Button variant="danger" size="sm" onClick={handleClear}>
                <Trash2 className="w-4 h-4 mr-2" />
                Effacer tout
              </Button>
            )}
          </div>
        </div>
        {}
        {error && (
          <div className="p-4 bg-red-50 border border-red-200 rounded-lg flex items-start gap-3">
            <AlertCircle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
            <p className="text-red-700">{error}</p>
          </div>
        )}
        {}
        {!loading && requests.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <Card>
              <p className="text-sm text-gray-600">Total</p>
              <p className="text-2xl font-bold text-gray-900">{requests.length}</p>
            </Card>
            <Card>
              <p className="text-sm text-gray-600">Urgent</p>
              <p className="text-2xl font-bold text-red-600">{requests.filter(r => r.priority === 'urgent').length}</p>
            </Card>
            <Card>
              <p className="text-sm text-gray-600">Élevée</p>
              <p className="text-2xl font-bold text-orange-600">{requests.filter(r => r.priority === 'high').length}</p>
            </Card>
            <Card>
              <p className="text-sm text-gray-600">Technique</p>
              <p className="text-2xl font-bold text-blue-600">{requests.filter(r => r.category === 'technical').length}</p>
            </Card>
          </div>
        )}
        {}
        {!loading && requests.length > 0 && (
          <Card>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label className="text-sm font-medium text-gray-700 block mb-2 flex items-center">
                  <Search className="w-4 h-4 mr-2" />
                  Recherche
                </label>
                <input
                  type="text"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  placeholder="Nom, email, sujet..."
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
                />
              </div>
              <div>
                <label className="text-sm font-medium text-gray-700 block mb-2 flex items-center">
                  <Filter className="w-4 h-4 mr-2" />
                  Priorité
                </label>
                <select
                  value={filterPriority}
                  onChange={(e) => setFilterPriority(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
                >
                  <option value="all">Toutes les priorités</option>
                  {priorities.map((p) => (
                    <option key={p.value} value={p.value}>{p.label}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="text-sm font-medium text-gray-700 block mb-2 flex items-center">
                  <Filter className="w-4 h-4 mr-2" />
                  Catégorie
                </label>
                <select
                  value={filterCategory}
                  onChange={(e) => setFilterCategory(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
                >
                  <option value="all">Toutes les catégories</option>
                  {categories.map((c) => (
                    <option key={c.value} value={c.value}>{c.label}</option>
                  ))}
                </select>
              </div>
            </div>
          </Card>
        )}
        {}
        {loading ? (
          <Card className="text-center py-12">
            <p className="text-gray-600">Chargement des demandes...</p>
          </Card>
        ) : requests.length === 0 ? (
          <Card className="text-center py-12">
            <MessageSquare className="w-12 h-12 text-gray-400 mx-auto mb-4" />
            <p className="text-gray-600 text-lg">Aucune demande d'assistance</p>
            <p className="text-gray-500 mt-2">Les demandes des clients apparaîtront ici</p>
          </Card>
        ) : filteredRequests.length === 0 ? (
          <Card className="text-center py-12">
            <p className="text-gray-600">Aucune demande correspondant aux filtres</p>
          </Card>
        ) : (
          <div className="space-y-4">
            {filteredRequests.map((request, index) => {
              const priorityInfo = getPriorityColor(request.priority);
              return (
                <Card
                  key={index}
                  className="cursor-pointer hover:shadow-lg transition-shadow"
                  onClick={() => setSelectedRequest(selectedRequest === index ? null : index)}
                >
                  <div className="space-y-3">
                    {}
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-2">
                          <Mail className="w-4 h-4 text-blue-600" />
                          <h3 className="font-semibold text-gray-900">{request.subject}</h3>
                        </div>
                        <p className="text-sm text-gray-600">{request.name} ({request.email})</p>
                        <p className="text-xs text-gray-500 mt-1">{formatDate(request.timestamp)}</p>
                      </div>
                      <div className="flex flex-col gap-2 flex-shrink-0">
                        <span className={`px-3 py-1 rounded-full text-xs font-medium ${priorityInfo.bg} ${priorityInfo.text} whitespace-nowrap`}>
                          {priorityInfo.label}
                        </span>
                        <span className="px-3 py-1 rounded-full text-xs font-medium bg-gray-100 text-gray-800 whitespace-nowrap">
                          {getCategoryLabel(request.category)}
                        </span>
                      </div>
                    </div>
                    {}
                    <p className="text-sm text-gray-700 line-clamp-2">{request.message}</p>
                    {}
                    {request.emailSent !== undefined && (
                      <div className="flex items-center gap-2 text-xs">
                        {request.emailSent ? (
                          <>
                            <CheckCircle className="w-4 h-4 text-green-600" />
                            <span className="text-green-700">Email envoyé à l'admin</span>
                          </>
                        ) : (
                          <>
                            <Clock className="w-4 h-4 text-gray-600" />
                            <span className="text-gray-700">Enregistré localement</span>
                          </>
                        )}
                      </div>
                    )}
                    {}
                    {selectedRequest === index && (
                      <div className="mt-4 pt-4 border-t border-gray-200 space-y-3">
                        <div>
                          <p className="text-xs font-medium text-gray-600 mb-1">Message Complet:</p>
                          <div className="bg-gray-50 p-3 rounded text-sm text-gray-700 max-h-48 overflow-y-auto whitespace-pre-wrap">
                            {request.message}
                          </div>
                        </div>
                        <div className="grid grid-cols-2 gap-3 text-sm">
                          <div>
                            <p className="text-xs font-medium text-gray-600">User ID:</p>
                            <p className="text-gray-900">{request.userId}</p>
                          </div>
                          <div>
                            <p className="text-xs font-medium text-gray-600">Catégorie:</p>
                            <p className="text-gray-900">{getCategoryLabel(request.category)}</p>
                          </div>
                        </div>
                        <div className="text-xs text-gray-500">
                          ðŸ’¡ <strong>Action suggérée:</strong> Répondez à {request.email}
                        </div>
                      </div>
                    )}
                  </div>
                </Card>
              );
            })}
          </div>
        )}
      </div>
    </Layout>
  );
};
export default AdminSupport;
