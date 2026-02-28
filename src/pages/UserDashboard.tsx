import React, { useState } from 'react';
import { collection, query, where, getDocs } from 'firebase/firestore';
import { db } from '../firebase';
import { logger } from '../utils/logger';
import { Search, MapPin, Clock, Bus, Phone, Info } from 'lucide-react';

interface BusData {
  id: string;
  busNumber: string;
  source: string;
  destination: string;
  busType: string;
  contact: string;
  currentLocation: string;
  arrivalTime: string;
}

export const UserDashboard: React.FC = () => {
  const [source, setSource] = useState('');
  const [destination, setDestination] = useState('');
  const [buses, setBuses] = useState<BusData[]>([]);
  const [loading, setLoading] = useState(false);
  const [searched, setSearched] = useState(false);
  const [error, setError] = useState('');

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!source.trim() || !destination.trim()) {
      setError('Please enter both source and destination.');
      return;
    }

    setLoading(true);
    setError('');
    setSearched(true);
    setBuses([]);

    try {
      const q = query(
        collection(db, 'buses'),
        where('source', '==', source.toLowerCase().trim()),
        where('destination', '==', destination.toLowerCase().trim())
      );

      const querySnapshot = await getDocs(q);
      const results: BusData[] = [];
      querySnapshot.forEach((doc) => {
        results.push({ id: doc.id, ...doc.data() } as BusData);
      });

      setBuses(results);
      logger.info(`User searched for buses from ${source} to ${destination}. Found ${results.length} results.`);
    } catch (err) {
      logger.error('Error searching for buses', err);
      setError('Failed to search for buses. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-6xl mx-auto py-10 px-4 sm:px-6 lg:px-8">
      <div className="flex items-center gap-3 mb-8">
        <div className="bg-indigo-100 p-3 rounded-full">
          <Search className="h-8 w-8 text-indigo-600" />
        </div>
        <h1 className="text-3xl font-bold text-gray-900">Search Bus Location</h1>
      </div>

      <div className="bg-white shadow-sm rounded-xl border border-gray-200 overflow-hidden mb-8">
        <div className="px-6 py-6">
          <form onSubmit={handleSearch} className="flex flex-col md:flex-row gap-4 items-end">
            <div className="flex-1 w-full">
              <label className="block text-sm font-medium text-gray-700 mb-1">Source Location</label>
              <div className="relative rounded-md shadow-sm">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <MapPin className="h-5 w-5 text-gray-400" />
                </div>
                <input
                  type="text"
                  required
                  className="focus:ring-indigo-500 focus:border-indigo-500 block w-full pl-10 sm:text-sm border-gray-300 rounded-md py-3 border"
                  placeholder="Enter source city/stop"
                  value={source}
                  onChange={(e) => setSource(e.target.value)}
                />
              </div>
            </div>
            
            <div className="flex-1 w-full">
              <label className="block text-sm font-medium text-gray-700 mb-1">Destination Location</label>
              <div className="relative rounded-md shadow-sm">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <MapPin className="h-5 w-5 text-gray-400" />
                </div>
                <input
                  type="text"
                  required
                  className="focus:ring-indigo-500 focus:border-indigo-500 block w-full pl-10 sm:text-sm border-gray-300 rounded-md py-3 border"
                  placeholder="Enter destination city/stop"
                  value={destination}
                  onChange={(e) => setDestination(e.target.value)}
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full md:w-auto flex justify-center py-3 px-8 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 disabled:opacity-50 h-[46px] items-center"
            >
              {loading ? 'Searching...' : 'Search Buses'}
            </button>
          </form>
          {error && <div className="mt-4 text-red-600 text-sm bg-red-50 p-3 rounded-md border border-red-100">{error}</div>}
        </div>
      </div>

      {searched && !loading && (
        <div>
          <h2 className="text-xl font-semibold text-gray-800 mb-4">Search Results ({buses.length})</h2>
          
          {buses.length === 0 ? (
            <div className="bg-white p-8 rounded-xl shadow-sm border border-gray-200 text-center">
              <Bus className="mx-auto h-12 w-12 text-gray-300 mb-3" />
              <h3 className="text-lg font-medium text-gray-900">No buses found</h3>
              <p className="mt-1 text-gray-500">Try adjusting your search criteria or check back later.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {buses.map((bus) => (
                <div key={bus.id} className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden hover:shadow-md transition-shadow">
                  <div className="bg-indigo-50 px-5 py-4 border-b border-indigo-100 flex justify-between items-center">
                    <div className="flex items-center gap-2">
                      <Bus className="h-5 w-5 text-indigo-600" />
                      <span className="font-bold text-gray-900">{bus.busNumber}</span>
                    </div>
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-indigo-100 text-indigo-800">
                      {bus.busType}
                    </span>
                  </div>
                  
                  <div className="p-5 space-y-4">
                    <div className="flex justify-between items-start">
                      <div className="flex flex-col">
                        <span className="text-xs text-gray-500 uppercase font-semibold tracking-wider">Source</span>
                        <span className="text-gray-900 font-medium capitalize">{bus.source}</span>
                      </div>
                      <div className="text-gray-300 px-2">→</div>
                      <div className="flex flex-col text-right">
                        <span className="text-xs text-gray-500 uppercase font-semibold tracking-wider">Destination</span>
                        <span className="text-gray-900 font-medium capitalize">{bus.destination}</span>
                      </div>
                    </div>

                    <div className="bg-gray-50 rounded-lg p-3 border border-gray-100">
                      <div className="flex items-start gap-3 mb-2">
                        <MapPin className="h-5 w-5 text-indigo-500 mt-0.5 shrink-0" />
                        <div>
                          <span className="block text-xs text-gray-500 font-medium">Current Location</span>
                          <span className="block text-sm text-gray-900">{bus.currentLocation || 'Not updated'}</span>
                        </div>
                      </div>
                      <div className="flex items-start gap-3">
                        <Clock className="h-5 w-5 text-indigo-500 mt-0.5 shrink-0" />
                        <div>
                          <span className="block text-xs text-gray-500 font-medium">Est. Arrival Time</span>
                          <span className="block text-sm text-gray-900 font-semibold">{bus.arrivalTime || 'Not updated'}</span>
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 pt-2 border-t border-gray-100">
                      <Phone className="h-4 w-4 text-gray-400" />
                      <span className="text-sm text-gray-600">{bus.contact || 'No contact provided'}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
};
