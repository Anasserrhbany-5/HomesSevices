import React, { useEffect, useState } from 'react';
import { useNavigate, useParams, useLocation } from 'react-router-dom';
import { Star } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import Layout from '../../components/layout/Layout';
import Card from '../../components/common/Card';
import Button from '../../components/common/Button';
import { createReview, getWorkers } from '../../utils/api';
const RateWorker = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const { workerId } = useParams();
  const location = useLocation();
  const [workerName, setWorkerName] = useState(location.state?.workerName || '');
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  useEffect(() => {
    const loadWorker = async () => {
      if (workerName) {
        setLoading(false);
        return;
      }
      try {
        const workers = await getWorkers();
        const worker = workers.find((w) => String(w.id) === String(workerId));
        if (worker) {
          setWorkerName(worker.name);
        } else {
          setError('Travailleur introuvable.');
        }
      } catch (err) {
        console.error('Failed to load worker:', err);
        setError(err.message || 'Impossible de charger le travailleur.');
      } finally {
        setLoading(false);
      }
    };
    loadWorker();
  }, [workerId, workerName]);
  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    if (!workerId) {
      setError('ID du travailleur manquant.');
      return;
    }
    try {
      await createReview({ worker_id: workerId, rating, comment });
      setSuccess('Merci ! Votre avis a été enregistré.');
      setTimeout(() => {
        navigate('/client/dashboard');
      }, 1800);
    } catch (err) {
      console.error('Failed to submit review:', err);
      setError(err.message || "Impossible d'enregistrer votre avis.");
    }
  };
  const renderStars = () => {
    const stars = [];
    for (let i = 1; i <= 5; i += 1) {
      stars.push(
        <button
          key={i}
          type="button"
          onClick={() => setRating(i)}
          className="focus:outline-none"
          aria-label={`Note ${i} étoile${i > 1 ? 's' : ''}`}
        >
          <Star
            className={`w-8 h-8 transition-colors ${i <= rating ? 'text-yellow-400' : 'text-gray-300'}`}
          />
        </button>
      );
    }
    return <div className="flex items-center gap-1">{stars}</div>;
  };
  return (
    <Layout role="client" user={user}>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Donner un avis</h1>
            <p className="text-gray-600">Merci de noter le travail effectué par votre travailleur.</p>
          </div>
          <Button variant="outline" onClick={() => navigate('/client/dashboard')}>Retour</Button>
        </div>
        <Card>
          <div className="space-y-6">
            <div>
              <h2 className="text-xl font-semibold text-gray-900">Travailleur</h2>
              <p className="text-gray-700 mt-1">{workerName || 'Chargement...'}</p>
            </div>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-700">Note</label>
                <div className="mt-2">{renderStars()}</div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">Commentaire</label>
                <textarea
                  value={comment}
                  onChange={(e) => setComment(e.target.value)}
                  className="mt-2 w-full rounded-lg border border-gray-200 p-3 focus:border-blue-500 focus:ring focus:ring-blue-200"
                  rows={4}
                  placeholder="Partagez votre expérience..."
                />
              </div>
              {error && <p className="text-red-600">{error}</p>}
              {success && <p className="text-green-600">{success}</p>}
              <div className="flex items-center gap-3">
                <Button type="submit" disabled={loading}>
                  {loading ? 'Envoi...' : 'Envoyer mon avis'}
                </Button>
                <Button variant="outline" onClick={() => navigate('/client/dashboard')}>
                  Annuler
                </Button>
              </div>
            </form>
          </div>
        </Card>
      </div>
    </Layout>
  );
};
export default RateWorker;
