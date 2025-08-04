'use client';

import { ReactNode } from 'react';
import { ShoppingProvider } from '@/context/ShoppingContext';

interface ClientProvidersProps {
  children: ReactNode;
}

export default function ClientProviders({ children }: ClientProvidersProps) {
  return (
    <ShoppingProvider>
      {children}
    </ShoppingProvider>
  );
}
