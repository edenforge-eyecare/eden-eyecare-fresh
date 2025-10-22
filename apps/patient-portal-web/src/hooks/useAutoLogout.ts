'use client';

import { useEffect, useRef, useState, useCallback } from 'react';
import { useRouter } from 'next/navigation';

interface UseAutoLogoutOptions {
  timeoutMinutes?: number; // Total timeout in minutes (default: 30)
  warningMinutes?: number; // Show warning this many minutes before timeout (default: 2)
  onWarning?: () => void;
  onLogout?: () => void;
}

export function useAutoLogout(options: UseAutoLogoutOptions = {}) {
  const {
    timeoutMinutes = 30,
    warningMinutes = 2,
    onWarning,
    onLogout,
  } = options;

  const router = useRouter();
  const [showWarning, setShowWarning] = useState(false);
  const [remainingSeconds, setRemainingSeconds] = useState(warningMinutes * 60);
  
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);
  const warningTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const countdownRef = useRef<NodeJS.Timeout | null>(null);
  const lastActivityRef = useRef<number>(Date.now());

  const clearAllTimers = useCallback(() => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    if (warningTimeoutRef.current) clearTimeout(warningTimeoutRef.current);
    if (countdownRef.current) clearInterval(countdownRef.current);
  }, []);

  const handleLogout = useCallback(() => {
    clearAllTimers();
    setShowWarning(false);
    
    // Clear session cookie
    document.cookie = 'session_token=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;';
    
    if (onLogout) {
      onLogout();
    }
    
    router.push('/auth');
  }, [clearAllTimers, onLogout, router]);

  const startCountdown = useCallback(() => {
    setRemainingSeconds(warningMinutes * 60);
    
    countdownRef.current = setInterval(() => {
      setRemainingSeconds((prev) => {
        if (prev <= 1) {
          handleLogout();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
  }, [warningMinutes, handleLogout]);

  const showWarningModal = useCallback(() => {
    setShowWarning(true);
    startCountdown();
    
    if (onWarning) {
      onWarning();
    }
  }, [startCountdown, onWarning]);

  const resetTimer = useCallback(() => {
    clearAllTimers();
    setShowWarning(false);
    lastActivityRef.current = Date.now();

    const timeoutMs = timeoutMinutes * 60 * 1000;
    const warningMs = (timeoutMinutes - warningMinutes) * 60 * 1000;

    // Set warning timer
    warningTimeoutRef.current = setTimeout(() => {
      showWarningModal();
    }, warningMs);

    // Set logout timer
    timeoutRef.current = setTimeout(() => {
      handleLogout();
    }, timeoutMs);
  }, [clearAllTimers, timeoutMinutes, warningMinutes, showWarningModal, handleLogout]);

  const extendSession = useCallback(() => {
    resetTimer();
  }, [resetTimer]);

  useEffect(() => {
    // Activity events to monitor
    const events = ['mousedown', 'keydown', 'scroll', 'touchstart', 'click'];

    const handleActivity = () => {
      const now = Date.now();
      const timeSinceLastActivity = now - lastActivityRef.current;

      // Only reset if more than 1 second has passed (debounce)
      if (timeSinceLastActivity > 1000 && !showWarning) {
        resetTimer();
      }
    };

    // Add event listeners
    events.forEach((event) => {
      window.addEventListener(event, handleActivity, { passive: true });
    });

    // Start initial timer
    resetTimer();

    // Cleanup
    return () => {
      clearAllTimers();
      events.forEach((event) => {
        window.removeEventListener(event, handleActivity);
      });
    };
  }, [resetTimer, clearAllTimers, showWarning]);

  return {
    showWarning,
    remainingSeconds,
    extendSession,
    logout: handleLogout,
  };
}
