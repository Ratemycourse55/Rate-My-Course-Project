'use client';

import { redirect } from 'next/navigation'
import { useEffect } from "react";

const LogoutPage =  () => {
    useEffect(() => {
        setTimeout(() => redirect("/"), 2000);
    }, []);
  return <div>You have logged out... redirecting in a sec.</div>;
};

export default LogoutPage;