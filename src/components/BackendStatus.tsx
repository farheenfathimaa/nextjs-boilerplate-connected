'use client';

import { useEffect, useState } from 'react';
import { api } from '../lib/api';

export default function BackendStatus() {
  const [status, setStatus] = useState<'checking' | 'connected' | 'offline'>('checking');

  useEffect(() => {
    const checkStatus = async () => {
      try {
        const data = await api.get('/health');
        if (data && data.status === 'ok') {
          setStatus('connected');
        } else {
          setStatus('offline');
        }
      } catch (error) {
        setStatus('offline');
        console.error('Backend health check failed:', error);
      }
    };

    checkStatus();
    // Check every 30 seconds
    const interval = setInterval(checkStatus, 30000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="flex items-center gap-2 text-sm font-medium">
      <span className="relative flex h-3 w-3">
        {status === 'checking' && (
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-yellow-400 opacity-75"></span>
        )}
        <span
          className={`relative inline-flex rounded-full h-3 w-3 ${
            status === 'connected'
              ? 'bg-green-500'
              : status === 'offline'
              ? 'bg-red-500'
              : 'bg-yellow-500'
          }`}
        ></span>
      </span>
      <span className={status === 'offline' ? 'text-red-500' : status === 'connected' ? 'text-green-600 dark:text-green-400' : 'text-yellow-600'}>
        {status === 'connected' ? 'Backend Connected' : status === 'offline' ? 'Backend Offline' : 'Checking Backend...'}
      </span>
    </div>
  );
}
