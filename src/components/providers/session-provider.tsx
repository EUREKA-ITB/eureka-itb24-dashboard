'use client';

import {
  SessionProvider as AuthProvider,
  type SessionProviderProps,
} from 'next-auth/react';
import React from 'react';

export const SessionProvider = (props: SessionProviderProps) => {
  return <AuthProvider {...props}>{props.children}</AuthProvider>;
};
