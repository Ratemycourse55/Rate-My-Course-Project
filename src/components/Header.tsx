'use client'

import React from "react";

const Header: React.FC = () => {
    // Refresh the page
    const refreshPage = () => {
        window.location.reload();
    };

    // Scroll to section by id
    const scrollToSection = (id: string) => {
        const el = document.getElementById(id);
        if (el) {
            el.scrollIntoView({ behavior: "smooth", block: "start" });
        }
    };

    return (
        <header id="header">
            <nav>
                <div className="logo" onClick={refreshPage} style={{ cursor: "pointer" }}>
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
                        <a href="#home" onClick={e => { e.preventDefault(); scrollToSection("home"); }}>Home</a>
                    </li>
                    <li>
                        <a href="#features" onClick={e => { e.preventDefault(); scrollToSection("features"); }}>Features</a>
                    </li>
                    <li>
                        <a href="#how-it-works" onClick={e => { e.preventDefault(); scrollToSection("how-it-works"); }}>How it Works</a>
                    </li>
                    <li>
                        <a href="#about" onClick={e => { e.preventDefault(); scrollToSection("about"); }}>About</a>
                    </li>
                    <li>
                        <a href="#contact" onClick={e => { e.preventDefault(); scrollToSection("contact"); }}>Contact</a>
                    </li>
                </ul>
                <div className="cta-buttons">
                    <a href="#" className="btn btn-secondary">Sign In</a>
                    <a href="#" className="btn btn-primary">Sign Up</a>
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