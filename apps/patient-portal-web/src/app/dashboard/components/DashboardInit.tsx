'use client';

import { useEffect } from 'react';
import { initializeStorage } from '../../../../lib/localStorage';

export default function DashboardInit() {
  useEffect(() => {
    initializeStorage();
  }, []);

  return null;
}
