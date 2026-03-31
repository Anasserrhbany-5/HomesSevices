import React, { useEffect, useState } from 'react';
import Card from "./common/Card";
import { DollarSign, TrendingUp, Calendar, PieChart } from 'lucide-react';
import { getWorkerRevenueStats } from "../utils/api";
const RevenueStats = () => {
  const [revenueStats, setRevenueStats] = useState(null);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    const loadRevenueStats = async () => {
      try {
        setLoading(true);
        const response = await getWorkerRevenueStats();
        setRevenueStats(response.data || response);
      } catch (error) {
        console.error('Failed to load revenue stats:', error);
      } finally {
        setLoading(false);
      }
    };
    loadRevenueStats();
  }, []);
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
  console.log('RevenueStats data:', revenueStats);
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
      value: formatCurrency(revenueStats.summary?.worker_total || 0),
      icon: DollarSign,
      color: 'from-green-500 to-green-600',
      bgColor: 'from-green-50 to-green-100',
      description: 'Revenus nets après commission'
    },
    {
      title: 'Commission Payée',
      value: formatCurrency(revenueStats.summary?.platform_total || 0),
      icon: PieChart,
      color: 'from-red-500 to-red-600',
      bgColor: 'from-red-50 to-red-100',
      description: 'Commission versée à la plateforme'
    },
    {
      title: 'Travaux Terminés',
      value: revenueStats.summary?.total_jobs || 0,
      icon: Calendar,
      color: 'from-blue-500 to-blue-600',
      bgColor: 'from-blue-50 to-blue-100',
      description: 'Nombre de travaux payés'
    },
    {
      title: 'Taux de Commission',
      value: `${revenueStats.platform_fee || 20}%`,
      icon: TrendingUp,
      color: 'from-purple-500 to-purple-600',
      bgColor: 'from-purple-50 to-purple-100',
      description: 'Commission actuelle de la plateforme'
    },
  ];
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-gray-900">Statistiques de Revenus</h2>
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
      {revenueStats.monthly && revenueStats.monthly.length > 0 && (
        <Card className="p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Évolution Mensuelle</h3>
          <div className="space-y-3">
            {revenueStats.monthly.slice(0, 6).map((month, index) => (
              <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <div>
                  <p className="font-medium text-gray-900">{month.month}</p>
                  <p className="text-sm text-gray-600">{month.jobs_count} travaux</p>
                </div>
                <div className="text-right">
                  <p className="font-semibold text-green-600">{formatCurrency(month.monthly_revenue)}</p>
                  <p className="text-xs text-gray-500">Revenus nets</p>
                </div>
              </div>
            ))}
          </div>
        </Card>
      )}
    </div>
  );
};
export default RevenueStats;