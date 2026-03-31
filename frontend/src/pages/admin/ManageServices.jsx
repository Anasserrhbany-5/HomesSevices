import React, { useEffect, useState } from 'react';
import Layout from '../../components/layout/Layout';
import Card from '../../components/common/Card';
import Button from '../../components/common/Button';
import { getServices, deleteService, createService, updateService } from '../../utils/api';
const ManageServices = () => {
  const user = JSON.parse(localStorage.getItem('user') || '{}');
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [showForm, setShowForm] = useState(false);
  const [formLoading, setFormLoading] = useState(false);
  const [formError, setFormError] = useState('');
  const [editingService, setEditingService] = useState(null);
  const [formService, setFormService] = useState({ name: '', description: '', price: '' });
  const loadServices = async () => {
    try {
      setLoading(true);
      const data = await getServices();
      setServices(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };
  const openCreateForm = () => {
    setEditingService(null);
    setFormService({ name: '', description: '', price: '' });
    setFormError('');
    setShowForm(true);
  };
  const openEditForm = (service) => {
    setEditingService(service);
    setFormService({ name: service.name, description: service.description, price: service.price });
    setFormError('');
    setShowForm(true);
  };
  const handleSubmit = async () => {
    setFormError('');
    if (!formService.name.trim() || !formService.description.trim() || !formService.price) {
      setFormError('Veuillez remplir tous les champs.');
      return;
    }
    try {
      setFormLoading(true);
      if (editingService) {
        await updateService(editingService.id, formService);
      } else {
        await createService(formService);
      }
      setShowForm(false);
      await loadServices();
    } catch (err) {
      setFormError(err.message);
    } finally {
      setFormLoading(false);
    }
  };
  const handleDelete = async (id) => {
    if (!window.confirm('Supprimer ce service ?')) return;
    try {
      setLoading(true);
      await deleteService(id);
      await loadServices();
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };
  useEffect(() => {
    loadServices();
  }, []);
  return (
    <Layout role="admin" user={user}>
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <h1 className="text-3xl font-bold text-gray-900">Manage Services</h1>
          <Button onClick={openCreateForm}>Add New Service</Button>
        </div>
        {showForm && (
          <Card>
            <div className="space-y-4">
              <div className="flex flex-col sm:flex-row sm:gap-4">
                <div className="flex-1">
                  <label className="block text-sm font-medium text-gray-700">Nom du service</label>
                  <input
                    className="mt-1 block w-full rounded-lg border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
                    value={formService.name}
                    onChange={(e) => setFormService((prev) => ({ ...prev, name: e.target.value }))}
                    placeholder="Ex. Plomberie"
                  />
                </div>
                <div className="flex-1">
                  <label className="block text-sm font-medium text-gray-700">Prix</label>
                  <input
                    type="number"
                    min="0"
                    step="0.01"
                    className="mt-1 block w-full rounded-lg border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
                    value={formService.price}
                    onChange={(e) => setFormService((prev) => ({ ...prev, price: e.target.value }))}
                    placeholder="Ex. 50.00"
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">Description</label>
                <textarea
                  className="mt-1 block w-full rounded-lg border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
                  rows={3}
                  value={formService.description}
                  onChange={(e) => setFormService((prev) => ({ ...prev, description: e.target.value }))}
                  placeholder="Brève description du service"
                />
              </div>
              {formError && (
                <div className="text-sm text-red-600">{formError}</div>
              )}
              <div className="flex justify-end gap-3">
                <Button variant="secondary" onClick={() => { setShowForm(false); setFormError(''); }}>
                  Annuler
                </Button>
                <Button loading={formLoading} onClick={handleSubmit}>
                  {editingService ? 'Mettre à jour' : 'Créer'}
                </Button>
              </div>
            </div>
          </Card>
        )}
        <Card>
          <div className="overflow-x-auto">
            <table className="w-full table-auto">
              <thead>
                <tr className="border-b">
                  <th className="text-left py-3 px-4">Name</th>
                  <th className="text-left py-3 px-4">Description</th>
                  <th className="text-left py-3 px-4">Price</th>
                  <th className="text-left py-3 px-4">Status</th>
                  <th className="text-left py-3 px-4">Actions</th>
                </tr>
              </thead>
              <tbody>
                {loading ? (
                  <tr>
                    <td colSpan={5} className="py-6 text-center text-gray-600">
                      Chargement des services...
                    </td>
                  </tr>
                ) : error ? (
                  <tr>
                    <td colSpan={5} className="py-6 text-center text-red-600">
                      {error}
                    </td>
                  </tr>
                ) : services.length === 0 ? (
                  <tr>
                    <td colSpan={5} className="py-6 text-center text-gray-600">
                      Aucun service trouvé.
                    </td>
                  </tr>
                ) : (
                  services.map((s) => (
                    <tr key={s.id} className="border-b">
                      <td className="py-3 px-4">{s.name}</td>
                      <td className="py-3 px-4">{s.description}</td>
                      <td className="py-3 px-4">{s.price}</td>
                      <td className="py-3 px-4">
                        <span className="px-2 py-1 rounded-full text-xs font-medium bg-green-100 text-green-800">
                          Actif
                        </span>
                      </td>
                      <td className="py-3 px-4 space-x-2">
                        <Button size="sm" variant="secondary" onClick={() => openEditForm(s)}>
                          Edit
                        </Button>
                        <Button size="sm" variant="danger" onClick={() => handleDelete(s.id)}>
                          Delete
                        </Button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </Card>
      </div>
    </Layout>
  );
};
export default ManageServices;