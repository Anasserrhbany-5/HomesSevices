import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowRight, CheckCircle, Users, Briefcase, Star, Shield, Clock, MessageSquare, TrendingUp, Wrench, LogOut } from 'lucide-react';
import Button from '../components/common/Button';
import Card from '../components/common/Card';
import Logo from '../components/common/Logo';
import { useAuth } from '../context/AuthContext';
import { getPublicStats } from '../utils/api';
const HomePage = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [stats, setStats] = React.useState({
    totalJobs: 0,
    totalUsers: 0,
    totalRequests: 0,
    totalRevenue: 0
  });
  const [loading, setLoading] = React.useState(true);
  const [isLoaded, setIsLoaded] = React.useState(false);
  React.useEffect(() => {
    const loadStats = async () => {
      try {
        const data = await getPublicStats();
        setStats(data);
      } catch (error) {
        console.error('Erreur lors du chargement des statistiques:', error);
      } finally {
        setLoading(false);
      }
    };
    loadStats();
  }, []);
  React.useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoaded(true);
    }, 100);
    return () => clearTimeout(timer);
  }, []);
  const handleLogout = () => {
    logout();
    navigate('/login');
  };
  const getDashboardPath = () => {
    if (!user) return '/login';
    return `/${user.role}/dashboard`;
  };
  if (!isLoaded) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-50">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Chargement de HomeServices...</p>
        </div>
      </div>
    );
  }
  const features = [
    {
      icon: <Briefcase className="w-8 h-8 text-blue-600" />,
      title: "Services Variés",
      description: "Plomberie, électricité, nettoyage, jardinage et plus encore"
    },
    {
      icon: <Users className="w-8 h-8 text-green-600" />,
      title: "Professionnels Vérifiés",
      description: "Tous nos travailleurs sont certifiés et évalués"
    },
    {
      icon: <Clock className="w-8 h-8 text-purple-600" />,
      title: "Service Rapide",
      description: "Demandez un service et recevez une réponse en moins d'une heure"
    },
    {
      icon: <Shield className="w-8 h-8 text-red-600" />,
      title: "Sécurité Garantie",
      description: "Paiements sécurisés et assurance incluse"
    }
  ];
  const displayStats = [
    {
      number: loading ? "..." : `${stats.totalJobs || 0}`,
      label: "Services Réalisés",
      icon: CheckCircle,
      color: "from-blue-500 to-blue-600",
      bgColor: "from-blue-50 to-blue-100",
      change: loading ? "" : "+15%"
    },
    {
      number: loading ? "..." : `${stats.totalUsers || 0}`,
      label: "Utilisateurs Actifs",
      icon: Users,
      color: "from-indigo-500 to-indigo-600",
      bgColor: "from-indigo-50 to-indigo-100",
      change: loading ? "" : "+8%"
    },
    {
      number: loading ? "..." : `${stats.totalRequests || 0}`,
      label: "Demandes Totales",
      icon: Briefcase,
      color: "from-purple-500 to-purple-600",
      bgColor: "from-purple-50 to-purple-100",
      change: loading ? "" : "+12%"
    },
    {
      number: loading ? "..." : `${stats.totalRevenue || 0}DH`,
      label: "Revenus Générés",
      icon: TrendingUp,
      color: "from-green-500 to-green-600",
      bgColor: "from-green-50 to-green-100",
      change: loading ? "" : "+20%"
    }
  ];
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-50">
      {}
      <nav className="bg-white/80 backdrop-blur-md shadow-sm border-b border-gray-200 sticky top-0 z-50 w-full">
        <div className="w-full px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <Logo size="default" />
            </div>
            <div className="flex items-center space-x-4">
              {!user ? (
                <>
                  <Link to="/login" className="text-gray-700 hover:text-blue-600 px-3 py-2 rounded-md text-sm font-medium transition-colors duration-200">
                    Se connecter
                  </Link>
                  <Link to="/register">
                    <Button size="sm">S'inscrire</Button>
                  </Link>
                </>
              ) : (
                <>
                  <Button size="sm" onClick={() => navigate(getDashboardPath())} className="bg-blue-600 hover:bg-blue-700">
                    {user.role === 'client' && 'Mes Demandes'}
                    {user.role === 'worker' && 'Mes Travaux'}
                    {user.role === 'admin' && 'Administration'}
                  </Button>
                  <button
                    onClick={handleLogout}
                    className="inline-flex items-center px-3 py-2 rounded-md text-sm font-medium text-red-600 hover:bg-red-50 transition-colors duration-200"
                  >
                    <LogOut className="w-4 h-4 mr-2" />
                    Déconnexion
                  </button>
                </>
              )}
            </div>
          </div>
        </div>
      </nav>
      {}
      <section className="relative overflow-hidden w-full min-h-screen flex items-center justify-center"
               style={{
                 backgroundImage: `url('/ChatGPT Image 17 mars 2026, 01_34_18.png')`,
                 backgroundSize: 'cover',
                 backgroundPosition: 'center',
                 backgroundRepeat: 'no-repeat'
               }}>
        {}
        <div className="absolute inset-0 bg-black/40"></div>
        <div className="relative z-10 w-full px-4 sm:px-6 lg:px-8 py-24">
          <div className="text-center">
            <h1 className="text-5xl md:text-6xl font-bold text-white mb-6 animate-text-appear drop-shadow-lg">
              Des Services à Domicile
              <span className="block bg-gradient-to-r from-white to-blue-200 bg-clip-text text-transparent animate-gradient drop-shadow-lg">
                de Qualité Professionnelle
              </span>
            </h1>
            <p className="text-xl text-white/90 mb-8 max-w-3xl mx-auto animate-text-appear animation-delay-200 drop-shadow-lg">
              Connectez-vous avec les meilleurs professionnels pour tous vos besoins à domicile.
              Simple, rapide et sécurisé.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center animate-text-appear animation-delay-400">
              {!user ? (
                <>
                  <Link to="/register">
                    <Button size="lg" className="px-8 py-3 text-lg transform hover:scale-105 transition-transform duration-200 bg-white text-blue-600 hover:bg-blue-50 shadow-xl animate-glow animate-zoom-hover">
                      Commencer Maintenant
                      <ArrowRight className="w-5 h-5 ml-2" />
                    </Button>
                  </Link>
                  <Button variant="secondary" size="lg" className="px-8 py-3 text-lg transform hover:scale-105 transition-transform duration-200 bg-white/20 text-white border-white/30 hover:bg-white/30 backdrop-blur-sm animate-zoom-hover">
                    En savoir plus
                  </Button>
                </>
              ) : (
                <>
                  <Button 
                    size="lg" 
                    onClick={() => navigate(getDashboardPath())}
                    className="px-8 py-3 text-lg transform hover:scale-105 transition-transform duration-200 bg-white text-blue-600 hover:bg-blue-50 shadow-xl"
                  >
                    Accéder à mon Compte
                    <ArrowRight className="w-5 h-5 ml-2" />
                  </Button>
                </>
              )}
            </div>
          </div>
        </div>
        {}
        <div className="absolute top-20 left-10 w-20 h-20 bg-white/20 rounded-full opacity-60 animate-float backdrop-blur-sm"></div>
        <div className="absolute top-40 right-20 w-16 h-16 bg-white/30 rounded-full opacity-70 animate-rotate-slow animation-delay-1000 backdrop-blur-sm"></div>
        <div className="absolute bottom-20 left-1/4 w-12 h-12 bg-white/25 rounded-full opacity-65 animate-float animation-delay-500 backdrop-blur-sm"></div>
        <div className="absolute top-1/2 right-10 w-8 h-8 bg-white/20 rounded-full opacity-60 animate-particle backdrop-blur-sm"></div>
        <div className="absolute bottom-40 right-1/3 w-14 h-14 bg-white/30 rounded-full opacity-55 animate-particle animation-delay-700 backdrop-blur-sm"></div>
      </section>
      {}
      <section className="py-20 bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 relative overflow-hidden w-full">
        {}
        <div className="absolute top-10 left-10 w-32 h-32 bg-blue-200 rounded-full opacity-10 animate-pulse"></div>
        <div className="absolute bottom-10 right-10 w-24 h-24 bg-indigo-200 rounded-full opacity-15 animate-pulse animation-delay-1000"></div>
        <div className="absolute top-1/2 left-1/4 w-16 h-16 bg-purple-200 rounded-full opacity-10 animate-bounce"></div>
        <div className="w-full px-4 sm:px-6 lg:px-8 relative">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent mb-4">
              Nos Chiffres Clés
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Découvrez l'impact de notre plateforme à travers ces statistiques impressionnantes
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {displayStats.map((stat, index) => {
              const Icon = stat.icon;
              return (
                <Card
                  key={index}
                  className="group relative overflow-hidden hover:shadow-2xl hover:-translate-y-2 transition-all duration-500 ease-out cursor-pointer border-0 bg-white/80 backdrop-blur-sm animate-slide-up-stagger"
                >
                  {}
                  <div className={`absolute inset-0 bg-gradient-to-br ${stat.bgColor} opacity-0 group-hover:opacity-100 transition-opacity duration-500`}></div>
                  {}
                  <div className="relative p-8 text-center">
                    {}
                    <div className={`w-16 h-16 mx-auto mb-6 rounded-2xl bg-gradient-to-r ${stat.color} flex items-center justify-center shadow-lg group-hover:scale-110 group-hover:rotate-6 transition-all duration-500`}>
                      <Icon className="w-8 h-8 text-white" />
                    </div>
                    {}
                    <div className="text-4xl font-bold text-gray-900 mb-2 group-hover:text-white transition-colors duration-300">
                      {stat.number}
                    </div>
                    {}
                    <div className="text-gray-600 font-medium mb-3 group-hover:text-white/90 transition-colors duration-300">
                      {stat.label}
                    </div>
                    {}
                    <div className="inline-flex items-center px-3 py-1 rounded-full bg-green-100 text-green-700 text-sm font-medium group-hover:bg-white/20 group-hover:text-white transition-all duration-300">
                      <TrendingUp className="w-3 h-3 mr-1" />
                      {stat.change}
                    </div>
                  </div>
                  {}
                  <div className={`absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r ${stat.color} transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left`}></div>
                </Card>
              );
            })}
          </div>
          {}
          <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8">
            <Card className="p-6 bg-gradient-to-r from-blue-500 to-indigo-600 text-white hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-blue-100 text-sm font-medium">Travaux Actifs</p>
                  <p className="text-3xl font-bold">247</p>
                </div>
                <Wrench className="w-12 h-12 text-blue-200" />
              </div>
              <div className="mt-4 flex items-center text-sm">
                <TrendingUp className="w-4 h-4 mr-1 text-green-300" />
                <span className="text-green-300 font-medium">+12% ce mois</span>
              </div>
            </Card>
            <Card className="p-6 bg-gradient-to-r from-indigo-500 to-purple-600 text-white hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-indigo-100 text-sm font-medium">Demandes Aujourd'hui</p>
                  <p className="text-3xl font-bold">89</p>
                </div>
                <Briefcase className="w-12 h-12 text-indigo-200" />
              </div>
              <div className="mt-4 flex items-center text-sm">
                <TrendingUp className="w-4 h-4 mr-1 text-green-300" />
                <span className="text-green-300 font-medium">+8% vs hier</span>
              </div>
            </Card>
            <Card className="p-6 bg-gradient-to-r from-purple-500 to-pink-600 text-white hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-purple-100 text-sm font-medium">Messages Non Lus</p>
                  <p className="text-3xl font-bold">34</p>
                </div>
                <MessageSquare className="w-12 h-12 text-purple-200" />
              </div>
              <div className="mt-4 flex items-center text-sm">
                <TrendingUp className="w-4 h-4 mr-1 text-green-300" />
                <span className="text-green-300 font-medium">+5% cette semaine</span>
              </div>
            </Card>
          </div>
        </div>
      </section>
      {}
      <section className="py-24 bg-gradient-to-br from-gray-50 to-blue-50 w-full">
        <div className="w-full px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Pourquoi Choisir HomeServices ?
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Notre plateforme révolutionne la façon dont vous trouvez et réservez des services à domicile.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <Card key={index} className="text-center p-6 hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 hover:scale-105 group cursor-pointer animate-slide-up-stagger">
                <div className="flex justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3 group-hover:text-blue-600 transition-colors duration-300">
                  {feature.title}
                </h3>
                <p className="text-gray-600">
                  {feature.description}
                </p>
              </Card>
            ))}
          </div>
        </div>
      </section>
      {}
      <section className="py-24 bg-white w-full">
        <div className="w-full px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Comment Ça Marche ?
            </h2>
            <p className="text-xl text-gray-600">
              Réservez un service en 3 étapes simples
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <span className="text-2xl font-bold text-blue-600">1</span>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">
                Demandez un Service
              </h3>
              <p className="text-gray-600">
                Décrivez votre besoin et choisissez la date qui vous convient
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <span className="text-2xl font-bold text-green-600">2</span>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">
                Choisissez un Professionnel
              </h3>
              <p className="text-gray-600">
                Comparez les profils et sélectionnez le meilleur prestataire
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <span className="text-2xl font-bold text-purple-600">3</span>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">
                Profitez du Service
              </h3>
              <p className="text-gray-600">
                Recevez un service de qualité et laissez un avis
              </p>
            </div>
          </div>
        </div>
      </section>
      {}
      <section className="py-24 bg-gradient-to-br from-indigo-50 to-blue-50 w-full">
        <div className="w-full px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Ce Que Disent Nos Clients
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Card className="p-6 hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 hover:scale-105 group">
              <div className="flex items-center mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 text-yellow-400 fill-current group-hover:scale-110 transition-transform duration-300" />
                ))}
              </div>
              <p className="text-gray-600 mb-4 italic">
                "Service exceptionnel ! Le plombier est arrivé à l'heure et a résolu le problème rapidement."
              </p>
              <div className="font-semibold text-gray-900 group-hover:text-blue-600 transition-colors duration-300">Marie Dupont</div>
              <div className="text-sm text-gray-500">Client depuis 2 ans</div>
            </Card>
            <Card className="p-6 hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 hover:scale-105 group">
              <div className="flex items-center mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 text-yellow-400 fill-current group-hover:scale-110 transition-transform duration-300" />
                ))}
              </div>
              <p className="text-gray-600 mb-4 italic">
                "Plateforme très intuitive. J'ai trouvé un électricien compétent en quelques minutes."
              </p>
              <div className="font-semibold text-gray-900 group-hover:text-blue-600 transition-colors duration-300">Pierre Martin</div>
              <div className="text-sm text-gray-500">Client régulier</div>
            </Card>
            <Card className="p-6 hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 hover:scale-105 group">
              <div className="flex items-center mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 text-yellow-400 fill-current group-hover:scale-110 transition-transform duration-300" />
                ))}
              </div>
              <p className="text-gray-600 mb-4 italic">
                "Économique et fiable. Je recommande vivement HomeServices à tous mes amis."
              </p>
              <div className="font-semibold text-gray-900 group-hover:text-blue-600 transition-colors duration-300">Sophie Bernard</div>
              <div className="text-sm text-gray-500">Cliente satisfaite</div>
            </Card>
          </div>
        </div>
      </section>
      {}
      <section className="py-24 bg-gradient-to-r from-blue-600 to-indigo-600 w-full">
        <div className="w-full px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold text-white mb-4">
            Prêt à Commencer ?
          </h2>
          <p className="text-xl text-blue-100 mb-8">
            Rejoignez des milliers de clients satisfaits et trouvez le service qu'il vous faut.
          </p>
          <Link to="/register">
            <Button size="lg" className="px-8 py-3 text-lg bg-white text-blue-600 hover:bg-gray-50">
              Créer un Compte Gratuit
              <ArrowRight className="w-5 h-5 ml-2" />
            </Button>
          </Link>
        </div>
      </section>
      {}
      <footer className="bg-gray-900 text-white py-12 w-full">
        <div className="w-full px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <h3 className="text-xl font-bold mb-4">HomeServices</h3>
              <p className="text-gray-400">
                La plateforme de confiance pour tous vos services à domicile.
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Services</h4>
              <ul className="space-y-2 text-gray-400">
                <li>Plomberie</li>
                <li>Électricité</li>
                <li>Nettoyage</li>
                <li>Jardinage</li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Entreprise</h4>
              <ul className="space-y-2 text-gray-400">
                <li>À propos</li>
                <li>Carrières</li>
                <li>Contact</li>
                <li>Support</li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Légal</h4>
              <ul className="space-y-2 text-gray-400">
                <li>Conditions d'utilisation</li>
                <li>Politique de confidentialité</li>
                <li>CGV</li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
            <p>&copy; 2026 HomeServices. Tous droits réservés.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};
export default HomePage;