import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import Layout from '../../components/layout/Layout';
import Card from '../../components/common/Card';
import Button from '../../components/common/Button';
import { Send, AlertCircle, CheckCircle, Mail, Phone, MapPin, Clock } from 'lucide-react';
import { sendSupportEmail } from '../../utils/api';
const Support = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    subject: '',
    category: 'technical',
    message: '',
    priority: 'normal'
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const categories = [
    { value: 'technical', label: 'âš™ï¸ Problème Technique' },
    { value: 'payment', label: 'ðŸ’³ Problème de Paiement' },
    { value: 'job', label: 'ðŸ’¼ Problème avec un Travail' },
    { value: 'account', label: 'ðŸ‘¤ Problème de Compte' },
    { value: 'other', label: 'â“ Autre' }
  ];
  const priorities = [
    { value: 'low', label: 'Faible' },
    { value: 'normal', label: 'Normal' },
    { value: 'high', label: 'Élevée' },
    { value: 'urgent', label: 'Urgent' }
  ];
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };
  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    if (!formData.subject.trim() || !formData.message.trim()) {
      setError('Veuillez remplir le sujet et le message.');
      return;
    }
    if (formData.message.length < 20) {
      setError('Le message doit contenir au moins 20 caractères.');
      return;
    }
    try {
      setLoading(true);
      await sendSupportEmail({
        subject: formData.subject,
        category: formData.category,
        message: formData.message,
        priority: formData.priority,
        senderName: user?.name,
        senderEmail: user?.email
      });
      setSuccess('Votre message a été envoyé avec succès! L\'administrateur vous répondra bientôt.');
      setFormData({
        subject: '',
        category: 'technical',
        message: '',
        priority: 'normal'
      });
      setTimeout(() => {
        setSuccess('');
        navigate('/client/dashboard');
      }, 3000);
    } catch (err) {
      setError(err.message || 'Erreur lors de l\'envoi du message. Veuillez réessayer.');
    } finally {
      setLoading(false);
    }
  };
  const getPriorityColor = (priority) => {
    const colors = {
      low: 'border-blue-200 bg-blue-50',
      normal: 'border-green-200 bg-green-50',
      high: 'border-orange-200 bg-orange-50',
      urgent: 'border-red-200 bg-red-50'
    };
    return colors[priority] || colors.normal;
  };
  return (
    <Layout role={user?.role} user={user}>
      <div className="space-y-8">
        {}
        <div>
          <h1 className="text-3xl font-bold bg-gradient-to-r from-gray-900 to-gray-700 bg-clip-text text-transparent">
            Centre d'Assistance
          </h1>
          <p className="text-gray-600 mt-1">Contactez l'administrateur pour résoudre vos problèmes</p>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {}
          <div className="lg:col-span-2">
            <Card>
              <h2 className="text-xl font-semibold text-gray-900 mb-6 flex items-center">
                <Mail className="w-5 h-5 mr-3 text-blue-600" />
                Envoyez un Message à l'Administrateur
              </h2>
              {error && (
                <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg flex items-start gap-3">
                  <AlertCircle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
                  <p className="text-red-700">{error}</p>
                </div>
              )}
              {success && (
                <div className="mb-6 p-4 bg-green-50 border border-green-200 rounded-lg flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                  <p className="text-green-700">{success}</p>
                </div>
              )}
              <form onSubmit={handleSubmit} className="space-y-5">
                {}
                <div>
                  <label className="text-sm font-medium text-gray-700 block mb-2">
                    Sujet <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    name="subject"
                    value={formData.subject}
                    onChange={handleInputChange}
                    placeholder="Résumé du problème..."
                    maxLength="100"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition"
                  />
                  <p className="text-xs text-gray-500 mt-1">{formData.subject.length}/100</p>
                </div>
                {}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm font-medium text-gray-700 block mb-2">
                      Catégorie <span className="text-red-500">*</span>
                    </label>
                    <select
                      name="category"
                      value={formData.category}
                      onChange={handleInputChange}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition"
                    >
                      {categories.map(cat => (
                        <option key={cat.value} value={cat.value}>{cat.label}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-gray-700 block mb-2">
                      Priorité <span className="text-red-500">*</span>
                    </label>
                    <select
                      name="priority"
                      value={formData.priority}
                      onChange={handleInputChange}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition"
                    >
                      {priorities.map(pri => (
                        <option key={pri.value} value={pri.value}>{pri.label}</option>
                      ))}
                    </select>
                  </div>
                </div>
                {}
                <div>
                  <label className="text-sm font-medium text-gray-700 block mb-2">
                    Message Détaillé <span className="text-red-500">*</span>
                  </label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleInputChange}
                    placeholder="Décrivez votre problème en détail..."
                    rows="6"
                    maxLength="1000"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition resize-none"
                  />
                  <p className="text-xs text-gray-500 mt-1">{formData.message.length}/1000</p>
                </div>
                {}
                <div className={`p-4 rounded-lg border-2 ${getPriorityColor(formData.priority)}`}>
                  <p className="text-sm font-medium text-gray-700">
                    Priorité définie: <strong className="capitalize">{
                      priorities.find(p => p.value === formData.priority)?.label
                    }</strong>
                  </p>
                  <p className="text-xs text-gray-600 mt-1">
                    {formData.priority === 'urgent' && 'ðŸ”´ Réponse attendue dans quelques heures'}
                    {formData.priority === 'high' && 'ðŸŸ  Réponse attendue dans 24 heures'}
                    {formData.priority === 'normal' && 'ðŸŸ¡ Réponse attendue dans 48 heures'}
                    {formData.priority === 'low' && 'ðŸŸ¢ Réponse attendue dans 3-5 jours'}
                  </p>
                </div>
                {}
                <div className="flex gap-3">
                  <Button
                    type="button"
                    variant="secondary"
                    onClick={() => navigate('/client/dashboard')}
                    className="flex-1"
                  >
                    Annuler
                  </Button>
                  <Button
                    type="submit"
                    loading={loading}
                    className="flex-1"
                  >
                    <Send className="w-4 h-4 mr-2" />
                    Envoyer le Message
                  </Button>
                </div>
              </form>
            </Card>
          </div>
          {}
          <div className="space-y-6">
            {}
            <Card>
              <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
                <AlertCircle className="w-5 h-5 mr-2 text-blue-600" />
                Autres Moyens de Contact
              </h3>
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <Mail className="w-5 h-5 text-blue-600 mt-1 flex-shrink-0" />
                  <div>
                    <p className="font-medium text-gray-900">Email</p>
                    <p className="text-sm text-gray-600">contact@gestion-travaux.com</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Phone className="w-5 h-5 text-green-600 mt-1 flex-shrink-0" />
                  <div>
                    <p className="font-medium text-gray-900">Téléphone</p>
                    <p className="text-sm text-gray-600">+212 (0) 652-059-326</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Clock className="w-5 h-5 text-purple-600 mt-1 flex-shrink-0" />
                  <div>
                    <p className="font-medium text-gray-900">Heures de Support</p>
                    <p className="text-sm text-gray-600">Lundi - Vendredi: 9h - 18h</p>
                    <p className="text-sm text-gray-600">Samedi: 10h - 13h</p>
                  </div>
                </div>
              </div>
            </Card>
            {}
            <Card>
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Questions Fréquentes</h3>
              <ul className="space-y-3 text-sm">
                <li className="flex items-start gap-2">
                  <span className="text-blue-600 font-bold">•</span>
                  <span className="text-gray-600">Combien de temps pour obtenir une réponse?</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-blue-600 font-bold">•</span>
                  <span className="text-gray-600">Comment vérifier le statut de ma demande?</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-blue-600 font-bold">•</span>
                  <span className="text-gray-600">Puis-je annuler une demande soumise?</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-blue-600 font-bold">•</span>
                  <span className="text-gray-600">Qui reçoit mon message?</span>
                </li>
              </ul>
            </Card>
            {}
            <Card className="bg-blue-50 border-blue-200">
              <p className="text-sm text-blue-900">
                <strong>ðŸ’¡ Conseil:</strong> Avant de contacter le support, assurez-vous que votre navigateur est à jour et que vos cookies sont activés.
              </p>
            </Card>
          </div>
        </div>
      </div>
    </Layout>
  );
};
export default Support;
