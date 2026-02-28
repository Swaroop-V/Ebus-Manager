import React from 'react';
import { Link } from 'react-router-dom';
import { Bus, MapPin, Clock } from 'lucide-react';

export const Home: React.FC = () => {
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center p-4">
      <div className="max-w-3xl text-center space-y-8">
        <div className="flex justify-center mb-8">
          <div className="bg-indigo-100 p-4 rounded-full">
            <Bus className="h-16 w-16 text-indigo-600" />
          </div>
        </div>
        <h1 className="text-5xl font-extrabold text-gray-900 tracking-tight">
          Ebus Management Based Current Location System
        </h1>
        <p className="text-xl text-gray-600 max-w-2xl mx-auto leading-relaxed">
          Advanced traveler information system to forecast journey times in real time. 
          Improve precision, reduce passenger anxiety, and wait times at bus stops.
        </p>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12">
          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex flex-col items-center text-center">
            <MapPin className="h-10 w-10 text-indigo-500 mb-4" />
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Real-time Location</h3>
            <p className="text-gray-500 text-sm">Track bus locations accurately to plan your journey better.</p>
          </div>
          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex flex-col items-center text-center">
            <Clock className="h-10 w-10 text-indigo-500 mb-4" />
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Arrival Prediction</h3>
            <p className="text-gray-500 text-sm">Get estimated arrival times based on current location and prior stops.</p>
          </div>
          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex flex-col items-center text-center">
            <Bus className="h-10 w-10 text-indigo-500 mb-4" />
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Fleet Management</h3>
            <p className="text-gray-500 text-sm">Efficiently manage bus information, types, and driver contacts.</p>
          </div>
        </div>

        <div className="mt-12 flex gap-4 justify-center">
          <Link to="/login" className="bg-indigo-600 text-white px-8 py-3 rounded-lg font-medium hover:bg-indigo-700 transition-colors shadow-sm">
            Login to System
          </Link>
          <Link to="/register" className="bg-white text-indigo-600 border border-indigo-200 px-8 py-3 rounded-lg font-medium hover:bg-indigo-50 transition-colors shadow-sm">
            Register as User
          </Link>
        </div>
      </div>
    </div>
  );
};
