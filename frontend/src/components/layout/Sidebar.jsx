import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  Home,
  User,
  Briefcase,
  MessageSquare,
  Settings,
  Users,
  BarChart3,
  LogOut,
  Wrench
} from 'lucide-react';
import Logo from '../common/Logo';
const Sidebar = ({ role }) => {
  const location = useLocation();
  const menuItems = {
    client: [
      { path: '/client/dashboard', label: 'Tableau de bord', icon: Home },
      { path: '/client/request-service', label: 'Demander un service', icon: Briefcase },
      { path: '/client/my-requests', label: 'Mes demandes', icon: User },
      { path: '/client/chat', label: 'Messages', icon: MessageSquare },
    ],
    worker: [
      { path: '/worker/dashboard', label: 'Tableau de bord', icon: Home },
      { path: '/worker/available-jobs', label: 'Jobs disponibles', icon: Briefcase },
      { path: '/worker/my-jobs', label: 'Mes jobs', icon: Wrench },
      { path: '/worker/chat', label: 'Messages', icon: MessageSquare },
    ],
    admin: [
      { path: '/admin/dashboard', label: 'Tableau de bord', icon: BarChart3 },
      { path: '/admin/users', label: 'Gestion utilisateurs', icon: Users },
      { path: '/admin/services', label: 'Gestion services', icon: Briefcase },
      { path: '/admin/jobs', label: 'Gestion jobs', icon: Wrench },
    ],
  };
  const items = menuItems[role] || [];
  return (
    <div className="w-72 bg-white border-r border-gray-200 h-full flex flex-col shadow-lg">
      {}
      <div className="p-6 border-b border-gray-100">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 bg-gradient-to-r from-blue-600 to-blue-700 rounded-xl flex items-center justify-center">
            <Wrench className="w-6 h-6 text-white" />
          </div>
          <div>
            <Logo size="small" />
            <p className="text-xs text-gray-500 capitalize">{role}</p>
          </div>
        </div>
      </div>
      {}
      <nav className="flex-1 px-4 py-6">
        <ul className="space-y-2">
          {items.map((item) => {
            const Icon = item.icon;
            const isActive = location.pathname === item.path;
            return (
              <li key={item.path}>
                <Link
                  to={item.path}
                  className={`group flex items-center px-4 py-3 rounded-xl transition-all duration-200 ${
                    isActive
                      ? 'bg-gradient-to-r from-blue-50 to-blue-100 text-blue-700 border-r-4 border-blue-600'
                      : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                  }`}
                >
                  <Icon className={`w-5 h-5 mr-4 transition-colors duration-200 ${
                    isActive ? 'text-blue-600' : 'text-gray-400 group-hover:text-gray-600'
                  }`} />
                  <span className="font-medium">{item.label}</span>
                  {isActive && (
                    <div className="ml-auto w-2 h-2 bg-blue-600 rounded-full"></div>
                  )}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
      {}
      <div className="p-4 border-t border-gray-100">
        <Link
          to="/settings"
          className="flex items-center px-4 py-3 text-gray-600 hover:bg-gray-50 hover:text-gray-900 rounded-xl transition-all duration-200 group"
        >
          <Settings className="w-5 h-5 mr-4 text-gray-400 group-hover:text-gray-600" />
          <span className="font-medium">Paramètres</span>
        </Link>
        <button className="w-full flex items-center px-4 py-3 text-red-600 hover:bg-red-50 hover:text-red-700 rounded-xl transition-all duration-200 group mt-2">
          <LogOut className="w-5 h-5 mr-4 text-red-400 group-hover:text-red-600" />
          <span className="font-medium">Déconnexion</span>
        </button>
      </div>
    </div>
  );
};
export default Sidebar;