import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import Layout from '../../components/layout/Layout';
import Card from '../../components/common/Card';
import Button from '../../components/common/Button';
import { Users, Briefcase, BarChart3, Activity, UserPlus, Settings, CheckCircle, AlertTriangle, HelpCircle, DollarSign, RefreshCw } from 'lucide-react';
import { getStats } from '../../utils/api';
const AdminDashboard = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [stats, setStats] = useState({});
  const [loadingStats, setLoadingStats] = useState(false);
  const [lastUpdated, setLastUpdated] = useState(null);
  const loadStats = async () => {
    try {
      setLoadingStats(true);
      const data = await getStats();
      setStats(data);
      setLastUpdated(new Date());
    } catch (error) {
      console.error('Failed to load admin stats:', error);
    } finally {
      setLoadingStats(false);
    }
  };
  const handleLogout = () => {
    logout();
    navigate('/login');
  };
  useEffect(() => {
    loadStats();
    const interval = setInterval(() => {
      loadStats();
    }, 30000);
    return () => clearInterval(interval);
  }, []);
  const displayStats = [
    {
      title: 'Utilisateurs',
      value: stats.totalUsers ?? 0,
      icon: Users,
      color: 'from-blue-500 to-blue-600',
      bgColor: 'from-blue-50 to-blue-100',
      change: ''
    },
    {
      title: 'Services',
      value: stats.totalServices ?? 0,
      icon: BarChart3,
      color: 'from-purple-500 to-purple-600',
      bgColor: 'from-purple-50 to-purple-100',
      change: ''
    },
    {
      title: 'Demandes',
      value: stats.totalRequests ?? 0,
      icon: Briefcase,
      color: 'from-green-500 to-green-600',
      bgColor: 'from-green-50 to-green-100',
      change: ''
    },
    {
      title: 'Jobs',
      value: stats.totalJobs ?? 0,
      icon: Activity,
      color: 'from-indigo-500 to-indigo-600',
      bgColor: 'from-indigo-50 to-indigo-100',
      change: ''
    },
    {
      title: 'Revenu Plateforme',
      value: stats.platformRevenue ? `${stats.platformRevenue.toFixed(2)} DH` : '0 DH',
      icon: DollarSign,
      color: 'from-red-500 to-red-600',
      bgColor: 'from-red-50 to-red-100',
      change: ''
    }
  ];
  const recentActivities = stats.recentActivities || [
    { type: 'user', message: 'Nouvel utilisateur inscrit', time: 'juste maintenant', status: 'success' },
    { type: 'job', message: 'Travail terminé récemment', time: 'il y a 10 min', status: 'success' },
    { type: 'request', message: 'Nouvelle demande reçue', time: 'il y a 1h', status: 'warning' },
    { type: 'system', message: 'Statut du système mis à jour', time: 'il y a 2h', status: 'info' },
  ];
  const jobStatus = stats.jobsByStatus || {};
  const requestStatus = stats.requestsByStatus || {};
  const formatStatusItems = (items) =>
    Object.entries(items).map(([key, value]) => ({
      name: key.charAt(0).toUpperCase() + key.slice(1),
      status: value,
      color: value > 0 ? 'text-green-600' : 'text-gray-600',
      bgColor: value > 0 ? 'bg-green-100' : 'bg-gray-100',
    }));
  const jobStatusItems = formatStatusItems(jobStatus);
  const requestStatusItems = formatStatusItems(requestStatus);
  const quickActions = [
    { title: 'Gérer Utilisateurs', icon: UserPlus, color: 'from-blue-500 to-blue-600', action: () => navigate('/admin/users') },
    { title: 'Voir Rapports', icon: BarChart3, color: 'from-green-500 to-green-600', action: () => navigate('/admin/analytics') },
    { title: 'Assistance', icon: HelpCircle, color: 'from-red-500 to-red-600', action: () => navigate('/admin/support') },
    { title: 'Paramètres', icon: Settings, color: 'from-purple-500 to-purple-600', action: () => navigate('/settings') },
  ];
  return (
    <Layout role="admin" user={user} onLogout={handleLogout}>
      <div className="space-y-8">
        {}
        <div className="flex flex-col lg:flex-row lg:justify-between lg:items-center gap-4">
          <div>
            <h1 className="text-3xl font-bold bg-gradient-to-r from-gray-900 to-gray-700 bg-clip-text text-transparent">
              Tableau de Bord Administrateur
            </h1>
            <p className="text-gray-600 mt-1">
              Surveillez et gérez votre plateforme de services
              {lastUpdated && (
                <span className="block text-xs text-gray-500 mt-1">
                  Dernière mise à jour: {lastUpdated.toLocaleTimeString('fr-FR')}
                </span>
              )}
            </p>
          </div>
          <div className="flex gap-3">
            <Button onClick={loadStats} disabled={loadingStats} variant="outline">
              <RefreshCw className={`w-4 h-4 mr-2 ${loadingStats ? 'animate-spin' : ''}`} />
              {loadingStats ? 'Actualisation...' : 'Actualiser'}
            </Button>
            <Button onClick={() => navigate('/admin/analytics')}>
              <Activity className="w-4 h-4 mr-2" />
              Voir Analytics Détaillés
            </Button>
          </div>
        </div>
        {}
        <div className={`grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6 ${loadingStats ? 'opacity-50 pointer-events-none' : ''}`}>
          {displayStats.map((stat, index) => {
            const Icon = stat.icon || BarChart3;
            return (
              <Card key={index} className="group hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
                <div className="flex items-center justify-between">
                  <div>
                    <div className={`w-10 h-10 rounded-lg bg-gradient-to-r ${stat.bgColor} flex items-center justify-center mb-3 group-hover:scale-110 transition-transform duration-300 ${loadingStats ? 'animate-pulse' : ''}`}>
                      <Icon className={`w-5 h-5 bg-gradient-to-r ${stat.color} bg-clip-text text-transparent`} />
                    </div>
                    <h3 className={`text-xl font-bold text-gray-900 mb-1 ${loadingStats ? 'animate-pulse' : ''}`}>{stat.value}</h3>
                    <p className="text-gray-600 text-sm">{stat.title}</p>
                  </div>
                  <div className="text-right">
                    <span className="text-sm font-medium text-green-600 bg-green-50 px-2 py-1 rounded-full">
                      {stat.change}
                    </span>
                  </div>
                </div>
              </Card>
            );
          })}
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {}
          <Card className="lg:col-span-2">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xl font-semibold text-gray-900">Activité Récente</h2>
              <Button variant="outline" size="sm">Voir Tout</Button>
            </div>
            <div className="space-y-4">
              {recentActivities.map((activity, index) => (
                <div key={index} className="flex items-center space-x-4 p-3 bg-gradient-to-r from-white to-gray-50 rounded-lg border border-gray-200 hover:shadow-sm transition-all duration-200">
                  <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${
                    activity.status === 'success' ? 'bg-green-100' :
                    activity.status === 'warning' ? 'bg-yellow-100' :
                    'bg-blue-100'
                  }`}>
                    {activity.type === 'user' && <UserPlus className="w-4 h-4 text-green-600" />}
                    {activity.type === 'job' && <CheckCircle className="w-4 h-4 text-blue-600" />}
                    {activity.type === 'request' && <AlertTriangle className="w-4 h-4 text-yellow-600" />}
                    {activity.type === 'system' && <Settings className="w-4 h-4 text-purple-600" />}
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-medium text-gray-900">{activity.message}</p>
                    <p className="text-xs text-gray-600">il y a {activity.time}</p>
                  </div>
                  <div className={`w-2 h-2 rounded-full ${
                    activity.status === 'success' ? 'bg-green-500' :
                    activity.status === 'warning' ? 'bg-yellow-500' :
                    'bg-blue-500'
                  }`}></div>
                </div>
              ))}
            </div>
          </Card>
          {}
          <div className="space-y-8">
            <Card>
              <h2 className="text-xl font-semibold mb-6 text-gray-900">Statut des Jobs</h2>
              <div className="space-y-4">
                {jobStatusItems.map((item, index) => (
                  <div key={index} className="flex items-center justify-between p-3 bg-gradient-to-r from-white to-gray-50 rounded-lg border border-gray-200">
                    <span className="text-sm font-medium text-gray-700">{item.name}</span>
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${item.bgColor} ${item.color}`}>
                      {item.status}
                    </span>
                  </div>
                ))}
              </div>
            </Card>
            <Card>
              <h2 className="text-xl font-semibold mb-6 text-gray-900">Statut des Demandes</h2>
              <div className="space-y-4">
                {requestStatusItems.map((item, index) => (
                  <div key={index} className="flex items-center justify-between p-3 bg-gradient-to-r from-white to-gray-50 rounded-lg border border-gray-200">
                    <span className="text-sm font-medium text-gray-700">{item.name}</span>
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${item.bgColor} ${item.color}`}>
                      {item.status}
                    </span>
                  </div>
                ))}
              </div>
            </Card>
          </div>
        </div>
        {}
        <Card>
          <h2 className="text-xl font-semibold mb-6 text-gray-900">Actions Rapides</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {quickActions.map((action, index) => {
              const Icon = action.icon;
              return (
                <button
                  key={index}
                  onClick={action.action}
                  className="group p-4 bg-gradient-to-r from-white to-gray-50 hover:from-gray-50 hover:to-gray-100 rounded-xl border border-gray-200 hover:border-gray-300 transition-all duration-300 hover:shadow-lg hover:-translate-y-1"
                >
                  <div className={`w-10 h-10 rounded-lg bg-gradient-to-r ${action.color} flex items-center justify-center mb-3 group-hover:scale-110 transition-transform duration-300`}>
                    <Icon className="w-5 h-5 text-white" />
                  </div>
                  <h3 className="font-medium text-gray-900 group-hover:text-gray-800">{action.title}</h3>
                </button>
              );
            })}
          </div>
        </Card>
      </div>
    </Layout>
  );
};
export default AdminDashboard;