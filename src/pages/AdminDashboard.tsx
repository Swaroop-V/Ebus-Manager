import React, { useState } from 'react';
import { createUserWithEmailAndPassword, signOut } from 'firebase/auth';
import { doc, setDoc } from 'firebase/firestore';
import { secondaryAuth, db } from '../firebase';
import { logger } from '../utils/logger';
import { Shield, UserPlus, CheckCircle } from 'lucide-react';

export const AdminDashboard: React.FC = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [loading, setLoading] = useState(false);

  const handleCreateDriver = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    setLoading(true);

    try {
      // Use secondary auth to avoid logging out the current admin
      const userCredential = await createUserWithEmailAndPassword(secondaryAuth, email, password);
      const newDriver = userCredential.user;

      await setDoc(doc(db, 'users', newDriver.uid), {
        uid: newDriver.uid,
        email: newDriver.email,
        name,
        role: 'driver',
        createdAt: new Date().toISOString()
      });

      // Sign out the secondary auth instance
      await signOut(secondaryAuth);

      logger.info(`Admin created new driver account: ${email}`);
      setSuccess(`Driver account for ${email} created successfully!`);
      setEmail('');
      setPassword('');
      setName('');
    } catch (err: any) {
      logger.error('Failed to create driver account', err);
      setError(err.message || 'Failed to create driver account.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto py-10 px-4 sm:px-6 lg:px-8">
      <div className="flex items-center gap-3 mb-8">
        <div className="bg-indigo-100 p-3 rounded-full">
          <Shield className="h-8 w-8 text-indigo-600" />
        </div>
        <h1 className="text-3xl font-bold text-gray-900">Admin Dashboard</h1>
      </div>

      <div className="bg-white shadow-sm rounded-xl border border-gray-200 overflow-hidden">
        <div className="px-6 py-5 border-b border-gray-200 bg-gray-50 flex items-center gap-2">
          <UserPlus className="h-5 w-5 text-gray-500" />
          <h3 className="text-lg leading-6 font-medium text-gray-900">Create Driver Login</h3>
        </div>
        <div className="px-6 py-6">
          <form onSubmit={handleCreateDriver} className="space-y-6">
            {error && <div className="text-red-600 text-sm bg-red-50 p-3 rounded-md border border-red-100">{error}</div>}
            {success && (
              <div className="text-green-700 text-sm bg-green-50 p-3 rounded-md border border-green-100 flex items-center gap-2">
                <CheckCircle className="h-4 w-4" />
                {success}
              </div>
            )}
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Driver Name</label>
              <input
                type="text"
                required
                className="appearance-none block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Driver Email</label>
              <input
                type="email"
                required
                className="appearance-none block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Temporary Password</label>
              <input
                type="password"
                required
                minLength={6}
                className="appearance-none block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 disabled:opacity-50"
            >
              {loading ? 'Creating...' : 'Create Driver Account'}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};
