/*import { useState, useEffect } from 'react';

export const useTimeEstimate = (status, progress) => {
  const [timeRemaining, setTimeRemaining] = useState(null);
  const [startTime, setStartTime] = useState(null);

  useEffect(() => {
    if (status === 'started' && !startTime) {
      setStartTime(Date.now());
    }
  }, [status, startTime]);

  useEffect(() => {
    if (startTime && progress > 0 && progress < 100) {
      const elapsed = (Date.now() - startTime) / 1000 / 60; // minutes
      const totalEstimated = (elapsed / progress) * 100;
      const remaining = totalEstimated - elapsed;
      
      if (remaining > 0 && remaining < 180) { // Max 3 hours
        if (remaining < 60) {
          setTimeRemaining(`${Math.round(remaining)} minutes`);
        } else {
          const hours = Math.floor(remaining / 60);
          const mins = Math.round(remaining % 60);
          setTimeRemaining(`${hours} hour${hours > 1 ? 's' : ''} ${mins} min`);
        }
      } else {
        // Default times based on status
        if (status === 'running_sadtalker') setTimeRemaining('~60 minutes');
        else if (status === 'sadtalker_completed') setTimeRemaining('~7 minutes');
        else setTimeRemaining('calculating...');
      }
    }
  }, [progress, status, startTime]);

  return timeRemaining;
};*/