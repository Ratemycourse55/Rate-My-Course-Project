import React from 'react';
import './style.css';
import LoginContainer from '@/components/client/LoginContainer';
import Link from 'next/link';

const LoginPage: React.FC = () => {
    
    return (
        <div>
            <div className="background-animation">
                <div className="floating-particles">
                    <div className="particle"></div>
                    <div className="particle"></div>
                    <div className="particle"></div>
                    <div className="particle"></div>
                    <div className="particle"></div>
                    <div className="particle"></div>
                    <div className="particle"></div>
                    <div className="particle"></div>
                    <div className="particle"></div>
                    <div className="particle"></div>
                    <div className="particle"></div>
                    <div className="particle"></div>
                </div>

                <div className="geometric-bg">
                    <div className="geometric-shape shape-1"></div>
                    <div className="geometric-shape shape-2"></div>
                    <div className="geometric-shape shape-3"></div>
                    <div className="geometric-shape shape-4"></div>
                    <div className="geometric-shape shape-5"></div>
                    <div className="geometric-shape shape-6"></div>
                </div>

                <div className="animated-grid"></div>

                <div className="floating-icons">
                    <div className="floating-icon icon-1">🔐</div>
                    <div className="floating-icon icon-2">👤</div>
                    <div className="floating-icon icon-3">📧</div>
                    <div className="floating-icon icon-4">🎓</div>
                    <div className="floating-icon icon-5">⭐</div>
                    <div className="floating-icon icon-6">📚</div>
                </div>

                <div className="floating-shape"></div>
                <div className="floating-shape"></div>
                <div className="floating-shape"></div>
                <div className="floating-shape"></div>
                <div className="floating-shape"></div>
                <div className="floating-shape"></div>
            </div>
            <div className="login-container">
                <div className="login-header">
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
                    <h1 className="login-title">Welcome Back</h1>
                    <p className="login-subtitle">Sign in to access your course reviews and recommendations</p>
                </div>
                <LoginContainer />
                <div className="divider">
                    <span className="divider-text">or continue with</span>
                </div>
                <div className="social-login">
                    <a href="#" className="social-btn google">
                        <svg width="18" height="18" viewBox="0 0 24 24">
                            <path fill="#4285f4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                            <path fill="#34a853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                            <path fill="#fbbc05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                            <path fill="#ea4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
                        </svg>
                        Google
                    </a>
                    <a href="#" className="social-btn microsoft">
                        <svg width="18" height="18" viewBox="0 0 24 24">
                            <path fill="#0078d4" d="M11.4 24H0V12.6h11.4V24zM24 24H12.6V12.6H24V24zM11.4 11.4H0V0h11.4v11.4zM24 11.4H12.6V0H24v11.4z"/>
                        </svg>
                        Microsoft
                    </a>
                </div>
                <div className="signup-section">
                    <p className="signup-text">
                        Don't have an account? 
                        <Link href="/signup" className="signup-link">Sign up here</Link>
                    </p>
                </div>
            </div>
        </div>
    );
};

export default LoginPage;