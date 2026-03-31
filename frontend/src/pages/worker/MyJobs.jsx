import React, { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import Layout from '../../components/layout/Layout';
import Card from '../../components/common/Card';
import Button from '../../components/common/Button';
import { Briefcase, MapPin, Calendar, DollarSign, User, AlertCircle, Loader } from 'lucide-react';
import { getAssignedJobs } from '../../utils/api';

const MyJobs = () => {
  const { user } = useAuth();
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const formatStatus = (status) => {
    if (!status) return 'En attente';
    switch (status.toLowerCase()) {
      case 'pending':
        return 'En attente';
      case 'in_progress':
      case 'in progress':
        return 'En cours';
      case 'completed':
        return 'Terminée';
      case 'cancelled':
        return 'Annulée';
      default:
        return status;
    }
  };

  const formatDate = (value) => {
    if (!value) return '-';
    const d = new Date(value);
    return isNaN(d.getTime()) ? value : d.toLocaleString();
  };

  const formatPrice = (price) => {
    return price ? `${price} DH` : '-';
  };

  const getStatusColor = (status) => {
    switch (formatStatus(status)) {
      case 'Terminée':
        return 'bg-green-100 text-green-800';
      case 'En attente':
        return 'bg-yellow-100 text-yellow-800';
      case 'En cours':
        return 'bg-blue-100 text-blue-800';
      case 'Accepté':
        return 'bg-purple-100 text-purple-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  useEffect(() => {
    const loadJobs = async () => {
      try {
        setLoading(true);
        setError('');
        const data = await getAssignedJobs();
        setJobs(Array.isArray(data) ? data : data.jobs || []);
      } catch (err) {
        console.error('Failed to load assigned jobs:', err);
        setError(err.message || 'Impossible de charger les jobs');
      } finally {
        setLoading(false);
      }
    };
    loadJobs();
  }, []);

  if (loading) {
    return (
      <Layout role="worker" user={user}>
        <div className="flex justify-center py-12">
          <Loader className="w-8 h-8 text-blue-600 animate-spin" />
        </div>
      </Layout>
    );
  }

  return (
    <Layout role="worker" user={user}>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Mes Jobs</h1>
          <p className="text-gray-600 mt-2">Gérez et suivez vos travaux assignés</p>
        </div>
        {error && (
          <div className="p-4 bg-red-50 border border-red-200 rounded-lg flex items-center gap-2">
            <AlertCircle className="w-5 h-5 text-red-600" />
            <p className="text-red-700">{error}</p>
          </div>
        )}
        {jobs.length === 0 ? (
          <Card>
            <div className="flex flex-col items-center justify-center py-8">
              <Briefcase className="w-12 h-12 text-gray-400 mb-3" />
              <p className="text-gray-600">Vous n'avez pas encore de jobs assignés.</p>
            </div>
          </Card>
        ) : (
          <>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="bg-white border border-gray-200 rounded-lg p-4">
                <h3 className="text-lg font-semibold mb-3">En attente / En cours</h3>
                {jobs.filter(j => !j.status || j.status === 'pending' || j.status === 'in_progress' || j.status === 'in progress').length === 0 ? (
                  <p className="text-gray-500">Aucun job en attente ou en cours.</p>
                ) : (
                  jobs.filter(j => !j.status || j.status === 'pending' || j.status === 'in_progress' || j.status === 'in progress').map(job => (
                    <Card key={job.id} className="mb-3">
                      <div className="flex justify-between items-center">
                        <div>
                          <p className="font-semibold">{job.service_name || 'Service'}</p>
                          <p className="text-xs text-gray-500">{formatStatus(job.status)}</p>
                        </div>
                      </div>
                    </Card>
                  ))
                )}
              </div>
              <div className="bg-white border border-gray-200 rounded-lg p-4">
                <h3 className="text-lg font-semibold mb-3">Terminés</h3>
                {jobs.filter(j => j.status === 'completed').length === 0 ? (
                  <p className="text-gray-500">Aucun job terminé.</p>
                ) : (
                  jobs.filter(j => j.status === 'completed').map(job => (
                    <Card key={job.id} className="mb-3">
                      <div className="flex justify-between items-center">
                        <div>
                          <p className="font-semibold">{job.service_name || 'Service'}</p>
                          <p className="text-xs text-green-600">Terminée</p>
                        </div>
                        <span className="text-xs text-gray-500">{job.completed_at ? formatDate(job.completed_at) : '-'}</span>
                      </div>
                    </Card>
                  ))
                )}
              </div>
            </div>
            <div className="grid gap-6">
              {jobs.map((job) => (
                <Card key={job.id} className="hover:shadow-lg transition-all">
                <div className="flex flex-col md:flex-row md:justify-between md:items-start gap-4">
                  <div className="flex-1">
                    <h3 className="text-lg font-semibold text-gray-900">{job.service_name || 'Service'}</h3>
                    <div className="mt-3 space-y-2 text-sm">
                      {job.client_id && (
                        <div className="flex items-center text-gray-600">
                          <User className="w-4 h-4 mr-2" />
                          <span>Client ID: {job.client_id}</span>
                        </div>
                      )}
                      {job.created_at && (
                        <div className="flex items-center text-gray-600">
                          <Calendar className="w-4 h-4 mr-2" />
                          <span>Reçu: {formatDate(job.created_at)}</span>
                        </div>
                      )}
                      {job.location && (
                        <div className="flex items-center text-gray-600">
                          <MapPin className="w-4 h-4 mr-2" />
                          <span>{job.location}</span>
                        </div>
                      )}
                      {job.budget && (
                        <div className="flex items-center text-gray-600">
                          <DollarSign className="w-4 h-4 mr-2" />
                          <span>Budget: {formatPrice(job.budget)}</span>
                        </div>
                      )}
                      {job.preferred_time && (
                        <div className="flex items-center text-gray-600">
                          <Calendar className="w-4 h-4 mr-2" />
                          <span>Heure: {formatDate(job.preferred_time)}</span>
                        </div>
                      )}
                    </div>
                  </div>
                  <div className="md:text-right">
                    <span className={`inline-block px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(job.status)}`}>
                      {formatStatus(job.status)}
                    </span>
                    <div className="mt-4 flex gap-2">
                      <Button size="sm" variant="secondary" disabled>
                        Chat (à venir)
                      </Button>
                    </div>
                  </div>
                </div>
              </Card>
            ))}
          </div>
          </>
        )}
      </div>
    </Layout>
  );
};
export default MyJobs;
