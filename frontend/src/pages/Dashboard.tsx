import React from 'react';
import { useKeycloak } from '../hooks/useKeycloak';
import { Package, FileText, Clock, CheckCircle } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Dashboard() {
  const { keycloak, initialized } = useKeycloak();
  const username = keycloak.tokenParsed?.preferred_username || 'User';

  const stats = [
    { title: 'Active Orders', value: '3', icon: Package, color: 'bg-blue-100 text-blue-600' },
    { title: 'Applications', value: '2', icon: FileText, color: 'bg-purple-100 text-purple-600' },
    { title: 'Pending Actions', value: '1', icon: Clock, color: 'bg-amber-100 text-amber-600' },
    { title: 'Completed', value: '12', icon: CheckCircle, color: 'bg-teal-100 text-teal-600' },
  ];

  return (
    <div className="space-y-8">
      {/* Welcome Section */}
      <div className="bg-gradient-to-r from-blue-600 to-teal-500 rounded-3xl p-8 sm:p-12 text-white shadow-lg relative overflow-hidden">
        <div className="relative z-10">
          <h1 className="text-3xl sm:text-4xl font-bold mb-4">Welcome back, {username}!</h1>
          <p className="text-blue-100 text-lg max-w-xl">
            Access your services, manage your applications, and explore our marketplace all in one place.
          </p>
        </div>
        <div className="absolute top-0 right-0 -mt-10 -mr-10 opacity-20">
          <svg width="400" height="400" viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
            <path fill="#ffffff" d="M45.7,-76.4C58.9,-69.3,69.2,-55.5,76.6,-41.2C84,-26.8,88.5,-12.1,86.9,2C85.3,16,77.7,29.4,69.5,41.9C61.3,54.4,52.5,66.1,40.6,73.1C28.7,80.1,14.3,82.4,0.4,81.8C-13.6,81.1,-27.2,77.5,-39.8,70.9C-52.4,64.3,-64.1,54.6,-71.4,42.4C-78.7,30.3,-81.7,15.7,-81.7,1.2C-81.7,-13.3,-78.6,-27.8,-71.2,-39.7C-63.7,-51.6,-51.8,-60.9,-39.3,-68.3C-26.8,-75.7,-13.4,-81.2,1.3,-83.1C16,-85.1,32.5,-83.4,45.7,-76.4Z" transform="translate(100 100) scale(1.1)" />
          </svg>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, i) => {
          const Icon = stat.icon;
          return (
            <div key={i} className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 flex items-center space-x-4">
              <div className={`p-3 rounded-xl ${stat.color}`}>
                <Icon className="w-6 h-6" />
              </div>
              <div>
                <p className="text-gray-500 text-sm font-medium">{stat.title}</p>
                <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
              </div>
            </div>
          );
        })}
      </div>

      {/* Quick Navigation */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-xl font-bold text-gray-900">Recent Applications</h2>
            <Link to="/services" className="text-sm font-medium text-blue-600 hover:text-blue-700">View All</Link>
          </div>
          <div className="space-y-4">
            {[1, 2].map((i) => (
              <div key={i} className="flex items-center justify-between p-4 rounded-xl border border-gray-50 hover:bg-gray-50 transition-colors">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 rounded-lg bg-blue-50 flex items-center justify-center text-blue-600">
                    <FileText className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="font-medium text-gray-900">Business License {i}</p>
                    <p className="text-xs text-gray-500">Submitted 2 days ago</p>
                  </div>
                </div>
                <span className="px-3 py-1 text-xs font-medium bg-amber-100 text-amber-700 rounded-full">Pending</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-xl font-bold text-gray-900">Marketplace Picks</h2>
            <Link to="/marketplace" className="text-sm font-medium text-blue-600 hover:text-blue-700">Shop Now</Link>
          </div>
          <div className="space-y-4">
            {[1, 2].map((i) => (
              <div key={i} className="flex items-center space-x-4 p-3 rounded-xl hover:bg-gray-50 transition-colors cursor-pointer border border-transparent hover:border-gray-100">
                <div className="w-16 h-16 rounded-lg bg-gray-100 overflow-hidden">
                  <img src="https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=150&q=80" alt="Product" className="w-full h-full object-cover" />
                </div>
                <div>
                  <p className="font-medium text-gray-900">Premium Headphones</p>
                  <p className="text-sm font-bold text-blue-600">$199.99</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
