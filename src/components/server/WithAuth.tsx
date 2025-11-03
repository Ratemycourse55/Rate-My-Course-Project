import React from 'react';
import { redirect } from 'next/navigation';
import { supabaseServer } from '@/lib/supabase/server';

const withAuth = (WrappedComponent: React.FC<{ params: Promise<{ course: string }> }>) => {
  return async (props: { params: Promise<{ course: string }> }) => {
    let isAuthenticated = false;
    const authClient = await supabaseServer();
    const { data: { user }, error } = await authClient.auth.getUser();
    if (user) {
      isAuthenticated = true;
    }
    if (!isAuthenticated) {
      redirect('/login');
    }

    return <WrappedComponent {...props} />;
  };
};

export default withAuth;