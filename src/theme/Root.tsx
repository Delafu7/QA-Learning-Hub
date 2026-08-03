import React, { type ReactNode } from 'react';
import { ProgressProvider } from '@site/src/components/ProgressContext';

// Wraps the entire app so milestone progress (persisted to localStorage) is
// available from any page without every doc having to set up its own provider.
export default function Root({ children }: { children: ReactNode }): React.ReactElement {
  return <ProgressProvider>{children}</ProgressProvider>;
}
