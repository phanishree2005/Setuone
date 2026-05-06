import React, { useState } from 'react';
import { FileText, ChevronRight, CheckCircle, Clock, XCircle } from 'lucide-react';

export default function Services() {
  const [activeTab, setActiveTab] = useState('browse');

  const availableServices = [
    { id: 1, name: 'Business License Registration', desc: 'Apply for a new business operating license.', duration: '5-7 days' },
    { id: 2, name: 'Tax Clearance Certificate', desc: 'Request your annual tax clearance.', duration: '2-3 days' },
    { id: 3, name: 'Property Registration', desc: 'Register a new property or transfer ownership.', duration: '14-21 days' },
  ];

  const myApplications = [
    { id: 101, name: 'Business License Registration', date: 'Oct 12, 2026', status: 'Pending' },
    { id: 102, name: 'Tax Clearance Certificate', date: 'Sep 05, 2026', status: 'Approved' },
  ];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Services Portal</h1>
        <p className="text-gray-500 mt-2">Access essential services and track your applications.</p>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="flex border-b border-gray-100">
          <button 
            className={`flex-1 py-4 text-center font-medium text-sm transition-colors ${activeTab === 'browse' ? 'text-blue-600 border-b-2 border-blue-600 bg-blue-50/50' : 'text-gray-500 hover:text-gray-700 hover:bg-gray-50'}`}
            onClick={() => setActiveTab('browse')}
          >
            Browse Services
          </button>
          <button 
            className={`flex-1 py-4 text-center font-medium text-sm transition-colors ${activeTab === 'applications' ? 'text-blue-600 border-b-2 border-blue-600 bg-blue-50/50' : 'text-gray-500 hover:text-gray-700 hover:bg-gray-50'}`}
            onClick={() => setActiveTab('applications')}
          >
            My Applications
          </button>
        </div>

        <div className="p-6 sm:p-8">
          {activeTab === 'browse' && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {availableServices.map(service => (
                <div key={service.id} className="border border-gray-100 rounded-2xl p-6 hover:shadow-md transition-shadow group relative overflow-hidden bg-white">
                  <div className="w-12 h-12 bg-blue-50 text-blue-600 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                    <FileText className="w-6 h-6" />
                  </div>
                  <h3 className="text-lg font-bold text-gray-900 mb-2">{service.name}</h3>
                  <p className="text-gray-500 text-sm mb-6">{service.desc}</p>
                  
                  <div className="flex items-center justify-between border-t border-gray-50 pt-4 mt-auto">
                    <span className="text-xs font-medium text-gray-400 flex items-center"><Clock className="w-3 h-3 mr-1"/> {service.duration}</span>
                    <button className="text-blue-600 text-sm font-semibold flex items-center group-hover:translate-x-1 transition-transform">
                      Apply Now <ChevronRight className="w-4 h-4 ml-1" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}

          {activeTab === 'applications' && (
            <div className="space-y-4">
              {myApplications.map(app => (
                <div key={app.id} className="flex flex-col sm:flex-row items-start sm:items-center justify-between p-5 rounded-2xl border border-gray-100 hover:border-blue-100 hover:shadow-sm transition-all bg-white">
                  <div className="flex items-center space-x-4 mb-4 sm:mb-0">
                    <div className={`p-3 rounded-xl ${app.status === 'Approved' ? 'bg-teal-50 text-teal-600' : app.status === 'Rejected' ? 'bg-red-50 text-red-600' : 'bg-amber-50 text-amber-600'}`}>
                      {app.status === 'Approved' ? <CheckCircle className="w-6 h-6" /> : app.status === 'Rejected' ? <XCircle className="w-6 h-6" /> : <Clock className="w-6 h-6" />}
                    </div>
                    <div>
                      <h4 className="font-bold text-gray-900 text-lg">{app.name}</h4>
                      <p className="text-sm text-gray-500">Ref: #{app.id} • Submitted on {app.date}</p>
                    </div>
                  </div>
                  <div className="flex items-center w-full sm:w-auto justify-between sm:justify-end space-x-4">
                    <span className={`px-4 py-1.5 rounded-full text-sm font-semibold ${app.status === 'Approved' ? 'bg-teal-100 text-teal-700' : app.status === 'Rejected' ? 'bg-red-100 text-red-700' : 'bg-amber-100 text-amber-700'}`}>
                      {app.status}
                    </span>
                    <button className="text-gray-400 hover:text-gray-600">
                      <ChevronRight className="w-5 h-5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
