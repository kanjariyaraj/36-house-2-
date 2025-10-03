'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';

export default function SystemCheckPage() {
  const [checks, setChecks] = useState({
    envVars: { status: 'pending', message: '' },
    mongoConnection: { status: 'pending', message: '' },
    authApi: { status: 'pending', message: '' },
    userApi: { status: 'pending', message: '' },
    eventsApi: { status: 'pending', message: '' },
  });
  const [currentCheck, setCurrentCheck] = useState('');
  const router = useRouter();

  useEffect(() => {
    const runChecks = async () => {
      // Check 1: Environment variables
      setCurrentCheck('Checking environment variables...');
      setChecks(prev => ({ ...prev, envVars: { status: 'running', message: 'Checking...' } }));
      
      try {
        const envResponse = await fetch('/api/system-test');
        const envData = await envResponse.json();
        
        if (envResponse.ok) {
          setChecks(prev => ({ ...prev, envVars: { status: 'success', message: 'Environment variables are properly configured' } }));
        } else {
          setChecks(prev => ({ ...prev, envVars: { status: 'error', message: envData.message } }));
        }
      } catch (error) {
        setChecks(prev => ({ ...prev, envVars: { status: 'error', message: `Failed to check environment variables: ${error}` } }));
      }

      // Check 2: MongoDB connection
      setCurrentCheck('Testing MongoDB connection...');
      setChecks(prev => ({ ...prev, mongoConnection: { status: 'running', message: 'Connecting...' } }));
      
      try {
        const mongoResponse = await fetch('/api/test-db');
        const mongoData = await mongoResponse.json();
        
        if (mongoResponse.ok) {
          setChecks(prev => ({ ...prev, mongoConnection: { status: 'success', message: `Connected successfully. Found ${mongoData.userCount} users.` } }));
        } else {
          setChecks(prev => ({ ...prev, mongoConnection: { status: 'error', message: mongoData.message } }));
        }
      } catch (error) {
        setChecks(prev => ({ ...prev, mongoConnection: { status: 'error', message: `Failed to connect to MongoDB: ${error}` } }));
      }

      // Check 3: Auth API
      setCurrentCheck('Testing authentication API...');
      setChecks(prev => ({ ...prev, authApi: { status: 'running', message: 'Testing...' } }));
      
      try {
        const authResponse = await fetch('/api/test-auth');
        const authData = await authResponse.json();
        
        if (authResponse.ok) {
          setChecks(prev => ({ ...prev, authApi: { status: 'success', message: 'Authentication API is working' } }));
        } else {
          setChecks(prev => ({ ...prev, authApi: { status: 'error', message: `Auth API error: ${authData.message}` } }));
        }
      } catch (error) {
        setChecks(prev => ({ ...prev, authApi: { status: 'error', message: `Failed to test auth API: ${error}` } }));
      }

      // Check 4: User API
      setCurrentCheck('Testing user API...');
      setChecks(prev => ({ ...prev, userApi: { status: 'running', message: 'Testing...' } }));
      
      try {
        const userResponse = await fetch('/api/auth/me');
        const userData = await userResponse.json();
        
        if (userResponse.ok) {
          setChecks(prev => ({ ...prev, userApi: { status: 'success', message: `User API working. User: ${userData.user?.name}` } }));
        } else {
          setChecks(prev => ({ ...prev, userApi: { status: 'warning', message: `Not logged in (${userData.message})` } }));
        }
      } catch (error) {
        setChecks(prev => ({ ...prev, userApi: { status: 'error', message: `Failed to test user API: ${error}` } }));
      }

      // Check 5: Events API
      setCurrentCheck('Testing events API...');
      setChecks(prev => ({ ...prev, eventsApi: { status: 'running', message: 'Testing...' } }));
      
      try {
        const eventsResponse = await fetch('/api/test-events');
        const eventsData = await eventsResponse.json();
        
        if (eventsResponse.ok) {
          setChecks(prev => ({ ...prev, eventsApi: { status: 'success', message: 'Events API is working' } }));
        } else {
          setChecks(prev => ({ ...prev, eventsApi: { status: 'error', message: `Events API error: ${eventsData.message}` } }));
        }
      } catch (error) {
        setChecks(prev => ({ ...prev, eventsApi: { status: 'error', message: `Failed to test events API: ${error}` } }));
      }

      setCurrentCheck('All checks completed');
    };

    runChecks();
  }, []);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'success': return 'text-green-500';
      case 'error': return 'text-red-500';
      case 'warning': return 'text-yellow-500';
      case 'running': return 'text-blue-500';
      default: return 'text-gray-500';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'success': return '✓';
      case 'error': return '✗';
      case 'warning': return '⚠';
      case 'running': return '⏳';
      case 'pending': return '○';
      default: return '○';
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 to-gray-800 text-white p-4">
      <div className="max-w-4xl mx-auto py-12">
        <div className="bg-gray-800/50 backdrop-blur-lg rounded-2xl p-8 border border-gray-700">
          <h1 className="text-3xl font-bold mb-2">System Health Check</h1>
          <p className="text-gray-400 mb-8">Diagnosing issues with the Event Management Platform</p>
          
          <div className="mb-8 p-4 bg-gray-700/50 rounded-lg">
            <div className="flex items-center">
              <div className="mr-3">
                {checks.envVars.status === 'running' || 
                 checks.mongoConnection.status === 'running' || 
                 checks.authApi.status === 'running' || 
                 checks.userApi.status === 'running' || 
                 checks.eventsApi.status === 'running' ? (
                  <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-blue-500"></div>
                ) : (
                  <span>✓</span>
                )}
              </div>
              <p className="text-gray-300">{currentCheck || 'Ready to run checks'}</p>
            </div>
          </div>
          
          <div className="space-y-6">
            {Object.entries(checks).map(([key, check]) => (
              <div key={key} className="bg-gray-700/30 p-5 rounded-xl border border-gray-600">
                <div className="flex items-start">
                  <div className={`text-2xl mr-4 ${getStatusColor(check.status)}`}>
                    {getStatusIcon(check.status)}
                  </div>
                  <div>
                    <h3 className="text-xl font-bold capitalize mb-2">
                      {key.replace(/([A-Z])/g, ' $1').trim()}
                    </h3>
                    <p className={`${getStatusColor(check.status)}`}>
                      {check.message}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
          
          <div className="mt-10 flex flex-wrap gap-4">
            <button
              onClick={() => window.location.reload()}
              className="px-6 py-3 bg-indigo-600 hover:bg-indigo-700 rounded-lg font-medium transition-colors"
            >
              Run Checks Again
            </button>
            <button
              onClick={() => router.push('/login')}
              className="px-6 py-3 bg-gray-600 hover:bg-gray-700 rounded-lg font-medium transition-colors"
            >
              Go to Login
            </button>
            <button
              onClick={() => router.push('/')}
              className="px-6 py-3 bg-gray-600 hover:bg-gray-700 rounded-lg font-medium transition-colors"
            >
              Go to Home
            </button>
          </div>
          
          <div className="mt-10 p-4 bg-yellow-900/30 border border-yellow-800 rounded-lg">
            <h3 className="font-bold text-yellow-500 mb-2">Troubleshooting Tips</h3>
            <ul className="list-disc pl-5 space-y-2 text-yellow-200">
              <li>If MongoDB connection fails, ensure MongoDB is running on port 27017</li>
              <li>If authentication fails, try logging in again</li>
              <li>Check browser console for any JavaScript errors</li>
              <li>Verify all environment variables are correctly set in .env.local</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}