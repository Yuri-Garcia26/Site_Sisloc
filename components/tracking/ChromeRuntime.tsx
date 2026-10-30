'use client';

import { useEffect } from 'react';
import { initChrome } from '@/lib/chrome-behavior';

export function ChromeRuntime() {
  useEffect(() => initChrome(), []);
  return null;
}
