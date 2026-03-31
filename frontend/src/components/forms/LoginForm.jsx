import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Wrench, Eye, EyeOff, Mail, Lock } from 'lucide-react';
import Input from '../common/Input';
import Button from '../common/Button';
import Loader from '../common/Loader';
import Logo from '../common/Logo';
import { login as apiLogin } from '../../utils/api';
import { useAuth } from '../../context/AuthContext';
const LoginForm = () => {
  const [formData, setFormData] = useState({ email: '', password: '' });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();
  const { login: authLogin } = useAuth();
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setErrors({ ...errors, [e.target.name]: '' });
  };
  const validate = () => {
    const newErrors = {};
    if (!formData.email) newErrors.email = 'L\'email est requis';
    if (!formData.password) newErrors.password = 'Le mot de passe est requis';
    return newErrors;
  };
  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    setLoading(true);
    try {
      const response = await apiLogin(formData);
      authLogin(response.user, response.token);
      navigate(`/${response.user.role}/dashboard`);
    } catch (error) {
      setErrors({ general: error.message });
    } finally {
      setLoading(false);
    }
  };
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-600 via-purple-600 to-indigo-800 p-4 relative overflow-hidden">
      {}
      <div className="absolute inset-0 bg-black/20"></div>
      <div className="absolute top-20 left-20 w-72 h-72 bg-white/10 rounded-full blur-3xl animate-pulse"></div>
      <div className="absolute bottom-20 right-20 w-96 h-96 bg-blue-400/20 rounded-full blur-3xl animate-pulse animation-delay-1000"></div>
      <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-gradient-to-r from-blue-400/10 to-purple-400/10 rounded-full blur-3xl"></div>
      <div className="max-w-md w-full relative z-10">
        <div className="flex justify-between items-center mb-6">
          <button
            type="button"
            onClick={() => navigate('/')}
            className="inline-flex items-center px-4 py-2 rounded-xl bg-white/20 border border-white/30 text-white text-sm font-medium hover:bg-white/30 transition"
          >
            Accueil
          </button>
          <a
            href="mailto:contact@travaux.com"
            className="inline-flex items-center px-4 py-2 rounded-xl bg-white/20 border border-white/30 text-white text-sm font-medium hover:bg-white/30 transition"
          >
            Contact
          </a>
        </div>
        {}
        <div className="text-center mb-10">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-white/20 backdrop-blur-xl rounded-3xl shadow-2xl mb-6 hover:scale-105 transition-transform duration-300">
            <Wrench className="w-10 h-10 text-white drop-shadow-lg" />
          </div>
          <Logo size="large" className="justify-center" />
          <p className="text-blue-100 text-lg">Connectez-vous à votre compte</p>
        </div>
        {}
        <div className="bg-white/80 backdrop-blur-2xl rounded-3xl shadow-2xl border border-white/20 p-8 hover:bg-white/85 transition-all duration-300">
          <form className="space-y-8" onSubmit={handleSubmit}>
            {}
            <div className="space-y-2">
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Adresse email
              </label>
              <div className="relative group">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                  <Mail className="w-5 h-5 text-gray-400 group-focus-within:text-blue-500 transition-colors duration-200" />
                </div>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="votre@email.com"
                  className={`w-full pl-12 pr-4 py-4 bg-white/50 border-2 border-gray-200 rounded-2xl focus:outline-none focus:ring-4 focus:ring-blue-500/20 focus:border-blue-500 transition-all duration-300 hover:border-gray-300 hover:bg-white/70 text-gray-900 placeholder-gray-500 font-medium ${
                    errors.email ? 'border-red-300 focus:ring-red-500/20 focus:border-red-500' : ''
                  }`}
                />
                {errors.email && (
                  <p className="mt-2 text-sm text-red-600 font-medium">{errors.email}</p>
                )}
              </div>
            </div>
            {}
            <div className="space-y-2">
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Mot de passe
              </label>
              <div className="relative group">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                  <Lock className="w-5 h-5 text-gray-400 group-focus-within:text-blue-500 transition-colors duration-200" />
                </div>
                <input
                  type={showPassword ? "text" : "password"}
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  placeholder="Votre mot de passe"
                  className={`w-full pl-12 pr-12 py-4 bg-white/50 border-2 border-gray-200 rounded-2xl focus:outline-none focus:ring-4 focus:ring-blue-500/20 focus:border-blue-500 transition-all duration-300 hover:border-gray-300 hover:bg-white/70 text-gray-900 placeholder-gray-500 font-medium ${
                    errors.password ? 'border-red-300 focus:ring-red-500/20 focus:border-red-500' : ''
                  }`}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600 focus:text-blue-500 transition-colors duration-200 p-1 rounded-lg hover:bg-gray-100/50"
                >
                  {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                </button>
                {errors.password && (
                  <p className="mt-2 text-sm text-red-600 font-medium">{errors.password}</p>
                )}
              </div>
            </div>
            {errors.general && (
              <p className="text-sm text-red-600 font-medium">{errors.general}</p>
            )}
            {}
            <div className="flex items-center justify-between pt-2">
              <label className="flex items-center cursor-pointer group">
                <input
                  type="checkbox"
                  className="w-4 h-4 text-blue-600 bg-white/50 border-2 border-gray-300 rounded focus:ring-blue-500 focus:ring-2 transition-all duration-200 cursor-pointer"
                />
                <span className="ml-3 text-sm text-gray-700 font-medium group-hover:text-gray-900 transition-colors duration-200">
                  Se souvenir de moi
                </span>
              </label>
              <Link
                to="/forgot-password"
                className="text-sm font-semibold text-blue-600 hover:text-blue-700 focus:text-blue-800 transition-colors duration-200 hover:underline"
              >
                Mot de passe oublié ?
              </Link>
            </div>
            {}
            <Button
              type="submit"
              className="w-full py-4 text-lg font-semibold bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 focus:from-blue-800 focus:to-indigo-800 active:from-blue-800 active:to-indigo-800 transform hover:scale-[1.02] active:scale-[0.98] transition-all duration-200 shadow-lg hover:shadow-xl"
              disabled={loading}
            >
              {loading ? (
                <div className="flex items-center justify-center">
                  <Loader size="sm" className="mr-3" />
                  <span>Connexion en cours...</span>
                </div>
              ) : (
                'Se connecter'
              )}
            </Button>
          </form>
          {}
          <div className="mt-8 p-6 bg-gradient-to-r from-gray-50/80 to-blue-50/80 backdrop-blur-sm rounded-2xl border border-white/50">
            <p className="text-sm font-semibold text-gray-700 mb-4 text-center">Comptes de démonstration</p>
            <div className="space-y-3 text-sm">
              <div className="flex justify-between items-center py-2 px-3 bg-white/50 rounded-lg">
                <span className="text-gray-600 font-medium">Client:</span>
                <span className="font-mono text-gray-800 bg-gray-100 px-2 py-1 rounded">client@test.com</span>
              </div>
              <div className="flex justify-between items-center py-2 px-3 bg-white/50 rounded-lg">
                <span className="text-gray-600 font-medium">Travailleur:</span>
                <span className="font-mono text-gray-800 bg-gray-100 px-2 py-1 rounded">worker@test.com</span>
              </div>
              <div className="flex justify-between items-center py-2 px-3 bg-white/50 rounded-lg">
                <span className="text-gray-600 font-medium">Admin:</span>
                <span className="font-mono text-gray-800 bg-gray-100 px-2 py-1 rounded">admin@test.com</span>
              </div>
              <div className="text-center mt-4 pt-3 border-t border-gray-200">
                <p className="text-gray-500 font-medium">Mot de passe: <span className="font-mono bg-gray-100 px-2 py-1 rounded text-gray-800">password</span></p>
              </div>
            </div>
          </div>
          {}
          <div className="mt-8 text-center">
            <p className="text-gray-600">
              Pas encore de compte ?{' '}
              <Link
                to="/register"
                className="font-semibold text-blue-600 hover:text-blue-700 focus:text-blue-800 transition-colors duration-200 hover:underline"
              >
                Créer un compte
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
export default LoginForm;