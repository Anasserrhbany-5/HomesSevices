import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import Layout from '../components/layout/Layout';
import Card from '../components/common/Card';
import Button from '../components/common/Button';
import { User, Mail, MapPin, Phone, Calendar, Edit, Settings } from 'lucide-react';
import { updateProfile } from '../utils/api';
const UserProfile = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [profileData, setProfileData] = useState({
    name: user?.name || '',
    email: user?.email || '',
    role: user?.role || '',
    location: '',
    phone: '',
    bio: '',
    joined_date: new Date().toLocaleDateString('fr-FR')
  });
  const [isEditing, setIsEditing] = useState(false);
  const [editData, setEditData] = useState(profileData);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  useEffect(() => {
    if (user) {
      setProfileData({
        name: user.name || '',
        email: user.email || '',
        role: user.role || '',
        location: user.location || '',
        phone: user.phone || '',
        bio: user.bio || '',
        joined_date: user.created_at ? new Date(user.created_at).toLocaleDateString('fr-FR') : new Date().toLocaleDateString('fr-FR')
      });
      setEditData({
        name: user.name || '',
        email: user.email || '',
        role: user.role || '',
        location: user.location || '',
        phone: user.phone || '',
        bio: user.bio || '',
        joined_date: user.created_at ? new Date(user.created_at).toLocaleDateString('fr-FR') : new Date().toLocaleDateString('fr-FR')
      });
    }
  }, [user]);
  const handleEditChange = (field, value) => {
    setEditData(prev => ({
      ...prev,
      [field]: value
    }));
  };
  const handleSaveChanges = async () => {
    setLoading(true);
    setError('');
    setSuccess('');
    if (!editData.name.trim() || !editData.email.trim()) {
      setError('Le nom et email sont requis.');
      setLoading(false);
      return;
    }
    try {
      await updateProfile({
        name: editData.name,
        email: editData.email
      });
      setProfileData(editData);
      setIsEditing(false);
      setSuccess('Profil mis à jour avec succès !');
      setTimeout(() => setSuccess(''), 3000);
    } catch (err) {
      setError(err.message || 'Une erreur est survenue');
    } finally {
      setLoading(false);
    }
  };
  const getRoleInfo = (role) => {
    const roles = {
      client: { color: 'bg-green-100', text: 'text-green-800', label: 'Client' },
      worker: { color: 'bg-blue-100', text: 'text-blue-800', label: 'Prestataire' },
      admin: { color: 'bg-purple-100', text: 'text-purple-800', label: 'Administrateur' }
    };
    return roles[role] || roles.client;
  };
  const roleInfo = getRoleInfo(profileData.role);
  return (
    <Layout role={user?.role} user={user}>
      <div className="space-y-8">
        {}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold bg-gradient-to-r from-gray-900 to-gray-700 bg-clip-text text-transparent">
              Mon Profil
            </h1>
            <p className="text-gray-600 mt-1">Gérez vos informations personnelles</p>
          </div>
          <Button onClick={() => navigate('/settings')}>
            <Settings className="w-4 h-4 mr-2" />
            Paramètres
          </Button>
        </div>
        {}
        {success && (
          <div className="p-4 bg-green-50 border border-green-200 rounded-lg text-green-700">
            {success}
          </div>
        )}
        {}
        {error && (
          <div className="p-4 bg-red-50 border border-red-200 rounded-lg text-red-700">
            {error}
          </div>
        )}
        {}
        <Card>
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
            <div className="flex items-center space-x-6">
              <div className="w-24 h-24 rounded-full bg-gradient-to-r from-blue-500 to-purple-600 flex items-center justify-center text-white shadow-lg">
                <User className="w-12 h-12" />
              </div>
              <div>
                <h2 className="text-2xl font-bold text-gray-900">{profileData.name}</h2>
                <div className="mt-2">
                  <span className={`inline-block px-3 py-1 rounded-full text-xs font-semibold ${roleInfo.color} ${roleInfo.text}`}>
                    {roleInfo.label}
                  </span>
                </div>
                <p className="text-gray-600 mt-2">ID utilisateur: {user?.id}</p>
              </div>
            </div>
            {!isEditing && (
              <Button onClick={() => setIsEditing(true)}>
                <Edit className="w-4 h-4 mr-2" />
                Modifier le Profil
              </Button>
            )}
          </div>
        </Card>
        {}
        {!isEditing ? (
          <Card>
            <h2 className="text-xl font-semibold text-gray-900 mb-6">Informations Personnelles</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <div className="flex items-center space-x-2 mb-2">
                  <User className="w-4 h-4 text-gray-500" />
                  <label className="text-sm font-medium text-gray-700">Nom Complet</label>
                </div>
                <p className="text-gray-900 bg-gray-50 rounded-lg p-3">{profileData.name}</p>
              </div>
              <div>
                <div className="flex items-center space-x-2 mb-2">
                  <Mail className="w-4 h-4 text-gray-500" />
                  <label className="text-sm font-medium text-gray-700">Email</label>
                </div>
                <p className="text-gray-900 bg-gray-50 rounded-lg p-3">{profileData.email}</p>
              </div>
              <div>
                <div className="flex items-center space-x-2 mb-2">
                  <Phone className="w-4 h-4 text-gray-500" />
                  <label className="text-sm font-medium text-gray-700">Téléphone</label>
                </div>
                <p className="text-gray-900 bg-gray-50 rounded-lg p-3">{profileData.phone || 'Non fourni'}</p>
              </div>
              <div>
                <div className="flex items-center space-x-2 mb-2">
                  <MapPin className="w-4 h-4 text-gray-500" />
                  <label className="text-sm font-medium text-gray-700">Localisation</label>
                </div>
                <p className="text-gray-900 bg-gray-50 rounded-lg p-3">{profileData.location || 'Non fourni'}</p>
              </div>
              <div className="md:col-span-2">
                <label className="text-sm font-medium text-gray-700 block mb-2">Biographie</label>
                <p className="text-gray-900 bg-gray-50 rounded-lg p-3">{profileData.bio || 'Pas de biographie'}</p>
              </div>
              <div>
                <div className="flex items-center space-x-2 mb-2">
                  <Calendar className="w-4 h-4 text-gray-500" />
                  <label className="text-sm font-medium text-gray-700">Inscrit depuis</label>
                </div>
                <p className="text-gray-900 bg-gray-50 rounded-lg p-3">{profileData.joined_date}</p>
              </div>
            </div>
          </Card>
        ) : (
          <Card>
            <h2 className="text-xl font-semibold text-gray-900 mb-6">Modifier le Profil</h2>
            <div className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-medium text-gray-700 block mb-2">Nom Complet</label>
                  <input
                    type="text"
                    value={editData.name}
                    onChange={(e) => handleEditChange('name', e.target.value)}
                    className="w-full rounded-lg border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 p-2 border"
                  />
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-700 block mb-2">Email</label>
                  <input
                    type="email"
                    value={editData.email}
                    onChange={(e) => handleEditChange('email', e.target.value)}
                    className="w-full rounded-lg border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 p-2 border"
                  />
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-700 block mb-2">Téléphone</label>
                  <input
                    type="tel"
                    value={editData.phone}
                    onChange={(e) => handleEditChange('phone', e.target.value)}
                    placeholder="+33 6 __ __ __ __"
                    className="w-full rounded-lg border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 p-2 border"
                  />
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-700 block mb-2">Localisation</label>
                  <input
                    type="text"
                    value={editData.location}
                    onChange={(e) => handleEditChange('location', e.target.value)}
                    placeholder="Ville, Région"
                    className="w-full rounded-lg border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 p-2 border"
                  />
                </div>
              </div>
              <div>
                <label className="text-sm font-medium text-gray-700 block mb-2">Biographie</label>
                <textarea
                  value={editData.bio}
                  onChange={(e) => handleEditChange('bio', e.target.value)}
                  placeholder="Parlez un peu de vous..."
                  rows={4}
                  className="w-full rounded-lg border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 p-2 border"
                />
              </div>
              <div className="flex justify-end gap-3 pt-4">
                <Button variant="secondary" onClick={() => setIsEditing(false)}>
                  Annuler
                </Button>
                <Button loading={loading} onClick={handleSaveChanges}>
                  Enregistrer les modifications
                </Button>
              </div>
            </div>
          </Card>
        )}
        {}
        {profileData.role === 'worker' && (
          <Card>
            <h2 className="text-xl font-semibold text-gray-900 mb-6">Statistiques de Travail</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="p-4 bg-blue-50 rounded-lg">
                <p className="text-sm text-gray-600">Jobs Complétés</p>
                <p className="text-2xl font-bold text-blue-600 mt-2">--</p>
              </div>
              <div className="p-4 bg-green-50 rounded-lg">
                <p className="text-sm text-gray-600">Revenus Générés</p>
                <p className="text-2xl font-bold text-green-600 mt-2">--DH</p>
              </div>
              <div className="p-4 bg-purple-50 rounded-lg">
                <p className="text-sm text-gray-600">Note Moyenne</p>
                <p className="text-2xl font-bold text-purple-600 mt-2">--/5</p>
              </div>
            </div>
          </Card>
        )}
      </div>
    </Layout>
  );
};
export default UserProfile;
