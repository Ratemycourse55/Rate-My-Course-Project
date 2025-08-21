import React from 'react';
import './style.css';
import Link from 'next/link';
import SignUpContainer from '@/components/client/SignUpContainer';

const SignUpPage: React.FC = () => {
    return (
        <div >
             <div className="background-animation">
                <div className="floating-shape"></div>
                <div className="floating-shape"></div>
                <div className="floating-shape"></div>
                <div className="floating-shape"></div>
            </div>
            <div className="signup-container">
                <div className="signup-header">
                    <div className="logo">
                        <svg width="32" height="32" viewBox="0 0 32 32">
                            <defs>
                                <linearGradient id="logoGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                                    <stop offset="0%" stopColor="#06c" stopOpacity="1" />
                                    <stop offset="100%" stopColor="#004499" stopOpacity="1" />
                                </linearGradient>
                            </defs>
                            <rect x="4" y="8" width="20" height="16" rx="2" fill="url(#logoGradient)" opacity="0.9"/>
                            <rect x="6" y="10" width="16" height="12" rx="1" fill="white" opacity="0.95"/>
                            <g transform="translate(8, 12)">
                                <polygon points="4,1 5.5,4.5 9,4.5 6.5,7 7.5,10.5 4,8.5 0.5,10.5 1.5,7 -1,4.5 2.5,4.5" fill="#06c" opacity="0.8"/>
                                <polygon points="12,3 13,5.5 15.5,5.5 13.5,7.5 14,10 12,8.5 10,10 10.5,7.5 8.5,5.5 11,5.5" fill="#06c" opacity="0.6"/>
                            </g>
                            <rect x="4" y="8" width="20" height="4" rx="2" fill="url(#logoGradient)" opacity="0.3"/>
                        </svg>
                        RateMyCourse
                    </div>
                    <h1 className="signup-title">Create Your Account</h1>
                    <p className="signup-subtitle">Join thousands of students making informed course decisions</p>
                </div>
                <SignUpContainer />
                <div className="divider">
                    <span className="divider-text"></span>
                </div>
                <div className="signin-section">
                    <p className="signin-text">
                        Already have an account? 
                        <Link href="/login" className="signin-link">Sign in here</Link>
                    </p>
                </div>
            </div>
        </div>
    );
}

export default SignUpPage;