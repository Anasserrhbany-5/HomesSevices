import React, { useState, useEffect } from 'react';
import Layout from '../../components/layout/Layout';
import Card from '../../components/common/Card';
import Button from '../../components/common/Button';
import Input from '../../components/common/Input';
import { getServices, createRequest } from '../../utils/api';
import { useAuth } from '../../context/AuthContext';
const RequestService = () => {
  const { user } = useAuth();
  const [services, setServices] = useState([]);
  const [selectedService, setSelectedService] = useState(null);
  const [formData, setFormData] = useState({ service_id: '', description: '', location: '', budget: '', preferred_time: '' });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  useEffect(() => {
    const fetchServices = async () => {
      try {
        const data = await getServices();
        setServices(data);
      } catch (err) {
        console.error('Failed to fetch services:', err);
      }
    };
    fetchServices();
  }, []);
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
    if (name === 'service_id') {
      const service = services.find(s => s.id.toString() === value);
      setSelectedService(service);
    }
  };
  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      await createRequest(formData);
      alert('Request submitted successfully!');
      setFormData({ service_id: '', description: '', location: '', budget: '', preferred_time: '' });
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };
  return (
    <Layout role="client" user={user}>
      <div className="w-full max-w-2xl">
        <h1 className="text-3xl font-bold text-gray-900 mb-6">Request a Home Service</h1>
        <Card>
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Type de service</label>
              <select
                name="service_id"
                value={formData.service_id}
                onChange={handleChange}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                required
              >
                <option value="">Sélectionnez un service</option>
                {services.map(service => (
                  <option key={service.id} value={service.id}>
                    {service.name} - {service.price} DH{service.is_hourly ? '/heure' : ' (prix fixe)'}
                  </option>
                ))}
              </select>
              {selectedService && (
                <div className="mt-2 p-3 bg-blue-50 border border-blue-200 rounded-lg">
                  <p className="text-sm text-blue-800">
                    <strong>Prix: {selectedService.price} DH{selectedService.is_hourly ? '/heure' : ' (prix fixe)'}</strong>
                  </p>
                  {selectedService.description && (
                    <p className="text-sm text-blue-600 mt-1">{selectedService.description}</p>
                  )}
                </div>
              )}
            </div>
            <Input
              label="Description"
              name="description"
              value={formData.description}
              onChange={handleChange}
              placeholder="Décrivez vos besoins en service"
              required
            />
            <Input
              label="Localisation"
              name="location"
              value={formData.location}
              onChange={handleChange}
              placeholder="Adresse ou lieu du service"
            />
            <Input
              label="Budget (DH)"
              name="budget"
              type="number"
              value={formData.budget}
              onChange={handleChange}
              placeholder="Budget estimé"
            />
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Heure préférée</label>
              <input
                type="datetime-local"
                name="preferred_time"
                value={formData.preferred_time}
                onChange={handleChange}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            {error && <p className="text-red-500">{error}</p>}
            <Button type="submit" className="w-full" disabled={loading}>
              {loading ? 'Envoi...' : 'Envoyer la demande'}
            </Button>
          </form>
        </Card>
      </div>
    </Layout>
  );
};
export default RequestService;