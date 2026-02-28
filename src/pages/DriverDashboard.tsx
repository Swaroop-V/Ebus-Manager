import React, { useState, useEffect } from 'react';
import { doc, getDoc, setDoc } from 'firebase/firestore';
import { db } from '../firebase';
import { useAuth } from '../context/AuthContext';
import { logger } from '../utils/logger';
import { Bus, MapPin, Phone, Info, CheckCircle } from 'lucide-react';

export const DriverDashboard: React.FC = () => {
  const { currentUser } = useAuth();
  const [busNumber, setBusNumber] = useState('');
  const [source, setSource] = useState('');
  const [destination, setDestination] = useState('');
  const [busType, setBusType] = useState('AC Seater');
  const [contact, setContact] = useState('');
  const [currentLocation, setCurrentLocation] = useState('');
  const [arrivalTime, setArrivalTime] = useState('');
  
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchBusData = async () => {
      if (!currentUser) return;
      try {
        const busDoc = await getDoc(doc(db, 'buses', currentUser.uid));
        if (busDoc.exists()) {
          const data = busDoc.data();
          setBusNumber(data.busNumber || '');
          setSource(data.source || '');
          setDestination(data.destination || '');
          setBusType(data.busType || 'AC Seater');
          setContact(data.contact || '');
          setCurrentLocation(data.currentLocation || '');
          setArrivalTime(data.arrivalTime || '');
          logger.info('Fetched existing bus data for driver', { uid: currentUser.uid });
        }
      } catch (err) {
        logger.error('Error fetching bus data', err);
      }
    };
    fetchBusData();
  }, [currentUser]);

  const handleUpdateBus = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentUser) return;
    
    setLoading(true);
    setSuccess('');
    setError('');

    try {
      await setDoc(doc(db, 'buses', currentUser.uid), {
        driverId: currentUser.uid,
        busNumber,
        source: source.toLowerCase().trim(),
        destination: destination.toLowerCase().trim(),
        busType,
        contact,
        currentLocation,
        arrivalTime,
        updatedAt: new Date().toISOString()
      }, { merge: true });

      logger.info('Bus information updated successfully', { uid: currentUser.uid });
      setSuccess('Bus information updated successfully!');
    } catch (err: any) {
      logger.error('Failed to update bus information', err);
      setError('Failed to update bus information. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto py-10 px-4 sm:px-6 lg:px-8">
      <div className="flex items-center gap-3 mb-8">
        <div className="bg-indigo-100 p-3 rounded-full">
          <Bus className="h-8 w-8 text-indigo-600" />
        </div>
        <h1 className="text-3xl font-bold text-gray-900">Driver Dashboard</h1>
      </div>

      <div className="bg-white shadow-sm rounded-xl border border-gray-200 overflow-hidden">
        <div className="px-6 py-5 border-b border-gray-200 bg-gray-50 flex items-center gap-2">
          <Info className="h-5 w-5 text-gray-500" />
          <h3 className="text-lg leading-6 font-medium text-gray-900">Post Bus Information</h3>
        </div>
        
        <div className="px-6 py-6">
          <form onSubmit={handleUpdateBus} className="space-y-8">
            {error && <div className="text-red-600 text-sm bg-red-50 p-3 rounded-md border border-red-100">{error}</div>}
            {success && (
              <div className="text-green-700 text-sm bg-green-50 p-3 rounded-md border border-green-100 flex items-center gap-2">
                <CheckCircle className="h-4 w-4" />
                {success}
              </div>
            )}

            <div className="grid grid-cols-1 gap-y-6 gap-x-4 sm:grid-cols-2">
              <div className="sm:col-span-2">
                <h4 className="text-md font-semibold text-gray-800 border-b pb-2 mb-4 flex items-center gap-2">
                  <Bus className="h-4 w-4" /> Basic Details
                </h4>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Bus Number</label>
                <input
                  type="text"
                  required
                  className="appearance-none block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
                  value={busNumber}
                  onChange={(e) => setBusNumber(e.target.value)}
                  placeholder="e.g. KA-01-AB-1234"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Bus Type</label>
                <select
                  className="appearance-none block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm bg-white"
                  value={busType}
                  onChange={(e) => setBusType(e.target.value)}
                >
                  <option value="AC Seater">AC Seater</option>
                  <option value="Non-AC Seater">Non-AC Seater</option>
                  <option value="AC Sleeper">AC Sleeper</option>
                  <option value="Non-AC Sleeper">Non-AC Sleeper</option>
                </select>
              </div>

              <div className="sm:col-span-2 mt-4">
                <h4 className="text-md font-semibold text-gray-800 border-b pb-2 mb-4 flex items-center gap-2">
                  <MapPin className="h-4 w-4" /> Route & Location
                </h4>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Source City/Stop</label>
                <input
                  type="text"
                  required
                  className="appearance-none block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
                  value={source}
                  onChange={(e) => setSource(e.target.value)}
                  placeholder="e.g. New York"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Destination City/Stop</label>
                <input
                  type="text"
                  required
                  className="appearance-none block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
                  value={destination}
                  onChange={(e) => setDestination(e.target.value)}
                  placeholder="e.g. Boston"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Current Location</label>
                <input
                  type="text"
                  required
                  className="appearance-none block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
                  value={currentLocation}
                  onChange={(e) => setCurrentLocation(e.target.value)}
                  placeholder="e.g. Highway 101, near Exit 4"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Estimated Arrival Time</label>
                <input
                  type="time"
                  required
                  className="appearance-none block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
                  value={arrivalTime}
                  onChange={(e) => setArrivalTime(e.target.value)}
                />
              </div>

              <div className="sm:col-span-2 mt-4">
                <h4 className="text-md font-semibold text-gray-800 border-b pb-2 mb-4 flex items-center gap-2">
                  <Phone className="h-4 w-4" /> Contact Information
                </h4>
              </div>

              <div className="sm:col-span-2">
                <label className="block text-sm font-medium text-gray-700 mb-1">Driver Contact Number</label>
                <input
                  type="tel"
                  required
                  className="appearance-none block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
                  value={contact}
                  onChange={(e) => setContact(e.target.value)}
                  placeholder="e.g. +1 234 567 8900"
                />
              </div>
            </div>

            <div className="pt-4 border-t border-gray-200">
              <button
                type="submit"
                disabled={loading}
                className="w-full sm:w-auto flex justify-center py-2 px-8 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 disabled:opacity-50"
              >
                {loading ? 'Saving...' : 'Save Bus Information'}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};
