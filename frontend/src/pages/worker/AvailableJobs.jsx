import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Layout from '../../components/layout/Layout';
import Card from '../../components/common/Card';
import Button from '../../components/common/Button';
import { getAvailableJobs, acceptJob } from '../../utils/api';
const AvailableJobs = () => {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem('user') || '{}');
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(false);
  const loadJobs = async () => {
    setLoading(true);
    try {
      const data = await getAvailableJobs();
      setJobs(data);
    } catch (err) {
      console.error('Erreur chargement jobs :', err);
      setJobs([]);
    } finally {
      setLoading(false);
    }
  };
  useEffect(() => {
    loadJobs();
  }, []);
  const handleAccept = async (jobId) => {
    try {
      await acceptJob(jobId);
      // Retirer le job de la liste immédiatement
      setJobs(prev => prev.filter(j => j.id !== jobId));
      alert('Job accepté ! Redirection vers vos jobs...');
      // Rediriger vers Mes Jobs après acceptation
      setTimeout(() => navigate('/worker/my-jobs'), 500);
    } catch (err) {
      console.error('Erreur acceptation job :', err);
      alert('Impossible d\'accepter ce job.');
    }
  };
  return (
    <Layout role="worker" user={user}>
      <div className="space-y-6">
        <h1 className="text-3xl font-bold text-gray-900">Jobs disponibles</h1>
        {loading ? (
          <p className="text-gray-600">Chargement...</p>
        ) : (
          <div className="grid gap-6">
            {jobs.length === 0 ? (
              <Card>
                <p className="text-gray-600">Aucun job disponible pour le moment.</p>
              </Card>
            ) : (
              jobs.map((job) => (
                <Card key={job.id} className="border border-gray-200 shadow-sm hover:shadow-lg transition-shadow duration-200">
                  <div className="flex flex-col md:flex-row md:justify-between md:items-start gap-4 py-4">
                    <div>
                      <div className="mb-2 flex items-center gap-2">
                        <span className="inline-flex items-center px-2.5 py-1 rounded-full bg-blue-100 text-blue-700 text-xs font-medium">Disponible</span>
                        <span className="text-sm text-gray-500">{new Date(job.created_at).toLocaleString('fr-FR')}</span>
                      </div>
                      <h3 className="text-xl font-semibold text-gray-900">{job.service_name || 'Service non spécifié'}</h3>
                      <p className="text-sm text-gray-600 mt-1">Client : {job.client_id}</p>
                      {job.location && <p className="text-sm text-gray-600">Localisation : {job.location}</p>}
                      <p className="text-sm text-gray-600 mt-2">{job.description || 'Pas de description fournie'}</p>
                      <div className="mt-3 flex flex-wrap gap-2">
                        {job.budget && <span className="text-xs font-medium px-2 py-1 rounded bg-emerald-100 text-emerald-700">Budget : {job.budget} DH</span>}
                        {job.preferred_time && <span className="text-xs font-medium px-2 py-1 rounded bg-indigo-100 text-indigo-700">{new Date(job.preferred_time).toLocaleString('fr-FR')}</span>}
                      </div>
                    </div>
                    <div className="flex items-center">
                      <Button size="sm" className="bg-blue-600 text-white hover:bg-blue-700" onClick={() => handleAccept(job.id)}>
                        Accepter
                      </Button>
                    </div>
                  </div>
                </Card>
              ))
            )}
          </div>
        )}
      </div>
    </Layout>
  );
};
export default AvailableJobs;