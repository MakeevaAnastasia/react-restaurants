'use client';

// import { ReactNode } from 'react';
import { StoreProvider } from '@/app/providers/StoreProvider';
import { QueryClientProvider } from '@tanstack/react-query';
import { ReactQueryDevtools } from '@tanstack/react-query-devtools';
import { queryClient } from '@/shared/config/queryClient';

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <StoreProvider>
      <QueryClientProvider client={queryClient}>
        {children}
        <ReactQueryDevtools initialIsOpen={false} />
      </QueryClientProvider>
    </StoreProvider>
  );
}