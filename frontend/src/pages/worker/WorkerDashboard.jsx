import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import Layout from '../../components/layout/Layout';
import Card from '../../components/common/Card';
import Button from '../../components/common/Button';
import RevenueStats from '../../components/RevenueStats';
import { getAssignedJobs, getStats, getAvailableJobs, acceptJob, getWorkerReviews } from '../../utils/api';
import { Briefcase, DollarSign, Star, MessageSquare, MapPin, Calendar, Loader } from 'lucide-react';
const WorkerDashboard = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [stats, setStats] = useState({});
  const [availableJobs, setAvailableJobs] = useState([]);
  const [assignedJobs, setAssignedJobs] = useState([]);
  const [reviews, setReviews] = useState([]);
  const [loadingJobs, setLoadingJobs] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  useEffect(() => {
    const loadDashboardData = async () => {
      try {
        setLoadingJobs(true);
        const statsData = await getStats();
        setStats(statsData);

        const jobsData = await getAvailableJobs();
        setAvailableJobs(Array.isArray(jobsData) ? jobsData : jobsData.jobs || []);

        const assignedData = await getAssignedJobs();
        setAssignedJobs(Array.isArray(assignedData) ? assignedData : assignedData.jobs || []);

        const reviewData = await getWorkerReviews();
        setReviews(Array.isArray(reviewData) ? reviewData : reviewData.reviews || []);
      } catch (error) {
        console.error('Failed to load dashboard data:', error);
      } finally {
        setLoadingJobs(false);
      }
    };
    loadDashboardData();
  }, []);
  const statsData = [
    {
      title: 'Travaux Assignés',
      value: stats.assignedJobs ?? 0,
      icon: Briefcase,
      color: 'from-blue-500 to-blue-600',
      bgColor: 'from-blue-50 to-blue-100',
      change: '+1'
    },
    {
      title: 'Gains Estimés',
      value: stats.earnings ? `${stats.earnings.toFixed(2)} DH` : '0 DH',
      icon: DollarSign,
      color: 'from-green-500 to-green-600',
      bgColor: 'from-green-50 to-green-100',
      change: '+15%'
    },
    {
      title: 'Note Moyenne',
      value: stats.averageRating ? stats.averageRating.toFixed(1) : 'N/A',
      icon: Star,
      color: 'from-yellow-500 to-yellow-600',
      bgColor: 'from-yellow-50 to-yellow-100',
      change: '+0.2'
    },
    {
      title: 'Jobs Disponibles',
      value: availableJobs.length,
      icon: MessageSquare,
      color: 'from-purple-500 to-purple-600',
      bgColor: 'from-purple-50 to-purple-100',
      change: '+2'
    },
  ];
  const isToday = (value) => {
    if (!value) return false;
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) return false;
    const today = new Date();
    return (
      date.getFullYear() === today.getFullYear() &&
      date.getMonth() === today.getMonth() &&
      date.getDate() === today.getDate()
    );
  };
  const todaysSchedule = assignedJobs.filter((job) => {
    return isToday(job.preferred_time || job.updated_at) && job.status !== 'completed';
  });
  return (
    <Layout role="worker" user={user} onLogout={handleLogout}>
      <div className="space-y-8">
        {}
        <div className="flex flex-col lg:flex-row lg:justify-between lg:items-center gap-4">
          <div>
            <h1 className="text-3xl font-bold bg-gradient-to-r from-gray-900 to-gray-700 bg-clip-text text-transparent">
              Bonjour, {user?.name || 'Artisan'} !
            </h1>
            <p className="text-gray-600 mt-1">Gérez vos interventions et suivez vos performances</p>
          </div>
          <Button className="lg:w-auto w-full" onClick={() => navigate('/worker/my-jobs')}>
            <Briefcase className="w-4 h-4 mr-2" />
            Voir Mes Travaux
          </Button>
        </div>
        {}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {statsData.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <Card key={index} className="group hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
                <div className="flex items-center justify-between">
                  <div>
                    <div className={`w-10 h-10 rounded-lg bg-gradient-to-r ${stat.bgColor} flex items-center justify-center mb-3 group-hover:scale-110 transition-transform duration-300`}>
                      <Icon className={`w-5 h-5 bg-gradient-to-r ${stat.color} bg-clip-text text-transparent`} />
                    </div>
                    <h3 className="text-xl font-bold text-gray-900 mb-1">{stat.value}</h3>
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
        {}
        <RevenueStats />
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {}
          <Card>
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xl font-semibold text-gray-900">Planning d'Aujourd'hui</h2>
              <Button variant="outline" size="sm" onClick={() => navigate('/worker/my-jobs')}>Voir Calendrier</Button>
            </div>
            <div className="space-y-4">
              {loadingJobs ? (
                <p className="text-gray-600">Chargement...</p>
              ) : todaysSchedule.length === 0 ? (
                <p className="text-gray-600">Aucun planning pour aujourd'hui.</p>
              ) : (
                todaysSchedule.map((job) => {
                  const time = job.preferred_time ? new Date(job.preferred_time).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : '';
                  const statusColor = job.status === 'completed' ? 'bg-green-500' : job.status === 'in_progress' ? 'bg-blue-500' : 'bg-yellow-500';
                  return (
                    <div key={job.id} className="flex items-center space-x-4 p-3 bg-gradient-to-r from-white to-gray-50 rounded-lg border border-gray-200">
                      <div className="flex-shrink-0">
                        <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-blue-600 rounded-lg flex items-center justify-center">
                          <span className="text-white font-semibold text-xs">{time}</span>
                        </div>
                      </div>
                      <div className="flex-1">
                        <p className="font-medium text-gray-900">{job.service_name} (Client {job.client_id})</p>
                        <p className="text-sm text-gray-600">{job.description}</p>
                      </div>
                      <div className={`w-3 h-3 rounded-full ${statusColor}`}></div>
                    </div>
                  );
                })
              )}
            </div>
          </Card>
          {}
          <Card>
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xl font-semibold text-gray-900">Travaux Disponibles</h2>
              <Button variant="outline" size="sm" onClick={() => navigate('/worker/available-jobs')}>Voir Tout</Button>
            </div>
            <div className="space-y-4">
              {loadingJobs ? (
                <p className="text-gray-600">Chargement...</p>
              ) : availableJobs.length === 0 ? (
                <p className="text-gray-600">Aucun travail disponible pour le moment.</p>
              ) : (
                availableJobs.map((job) => {
                  const preferred = job.preferred_time ? new Date(job.preferred_time).toLocaleString() : null;
                  return (
                    <div key={job.id} className="group p-4 bg-gradient-to-r from-white to-gray-50 hover:from-gray-50 hover:to-gray-100 rounded-xl border border-gray-200 hover:border-gray-300 transition-all duration-300 hover:shadow-md">
                      <div className="flex justify-between items-start mb-3">
                        <div>
                          <h3 className="font-medium text-gray-900 group-hover:text-gray-800">{job.service_name}</h3>
                          <p className="text-sm text-gray-600">Client {job.client_id}</p>
                        </div>
                        <div className="text-right">
                          <p className="font-semibold text-green-600">{job.budget ? `${job.budget} DH` : '-'}</p>
                          <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                            job.status === 'pending' ? 'bg-blue-100 text-blue-800' : 'bg-yellow-100 text-yellow-800'
                          }`}>
                            {job.status ? job.status.charAt(0).toUpperCase() + job.status.slice(1) : 'En attente'}
                          </span>
                        </div>
                      </div>
                      <div className="flex items-center space-x-4 text-sm text-gray-600 mb-3">
                        <div className="flex items-center space-x-1">
                          <Calendar className="w-4 h-4" />
                          <span>{preferred || '—'}</span>
                        </div>
                        <div className="flex items-center space-x-1">
                          <MapPin className="w-4 h-4" />
                          <span>{job.location || '—'}</span>
                        </div>
                      </div>
                      <div className="flex space-x-2">
                        <Button size="sm" variant="outline" className="flex-1" onClick={() => navigate('/worker/available-jobs')}>
                          Détails
                        </Button>
                        <Button size="sm" className="flex-1" onClick={async () => {
                          try {
                            await acceptJob(job.id);
                            alert('Job accepté !');
                            const refreshedData = await getAvailableJobs();
                            setAvailableJobs(Array.isArray(refreshedData) ? refreshedData : refreshedData.jobs || []);
                          } catch (err) {
                            console.error('Erreur acceptation job :', err);
                            alert('Impossible d\'accepter ce job.');
                          }
                        }}>
                          Accepter
                        </Button>
                      </div>
                    </div>
                  );
                })
              )}
            </div>
          </Card>
        </div>
        <Card>
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-xl font-semibold text-gray-900">Commentaires des clients</h2>
            <Button variant="outline" size="sm" onClick={() => navigate('/worker/my-jobs')}>Voir tous</Button>
          </div>
          {loadingJobs ? (
            <p className="text-gray-600">Chargement des commentaires...</p>
          ) : reviews.length === 0 ? (
            <p className="text-gray-600">Aucun commentaire pour l'instant.</p>
          ) : (
            <div className="space-y-4">
              {reviews.slice(0, 5).map((review) => (
                <div key={review.id} className="p-4 bg-gray-50 rounded-lg border border-gray-200">
                  <div className="flex items-center justify-between mb-2">
                    <p className="font-medium text-gray-900">{review.client_name || `Client ${review.client_id}`}</p>
                    <span className="text-xs text-yellow-800 font-semibold">{review.rating}/5</span>
                  </div>
                  <p className="text-sm text-gray-700">{review.comment}</p>
                  <p className="text-xs text-gray-500 mt-2">{new Date(review.created_at).toLocaleString('fr-FR')}</p>
                </div>
              ))}
            </div>
          )}
        </Card>
      </div>
    </Layout>
  );
};
export default WorkerDashboard;