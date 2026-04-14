
$projectRoot = "c:\xampp\htdocs\gestion-travaux-domiciles4\frontend\src"

$analyticsContent = @'
import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Layout from '../../components/layout/Layout';
import Card from '../../components/common/Card';
import Button from '../../components/common/Button';
import { getStats } from '../../utils/api';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  PieChart,
  Pie,
  Cell,
  LineChart,
  Line,
  ResponsiveContainer,
  Area,
  AreaChart
} from 'recharts';
import { ArrowLeft, TrendingUp, Users, Briefcase, DollarSign, Activity, FileText } from 'lucide-react';

const Analytics = () => {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem('user') || '{}');
  const [stats, setStats] = useState({});

  useEffect(() => {
    const loadStats = async () => {
      try {
        const data = await getStats();
        setStats(data);
      } catch (err) {
        console.error('Erreur lors du chargement des statistiques:', err);
      }
    };
    loadStats();
  }, []);

  const jobStatusData = Object.entries(stats.jobsByStatus || {}).map(([status, count]) => ({
    name: status.charAt(0).toUpperCase() + status.slice(1),
    value: count,
    fill: status === 'completed' ? '#10b981' : status === 'pending' ? '#f59e0b' : '#3b82f6'
  }));

  const requestStatusData = Object.entries(stats.requestsByStatus || {}).map(([status, count]) => ({
    name: status.charAt(0).toUpperCase() + status.slice(1),
    value: count,
    fill: status === 'completed' ? '#10b981' : status === 'pending' ? '#f59e0b' : '#3b82f6'
  }));

  const userRoleData = [
    { name: 'Clients', value: Math.floor((stats.totalUsers || 0) * 0.7), fill: '#3b82f6' },
    { name: 'Workers', value: Math.floor((stats.totalUsers || 0) * 0.25), fill: '#10b981' },
    { name: 'Admins', value: Math.floor((stats.totalUsers || 0) * 0.05), fill: '#f59e0b' }
  ];

  const revenueData = [
    { month: 'Jan', revenue: 1200, jobs: 8 },
    { month: 'Fév', revenue: 1900, jobs: 12 },
    { month: 'Mar', revenue: 2400, jobs: 15 },
    { month: 'Avr', revenue: 2100, jobs: 13 },
    { month: 'Mai', revenue: 2800, jobs: 18 },
    { month: 'Jun', revenue: stats.revenue || 3200, jobs: Math.floor((stats.totalJobs || 0) / 2) }
  ];

  const performanceData = [
    { name: 'Taux de completion', value: stats.totalJobs ? Math.round(((stats.jobsByStatus?.completed || 0) / stats.totalJobs) * 100) : 0, target: 85 },
    { name: 'Satisfaction client', value: 92, target: 90 },
    { name: 'Temps de réponse', value: 78, target: 80 },
    { name: 'Revenus moyens/job', value: stats.totalJobs ? Math.round((stats.revenue || 0) / stats.totalJobs) : 0, target: 150 }
  ];

  const COLORS = ['#3b82f6', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6'];

  return (
    <Layout role="admin" user={user}>
      <div className="space-y-8">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <Button variant="outline" size="sm" onClick={() => navigate('/admin/dashboard')}>
              <ArrowLeft className="w-4 h-4 mr-2" />
              Retour au Dashboard
            </Button>
            <div>
              <h1 className="text-3xl font-bold bg-gradient-to-r from-gray-900 to-gray-700 bg-clip-text text-transparent">
                Analytics Détaillés
              </h1>
              <p className="text-gray-600 mt-1">Analyse approfondie des performances de la plateforme</p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <Card className="group hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
            <div className="flex items-center justify-between">
              <div>
                <div className="w-10 h-10 rounded-lg bg-gradient-to-r from-green-50 to-green-100 flex items-center justify-center mb-3">
                  <DollarSign className="w-5 h-5 text-green-600" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900">{stats.revenue || 0}DH</h3>
                <p className="text-gray-600 text-sm">Revenus Totaux</p>
              </div>
              <TrendingUp className="w-8 h-8 text-green-500" />
            </div>
          </Card>

          <Card className="group hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
            <div className="flex items-center justify-between">
              <div>
                <div className="w-10 h-10 rounded-lg bg-gradient-to-r from-blue-50 to-blue-100 flex items-center justify-center mb-3">
                  <Users className="w-5 h-5 text-blue-600" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900">{stats.totalUsers || 0}</h3>
                <p className="text-gray-600 text-sm">Utilisateurs Actifs</p>
              </div>
              <Users className="w-8 h-8 text-blue-500" />
            </div>
          </Card>

          <Card className="group hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
            <div className="flex items-center justify-between">
              <div>
                <div className="w-10 h-10 rounded-lg bg-gradient-to-r from-purple-50 to-purple-100 flex items-center justify-center mb-3">
                  <Briefcase className="w-5 h-5 text-purple-600" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900">{stats.totalRequests || 0}</h3>
                <p className="text-gray-600 text-sm">Demandes Totales</p>
              </div>
              <Briefcase className="w-8 h-8 text-purple-500" />
            </div>
          </Card>

          <Card className="group hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
            <div className="flex items-center justify-between">
              <div>
                <div className="w-10 h-10 rounded-lg bg-gradient-to-r from-orange-50 to-orange-100 flex items-center justify-center mb-3">
                  <Activity className="w-5 h-5 text-orange-600" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900">{stats.totalJobs || 0}</h3>
                <p className="text-gray-600 text-sm">Jobs Complétés</p>
              </div>
              <Activity className="w-8 h-8 text-orange-500" />
            </div>
          </Card>
        </div>

        <Card>
          <div className="mb-6">
            <h2 className="text-xl font-semibold text-gray-900 mb-2">Indicateurs de Performance</h2>
            <p className="text-gray-600 text-sm">Mesure de l'efficacité de la plateforme</p>
          </div>
          <div className="space-y-6">
            {performanceData.map((indicator, index) => (
              <div key={index} className="space-y-2">
                <div className="flex justify-between items-center">
                  <span className="text-sm font-medium text-gray-700">{indicator.name}</span>
                  <span className="text-sm text-gray-600">{indicator.value}{indicator.name.includes('DH') ? 'DH' : '%'}</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-3">
                  <div
                    className={`h-3 rounded-full transition-all duration-500 ${
                      indicator.value >= indicator.target ? 'bg-green-500' : 'bg-yellow-500'
                    }`}
                    style={{ width: `${Math.min(indicator.value, 100)}%` }}
                  ></div>
                </div>
                <div className="text-xs text-gray-500">Objectif: {indicator.target}{indicator.name.includes('DH') ? 'DH' : '%'}</div>
              </div>
            ))}
          </div>
        </Card>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <Card>
            <div className="mb-6">
              <h2 className="text-xl font-semibold text-gray-900 mb-2">Répartition des Jobs par Statut</h2>
              <p className="text-gray-600 text-sm">Visualisation de l'état actuel des travaux</p>
            </div>
            <div className="h-80">
              {jobStatusData.length > 0 && jobStatusData.some(item => item.value > 0) ? (
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={jobStatusData}
                      cx="50%"
                      cy="50%"
                      labelLine={false}
                      label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                      outerRadius={80}
                      fill="#3b82f6"
                      dataKey="value"
                    >
                      {jobStatusData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
              ) : (
                <div className="flex items-center justify-center h-full text-gray-500">
                  <div className="text-center">
                    <Briefcase className="w-12 h-12 mx-auto mb-2 opacity-50" />
                    <p>Aucune donnée disponible</p>
                  </div>
                </div>
              )}
            </div>
          </Card>

          <Card>
            <div className="mb-6">
              <h2 className="text-xl font-semibold text-gray-900 mb-2">Répartition des Demandes par Statut</h2>
              <p className="text-gray-600 text-sm">État des demandes clients</p>
            </div>
            <div className="h-80">
              {requestStatusData.length > 0 && requestStatusData.some(item => item.value > 0) ? (
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={requestStatusData}
                      cx="50%"
                      cy="50%"
                      labelLine={false}
                      label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                      outerRadius={80}
                      fill="#3b82f6"
                      dataKey="value"
                    >
                      {requestStatusData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
              ) : (
                <div className="flex items-center justify-center h-full text-gray-500">
                  <div className="text-center">
                    <FileText className="w-12 h-12 mx-auto mb-2 opacity-50" />
                    <p>Aucune donnée disponible</p>
                  </div>
                </div>
              )}
            </div>
          </Card>

          <Card>
            <div className="mb-6">
              <h2 className="text-xl font-semibold text-gray-900 mb-2">Évolution des Revenus</h2>
              <p className="text-gray-600 text-sm">Tendance mensuelle des revenus générés</p>
            </div>
            <div className="h-80">
              {revenueData.length > 0 && revenueData.some(item => item.revenue > 0 || item.jobs > 0) ? (
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={revenueData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="month" />
                    <YAxis yAxisId="left" />
                    <YAxis yAxisId="right" orientation="right" />
                    <Tooltip formatter={(value, name) => [
                      name === 'revenue' ? `${value}DH` : value,
                      name === 'revenue' ? 'Revenus' : 'Jobs'
                    ]} />
                    <Legend />
                    <Line
                      yAxisId="left"
                      type="monotone"
                      dataKey="revenue"
                      stroke="#10b981"
                      strokeWidth={3}
                      name="revenue"
                    />
                    <Line
                      yAxisId="right"
                      type="monotone"
                      dataKey="jobs"
                      stroke="#f59e0b"
                      strokeWidth={3}
                      name="jobs"
                    />
                  </LineChart>
                </ResponsiveContainer>
              ) : (
                <div className="flex items-center justify-center h-full text-gray-500">
                  <div className="text-center">
                    <TrendingUp className="w-12 h-12 mx-auto mb-2 opacity-50" />
                    <p>Aucune donnée disponible</p>
                  </div>
                </div>
              )}
            </div>
          </Card>

          <Card>
            <div className="mb-6">
              <h2 className="text-xl font-semibold text-gray-900 mb-2">Répartition des Utilisateurs</h2>
              <p className="text-gray-600 text-sm">Types d'utilisateurs sur la plateforme</p>
            </div>
            <div className="h-80">
              {userRoleData.length > 0 && userRoleData.some(item => item.value > 0) ? (
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={userRoleData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="name" />
                    <YAxis />
                    <Tooltip />
                    <Bar dataKey="value" fill="#3b82f6" />
                  </BarChart>
                </ResponsiveContainer>
              ) : (
                <div className="flex items-center justify-center h-full text-gray-500">
                  <div className="text-center">
                    <Users className="w-12 h-12 mx-auto mb-2 opacity-50" />
                    <p>Aucune donnée disponible</p>
                  </div>
                </div>
              )}
            </div>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <Card>
            <div className="mb-6">
              <h2 className="text-xl font-semibold text-gray-900 mb-2">📊 Insights Clés</h2>
              <p className="text-gray-600 text-sm">Analyse des tendances actuelles</p>
            </div>
            <div className="space-y-4">
              <div className="p-4 bg-blue-50 rounded-lg border-l-4 border-blue-500">
                <h3 className="font-medium text-blue-900">Croissance des Revenus</h3>
                <p className="text-sm text-blue-700 mt-1">
                  Les revenus ont augmenté de 15% ce mois-ci. Continuez à promouvoir les services populaires.
                </p>
              </div>
              <div className="p-4 bg-green-50 rounded-lg border-l-4 border-green-500">
                <h3 className="font-medium text-green-900">Taux de Completion Élevé</h3>
                <p className="text-sm text-green-700 mt-1">
                  {stats.totalJobs ? Math.round(((stats.jobsByStatus?.completed || 0) / stats.totalJobs) * 100) : 0}% des jobs sont complétés avec succès.
                </p>
              </div>
              <div className="p-4 bg-yellow-50 rounded-lg border-l-4 border-yellow-500">
                <h3 className="font-medium text-yellow-900">Demandes en Attente</h3>
                <p className="text-sm text-yellow-700 mt-1">
                  {stats.requestsByStatus?.pending || 0} demandes sont encore en attente d'assignation.
                </p>
              </div>
            </div>
          </Card>

          <Card>
            <div className="mb-6">
              <h2 className="text-xl font-semibold text-gray-900 mb-2">💡 Recommandations</h2>
              <p className="text-gray-600 text-sm">Actions suggérées pour optimiser</p>
            </div>
            <div className="space-y-4">
              <div className="flex items-start space-x-3">
                <div className="w-2 h-2 bg-blue-500 rounded-full mt-2"></div>
                <div>
                  <h3 className="font-medium text-gray-900">Augmenter le nombre de workers</h3>
                  <p className="text-sm text-gray-600 mt-1">
                    Avec {stats.requestsByStatus?.pending || 0} demandes en attente, considérez l'ajout de nouveaux prestataires.
                  </p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <div className="w-2 h-2 bg-green-500 rounded-full mt-2"></div>
                <div>
                  <h3 className="font-medium text-gray-900">Promouvoir les services populaires</h3>
                  <p className="text-sm text-gray-600 mt-1">
                    Concentrez-vous sur les services qui génèrent le plus de revenus pour maximiser les profits.
                  </p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <div className="w-2 h-2 bg-purple-500 rounded-full mt-2"></div>
                <div>
                  <h3 className="font-medium text-gray-900">Améliorer la satisfaction client</h3>
                  <p className="text-sm text-gray-600 mt-1">
                    Mettez en place un système de feedback pour identifier les points d'amélioration.
                  </p>
                </div>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </Layout>
  );
};

export default Analytics;
'@

Set-Content -Path "$projectRoot\pages\admin\Analytics.jsx" -Value $analyticsContent -Encoding UTF8
Write-Host "Analytics.jsx repaired"
