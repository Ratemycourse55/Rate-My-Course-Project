'use client';

import React from "react";
import Link from 'next/link'
import { redirect } from 'next/navigation'
import { supabaseClient } from '@/lib/supabase/client';

const Header: React.FC = () => {
    const [user, setUser] = React.useState<any>(null);

    React.useEffect(() => {
        const fetchUser = async () => {
            const { data: { session }, error } = await supabaseClient.auth.getSession();
            if (session && session.user) {
                setUser(session.user.user_metadata);
            }
        };
        fetchUser();
    }, []);

    const onSignOut = async () => {
        const { error } = await supabaseClient.auth.signOut()
        setUser(null);
         if (error) {
            console.error("Error signing out:", error)
            redirect('/error');
        }
        redirect('/logout');
    }

    return (
        <header id="header">
            <nav>
                <div className="logo" style={{ cursor: "pointer" }}>
                    <svg width="32" height="32" viewBox="0 0 32 32" style={{ marginRight: 8, verticalAlign: "middle" }}>
                        <defs>
                            <linearGradient id="logoGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                                <stop offset="0%" style={{ stopColor: "#06c", stopOpacity: 1 }} />
                                <stop offset="100%" style={{ stopColor: "#004499", stopOpacity: 1 }} />
                            </linearGradient>
                        </defs>
                        {/* Book base */}
                        <rect x="4" y="8" width="20" height="16" rx="2" fill="url(#logoGradient)" opacity="0.9" />
                        {/* Book pages */}
                        <rect x="6" y="10" width="16" height="12" rx="1" fill="white" opacity="0.95" />
                        {/* Star rating */}
                        <g transform="translate(8, 12)">
                            <polygon points="4,1 5.5,4.5 9,4.5 6.5,7 7.5,10.5 4,8.5 0.5,10.5 1.5,7 -1,4.5 2.5,4.5" fill="#06c" opacity="0.8" />
                            <polygon points="12,3 13,5.5 15.5,5.5 13.5,7.5 14,10 12,8.5 10,10 10.5,7.5 8.5,5.5 11,5.5" fill="#06c" opacity="0.6" />
                        </g>
                        {/* Highlight effect */}
                        <rect x="4" y="8" width="20" height="4" rx="2" fill="url(#logoGradient)" opacity="0.3" />
                    </svg>
                    RateMyCourse
                </div>
                <ul className="nav-links">
                    <li>
                        <Link href="/#home">Home</Link>
                    </li>
                    <li>
                       <Link href="/#features">Features</Link>
                    </li>
                    <li>
                       <Link href="/#how-it-works">How it Works</Link>
                    </li>
                    <li>
                       <Link href="/#about">About</Link>
                    </li>
                    <li>
                       <Link href="/#contact">Contact</Link>
                    </li>
                </ul>
                <div className="cta-buttons">
                    {user && (
                        <>
                            <div className="avatar">
                                {user.first_name[0].toUpperCase()}
                                {user.last_name[0].toUpperCase()}
                            </div>
                            <button className="btn btn-secondary" onClick={onSignOut}>Sign Out</button>
                        </>
                    )}
                    {!user && (
                        <>
                            <Link href="/login" className="btn btn-secondary">Sign In</Link>
                            <Link href="/signup" className="btn btn-primary">Sign Up</Link>
                        </>
                    )}
                </div>
                <div className="mobile-menu">
                    <span></span>
                    <span></span>
                    <span></span>
                </div>
            </nav>
        </header>
    );
};

export default Header;