'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';

export default function TestAuthPage() {
  const [user, setUser] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const router = useRouter();

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const res = await fetch('/api/auth/me');
        if (res.ok) {
          const data = await res.json();
          setUser(data.user);
        } else {
          const errorData = await res.json();
          setError(`Error: ${res.status} - ${errorData.message}`);
        }
      } catch (error) {
        setError(`Network error: ${error}`);
      } finally {
        setLoading(false);
      }
    };

    fetchUser();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-purple-900 to-indigo-800">
        <div className="text-white text-xl">Checking authentication...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-purple-900 to-indigo-800 p-4">
      <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-8 max-w-md w-full">
        <h1 className="text-2xl font-bold text-white mb-6 text-center">Authentication Test</h1>
        
        {error ? (
          <div className="bg-red-500/20 border border-red-400 rounded-lg p-4 mb-6">
            <h2 className="text-red-200 font-bold mb-2">Error</h2>
            <p className="text-red-100">{error}</p>
          </div>
        ) : null}
        
        {user ? (
          <div className="bg-green-500/20 border border-green-400 rounded-lg p-4">
            <h2 className="text-green-200 font-bold mb-2">Authenticated User</h2>
            <p className="text-green-100 mb-2">Name: {user.name}</p>
            <p className="text-green-100 mb-2">Email: {user.email}</p>
            <p className="text-green-100 mb-4">Role: {user.role}</p>
            <button 
              onClick={() => router.push('/dashboard')}
              className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-2 px-4 rounded-lg transition-colors"
            >
              Go to Dashboard
            </button>
          </div>
        ) : (
          <div className="bg-yellow-500/20 border border-yellow-400 rounded-lg p-4">
            <h2 className="text-yellow-200 font-bold mb-2">Not Authenticated</h2>
            <p className="text-yellow-100 mb-4">No user data found. Please log in first.</p>
            <button 
              onClick={() => router.push('/login')}
              className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-2 px-4 rounded-lg transition-colors"
            >
              Go to Login
            </button>
          </div>
        )}
      </div>
    </div>
  );
}