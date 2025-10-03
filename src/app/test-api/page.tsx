'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function TestApiPage() {
  const [response, setResponse] = useState<any>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const router = useRouter();

  const testAuthApi = async () => {
    setLoading(true);
    setError('');
    setResponse(null);
    
    try {
      const res = await fetch('/api/test-auth');
      const data = await res.json();
      
      if (res.ok) {
        setResponse(data);
      } else {
        setError(`API Error: ${res.status} - ${data.message}`);
      }
    } catch (err) {
      setError(`Network error: ${err}`);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-900 to-indigo-800 p-4">
      <div className="max-w-4xl mx-auto py-12">
        <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-8">
          <h1 className="text-3xl font-bold text-white mb-6 text-center">API Authentication Test</h1>
          
          <div className="flex flex-col sm:flex-row gap-4 mb-8">
            <button
              onClick={testAuthApi}
              disabled={loading}
              className="flex-1 bg-indigo-600 hover:bg-indigo-700 disabled:bg-indigo-800 text-white font-bold py-3 px-6 rounded-lg transition-colors"
            >
              {loading ? 'Testing...' : 'Test Auth API'}
            </button>
            
            <button
              onClick={() => router.push('/test-auth')}
              className="flex-1 bg-purple-600 hover:bg-purple-700 text-white font-bold py-3 px-6 rounded-lg transition-colors"
            >
              Test Auth Page
            </button>
            
            <button
              onClick={() => router.push('/login')}
              className="flex-1 bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-6 rounded-lg transition-colors"
            >
              Login Page
            </button>
          </div>
          
          {error && (
            <div className="bg-red-500/20 border border-red-400 rounded-lg p-4 mb-6">
              <h2 className="text-red-200 font-bold mb-2">Error</h2>
              <p className="text-red-100 font-mono whitespace-pre-wrap">{error}</p>
            </div>
          )}
          
          {response && (
            <div className="bg-green-500/20 border border-green-400 rounded-lg p-4">
              <h2 className="text-green-200 font-bold mb-2">API Response</h2>
              <pre className="text-green-100 font-mono whitespace-pre-wrap text-sm">
                {JSON.stringify(response, null, 2)}
              </pre>
            </div>
          )}
          
          <div className="mt-8 text-center">
            <p className="text-gray-300">
              This test page helps diagnose authentication issues. Click "Test Auth API" to check if the authentication is working properly.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}