import React, { useEffect, useState } from 'react';
import Card from "./common/Card";
import Button from "./common/Button";
import Input from "./common/Input";
import { DollarSign, TrendingUp, Users, PieChart, Settings } from 'lucide-react';
import { getRevenueStats, updatePlatformFee } from "../utils/api";
const AdminRevenueStats = () => {
  const [revenueStats, setRevenueStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [editingFee, setEditingFee] = useState(false);
  const [newFee, setNewFee] = useState(20);
  useEffect(() => {
    const loadRevenueStats = async () => {
      try {
        setLoading(true);
        const data = await getRevenueStats();
        setRevenueStats(data);
        setNewFee(data.platformFee || 20);
      } catch (error) {
        console.error('Failed to load revenue stats:', error);
      } finally {
        setLoading(false);
      }
    };
    loadRevenueStats();
  }, []);
  const handleUpdateFee = async () => {
    try {
      await updatePlatformFee(newFee);
      setRevenueStats(prev => ({ ...prev, platformFee: newFee }));
      setEditingFee(false);
      alert('Commission mise à jour avec succès !');
    } catch (error) {
      console.error('Failed to update platform fee:', error);
      alert('Erreur lors de la mise à jour de la commission.');
    }
  };
  if (loading) {
    return (
      <Card className="p-6">
        <div className="animate-pulse">
          <div className="h-4 bg-gray-200 rounded w-1/4 mb-4"></div>
          <div className="space-y-3">
            <div className="h-4 bg-gray-200 rounded w-1/2"></div>
            <div className="h-4 bg-gray-200 rounded w-3/4"></div>
          </div>
        </div>
      </Card>
    );
  }
  if (!revenueStats) {
    return null;
  }
  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('fr-MA', {
      style: 'currency',
      currency: 'MAD',
      minimumFractionDigits: 2,
    }).format(amount);
  };
  const revenueCards = [
    {
      title: 'Revenus Totaux',
      value: formatCurrency(revenueStats.totalRevenue || 0),
      icon: DollarSign,
      color: 'from-green-500 to-green-600',
      bgColor: 'from-green-50 to-green-100',
      description: 'Revenus totaux de la plateforme'
    },
    {
      title: 'Commission Totale',
      value: formatCurrency(revenueStats.totalCommission || 0),
      icon: PieChart,
      color: 'from-blue-500 to-blue-600',
      bgColor: 'from-blue-50 to-blue-100',
      description: 'Commission perçue sur les travaux'
    },
    {
      title: 'Travaux Terminés',
      value: revenueStats.totalCompletedJobs || 0,
      icon: TrendingUp,
      color: 'from-purple-500 to-purple-600',
      bgColor: 'from-purple-50 to-purple-100',
      description: 'Nombre total de travaux payés'
    },
    {
      title: 'Travailleurs Actifs',
      value: revenueStats.activeWorkers || 0,
      icon: Users,
      color: 'from-orange-500 to-orange-600',
      bgColor: 'from-orange-50 to-orange-100',
      description: 'Travailleurs ayant généré des revenus'
    },
  ];
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-gray-900">Statistiques Financières</h2>
        <div className="flex items-center space-x-4">
          <div className="flex items-center space-x-2">
            <Settings className="w-4 h-4 text-gray-500" />
            <span className="text-sm text-gray-600">Commission:</span>
            {editingFee ? (
              <div className="flex items-center space-x-2">
                <Input
                  type="number"
                  value={newFee}
                  onChange={(e) => setNewFee(parseFloat(e.target.value))}
                  className="w-16"
                  min="0"
                  max="50"
                  step="0.5"
                />
                <span className="text-sm text-gray-600">%</span>
                <Button size="sm" onClick={handleUpdateFee}>OK</Button>
                <Button size="sm" variant="outline" onClick={() => setEditingFee(false)}>Annuler</Button>
              </div>
            ) : (
              <button
                onClick={() => setEditingFee(true)}
                className="text-blue-600 hover:text-blue-800 font-medium"
              >
                {revenueStats.platformFee || 20}%
              </button>
            )}
          </div>
        </div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {revenueCards.map((card, index) => {
          const Icon = card.icon;
          return (
            <Card key={index} className="group hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
              <div className="flex items-center justify-between">
                <div>
                  <div className={`w-10 h-10 rounded-lg bg-gradient-to-r ${card.bgColor} flex items-center justify-center mb-3 group-hover:scale-110 transition-transform duration-300`}>
                    <Icon className={`w-5 h-5 bg-gradient-to-r ${card.color} bg-clip-text text-transparent`} />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-1">{card.value}</h3>
                  <p className="text-gray-600 text-sm font-medium">{card.title}</p>
                  <p className="text-gray-500 text-xs mt-1">{card.description}</p>
                </div>
              </div>
            </Card>
          );
        })}
      </div>
      {revenueStats.monthlyRevenue && revenueStats.monthlyRevenue.length > 0 && (
        <Card className="p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Revenus Mensuels</h3>
          <div className="space-y-3">
            {revenueStats.monthlyRevenue.slice(0, 6).map((month, index) => (
              <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <div>
                  <p className="font-medium text-gray-900">{month.month}</p>
                  <p className="text-sm text-gray-600">{month.jobsCount} travaux terminés</p>
                </div>
                <div className="text-right">
                  <p className="font-semibold text-green-600">{formatCurrency(month.revenue)}</p>
                  <p className="text-xs text-gray-500">Commission: {formatCurrency(month.commission)}</p>
                </div>
              </div>
            ))}
          </div>
        </Card>
      )}
      {revenueStats.topWorkers && revenueStats.topWorkers.length > 0 && (
        <Card className="p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Top Travailleurs</h3>
          <div className="space-y-3">
            {revenueStats.topWorkers.slice(0, 5).map((worker, index) => (
              <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <div className="flex items-center space-x-3">
                  <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-blue-600 rounded-full flex items-center justify-center">
                    <span className="text-white font-semibold text-sm">{worker.name.charAt(0).toUpperCase()}</span>
                  </div>
                  <div>
                    <p className="font-medium text-gray-900">{worker.name}</p>
                    <p className="text-sm text-gray-600">{worker.jobsCount} travaux</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-semibold text-green-600">{formatCurrency(worker.totalEarnings)}</p>
                  <p className="text-xs text-gray-500">Commission: {formatCurrency(worker.totalCommission)}</p>
                </div>
              </div>
            ))}
          </div>
        </Card>
      )}
    </div>
  );
};
export default AdminRevenueStats;