import { useState, useEffect, useRef } from 'react';
import { getJobStatus } from '../services/api';

export const useJobPolling = (jobId, onStatusChange, onComplete, onError) => {
  const [status, setStatus] = useState(null);
  const [progress, setProgress] = useState(0);
  const intervalRef = useRef(null);

  useEffect(() => {
    if (!jobId) return;

    const pollStatus = async () => {
      try {
        const data = await getJobStatus(jobId);
        setStatus(data.status);
        
        // Update progress based on status
        let newProgress = 0;
        switch (data.status) {
          case 'started':
            newProgress = 5;
            break;
          case 'running_sadtalker':
            newProgress = 30;
            break;
          case 'sadtalker_completed':
            newProgress = 60;
            break;
          case 'running_animegan':
            newProgress = 80;
            break;
          case 'completed':
            newProgress = 100;
            break;
          case 'failed':
            newProgress = 0;
            break;
          default:
            newProgress = progress;
        }
        setProgress(newProgress);
        
        // Callback for status change
        if (onStatusChange) onStatusChange(data.status, newProgress);
        
        // Check if complete
        if (data.status === 'completed') {
          if (onComplete) onComplete(jobId);
          stopPolling();
        }
        
        // Check if failed
        if (data.status === 'failed') {
          if (onError) onError('Processing failed. Please try again.');
          stopPolling();
        }
      } catch (error) {
        console.error('Polling error:', error);
        if (onError) onError('Network error. Please check your connection.');
        stopPolling();
      }
    };

    // Start polling
    pollStatus(); // Call immediately
    intervalRef.current = setInterval(pollStatus, 10000); // Then every 10 seconds

    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [jobId]);

  const stopPolling = () => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
  };

  return { status, progress, stopPolling };
};