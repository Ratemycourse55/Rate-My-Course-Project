'use client'

import React from 'react';
import Link from 'next/link'

import { SearchResultModal } from '@/components/server/SearchResultModal';
import { fetchCourseRatingSummary } from '@/lib/api';
import { CourseRatingSummary } from '@/type/dto';
import { CourseSummaryCard } from '@/components/server/CourseSummaryCard';

const LandingPage: React.FC = () => {
  const [showModal, setShowModal] = React.useState(false);
  const [searchInput, setSearchInput] = React.useState('');
  const [isLoading, setIsLoading] = React.useState(false);
  const [hasSearchResults, setHasSearchResults] = React.useState(false);
  const [searchResults, setSearchResults] = React.useState<CourseRatingSummary[]>([]);

  // Scroll to section by id
  const scrollToSection = (id: string) => {
      const el = document.getElementById(id);
      if (el) {
          el.scrollIntoView({ behavior: "smooth", block: "start" });
      }
  };

  // Header scroll effect
  React.useEffect(() => {
    const handleScroll = () => {
      const header = document.getElementById('header');
      if (header) {
        if (window.scrollY > 100) {
          header.style.background = 'rgba(251, 251, 253, 0.8)';
          header.style.backdropFilter = 'saturate(180%) blur(20px)';
        } else {
          header.style.background = 'rgba(251, 251, 253, 0.8)';
          header.style.backdropFilter = 'saturate(180%) blur(20px)';
        }
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Mobile menu toggle
  React.useEffect(() => {
    const mobileMenu = document.querySelector('.mobile-menu');
    const navLinks = document.querySelector('.nav-links');

    const toggleNavLinks = () => {
      if (navLinks && navLinks instanceof HTMLElement) {
        navLinks.style.display = navLinks.style.display === 'flex' ? 'none' : 'flex';
      }
    };

    if (mobileMenu) {
      mobileMenu.addEventListener('click', toggleNavLinks);
      return () => mobileMenu.removeEventListener('click', toggleNavLinks);
    }
    return;
  }, []);

  // Animation on scroll observer
  React.useEffect(() => {
    const observerOptions = {
      threshold: 0.1,
      rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function (entries) {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          (entry.target as HTMLElement).style.animation = 'fadeInUp 0.6s ease forwards';
        }
      });
    }, observerOptions);

    const cards = document.querySelectorAll('.feature-card, .step-card');
    cards.forEach(card => observer.observe(card));

    return () => {
      cards.forEach(card => observer.unobserve(card));
      observer.disconnect();
    };
  }, []);

  // Button hover effects
  const handleBtnMouseEnter = (e: React.MouseEvent<HTMLAnchorElement | HTMLButtonElement>) => {
    const target = e.currentTarget as HTMLElement;
    target.style.transform = 'translateY(-2px) scale(1.02)';
    target.style.transition = 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)';
  };

  const handleBtnMouseLeave = (e: React.MouseEvent<HTMLAnchorElement | HTMLButtonElement>) => {
    const target = e.currentTarget as HTMLElement;
    target.style.transform = 'translateY(0) scale(1)';
  };

  // Attach hover handlers to all .btn elements after mount
  React.useEffect(() => {
    const btns = document.querySelectorAll('.btn');
    btns.forEach(btn => {
      btn.addEventListener('mouseenter', (e) => handleBtnMouseEnter(e as unknown as React.MouseEvent<HTMLAnchorElement | HTMLButtonElement>));
      btn.addEventListener('mouseleave', (e) => handleBtnMouseLeave(e as unknown as React.MouseEvent<HTMLAnchorElement | HTMLButtonElement>));
    });
    return () => {
      btns.forEach(btn => {
        btn.removeEventListener('mouseenter', (e) => handleBtnMouseEnter(e as unknown as React.MouseEvent<HTMLAnchorElement | HTMLButtonElement>));
        btn.removeEventListener('mouseleave', (e) => handleBtnMouseLeave(e as unknown as React.MouseEvent<HTMLAnchorElement | HTMLButtonElement>));
      });
    };
  }, []);

  // Handle Enter key press in search input to trigger search button click
  React.useEffect(() => {
    const searchInput = document.querySelector('.search-input');
    const searchBtn = document.querySelector('.search-btn');
    if (!searchInput || !searchBtn) return;

    const handleKeyPress = (e: Event) => {
      const event = e as KeyboardEvent;
      if (event.key === 'Enter') {
        (searchBtn as HTMLElement).click();
      }
    };

    searchInput.addEventListener('keydown', handleKeyPress);
    return () => {
      searchInput.removeEventListener('keydown', handleKeyPress);
    };
  }, []);

  // On search course summary
  const onSearchClick = async () => {
    setIsLoading(true);
    if (!searchInput) {
      setHasSearchResults(false);
      setShowModal(true);
      setIsLoading(false);
      return;
    }
    const results = await fetchCourseRatingSummary(searchInput);
    setSearchResults(results);
    setIsLoading(false);
    setHasSearchResults(results.length > 0);
    setShowModal(true);
  };
  
  // Update search button and box style when isLoading changes
  React.useEffect(() => {
    const searchBtn = document.querySelector('.search-btn') as HTMLElement | null;
    const searchBox = document.querySelector('.search-box') as HTMLElement | null;
    if (!searchBtn || !searchBox) return;

    if (isLoading) {
      searchBtn.innerHTML = '<span class="loading"></span> Searching...';
      searchBtn.style.background = 'linear-gradient(135deg, #004499 0%, #003366 100%)';
      searchBox.style.animation = 'pulse 1.5s infinite';
    } else {
      searchBtn.innerHTML = `
        <svg width="16" height="16" viewBox="0 0 16 16" style="margin-right: 4px; vertical-align: middle;">
          <path d="M11.742 10.344a6.5 6.5 0 1 0-1.397 1.398h-.001c.03.04.062.078.098.115l3.85 3.85a1 1 0 0 0 1.415-1.414l-3.85-3.85a1.007 1.007 0 0 0-.115-.1zM12 6.5a5.5 5.5 0 1 1-11 0 5.5 5.5 0 0 1 11 0z" fill="currentColor"/>
        </svg>
        Search
      `;
      searchBtn.style.background = '';
      searchBox.style.animation = '';
    }
  }, [isLoading]);

  return (
    <div>
      <section className="hero" id="home">
        <div className="hero-content">
          <h1>Find the Perfect Course</h1>
          <p>Make informed decisions with real student reviews and ratings from thousands of courses</p>
          
          <div className="search-container">
            <div className="search-box">
              <input
                type="text"
                className="search-input"
                placeholder="Search courses from Rutgers & MIT (e.g., CS439, 6.006, Computer Science)..."
                value={searchInput}
                onChange={(e) => setSearchInput(e.target.value)}
              />
              <button className="search-btn" onClick={onSearchClick}>
                <svg width="16" height="16" viewBox="0 0 16 16" style={{ marginRight: 4, verticalAlign: 'middle' }}>
                  <path d="M11.742 10.344a6.5 6.5 0 1 0-1.397 1.398h-.001c.03.04.062.078.098.115l3.85 3.85a1 1 0 0 0 1.415-1.414l-3.85-3.85a1.007 1.007 0 0 0-.115-.1zM12 6.5a5.5 5.5 0 1 1-11 0 5.5 5.5 0 0 1 11 0z" fill="currentColor"/>
                </svg>
                Search
              </button>
            </div>
          </div>

          <div style={{ marginTop: '2rem' }}>
            <a className="btn btn-primary" style={{ marginRight: '1rem' }} onClick={e => { e.preventDefault(); scrollToSection("features"); }}>
              Explore Features
            </a>
            <Link href="/search" className="btn btn-secondary">
              Write a Review
            </Link>
          </div>
        </div>
      </section>
      <section className="stats">
          <div className="container">
              <div className="stats-grid">
                  <div className="stat-item">
                      <h3>50K+</h3>
                      <p>Course Reviews</p>
                  </div>
                  <div className="stat-item">
                      <h3>15K+</h3>
                      <p>Courses Listed</p>
                  </div>
                  <div className="stat-item">
                      <h3>500+</h3>
                      <p>Universities</p>
                  </div>
                  <div className="stat-item">
                      <h3>25K+</h3>
                      <p>Active Students</p>
                  </div>
              </div>
          </div>
      </section>
      <section className="features" id="features">
          <div className="container">
              <h2 className="section-title">Why Choose RateMyCourse?</h2>
              <div className="features-grid">
                  <div className="feature-card">
                      <div className="feature-icon">
                          <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                              <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
                          </svg>
                      </div>
                      <h3>Comprehensive Reviews</h3>
                      <p>Read detailed reviews covering course quality, difficulty, workload, and instructor effectiveness from real students.</p>
                  </div>
                  <div className="feature-card">
                      <div className="feature-icon">
                          <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                              <path d="M15.5 14h-.79l-.28-.27C15.41 12.59 16 11.11 16 9.5 16 5.91 13.09 3 9.5 3S3 5.91 3 9.5 5.91 16 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z"/>
                          </svg>
                      </div>
                      <h3>Advanced Search</h3>
                      <p>Find courses by name, code, instructor, university, department, or rating. Filter by difficulty, semester, and more.</p>
                  </div>
                  <div className="feature-card">
                      <div className="feature-icon">
                          <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                              <path d="M3 13h8V3H3v10zm0 8h8v-6H3v6zm10 0h8V11h-8v10zm0-18v6h8V3h-8z"/>
                          </svg>
                      </div>
                      <h3>Smart Analytics</h3>
                      <p>View rating trends, course popularity, grade distributions, and compare similar courses across different institutions.</p>
                  </div>
                  <div className="feature-card">
                      <div className="feature-icon">
                          <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                              <path d="M18 8h-1V6c0-2.76-2.24-5-5-5S7 3.24 7 6v2H6c-1.1 0-2 .9-2 2v10c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V10c0-1.1-.9-2-2-2zm-6 9c-1.1 0-2-.9-2-2s.9-2 2-2 2 .9 2 2-.9 2-2 2zm3.1-9H8.9V6c0-1.71 1.39-3.1 3.1-3.1 1.71 0 3.1 1.39 3.1 3.1v2z"/>
                          </svg>
                      </div>
                      <h3>Anonymous & Safe</h3>
                      <p>Share your honest opinions anonymously with our secure platform and robust content moderation system.</p>
                  </div>
                  <div className="feature-card">
                      <div className="feature-icon">
                          <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                              <path d="M17 1H7c-1.1 0-2 .9-2 2v18c0 1.1.9 2 2 2h10c1.1 0 2-.9 2-2V3c0-1.1-.9-2-2-2zm-5 20c-.83 0-1.5-.67-1.5-1.5s.67-1.5 1.5-1.5 1.5.67 1.5 1.5-.67 1.5-1.5 1.5zm5-4H7V4h10v13z"/>
                          </svg>
                      </div>
                      <h3>Mobile Optimized</h3>
                      <p>Access reviews on-the-go with our responsive design and mobile app. Perfect for course registration periods.</p>
                  </div>
                  <div className="feature-card">
                      <div className="feature-icon">
                          <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                              <path d="M16 4c0-1.11.89-2 2-2s2 .89 2 2-.89 2-2 2-2-.89-2-2zm4 18v-6h2.5l-2.54-7.63c-.34-1.02-1.28-1.74-2.46-1.74H16c-1.18 0-2.12.72-2.46 1.74L11 16h2.5v6H16zm-9.5-6.5c.83 0 1.5-.67 1.5-1.5s-.67-1.5-1.5-1.5S9 13.17 9 14s.67 1.5 1.5 1.5zM5.5 6c1.11 0 2-.89 2-2s-.89-2-2-2-2 .89-2 2 .89 2 2 2zm2 16v-6H10l-2.54-7.63c-.34-1.02-1.28-1.74-2.46-1.74s-2.12.72-2.46 1.74L0 16h2.5v6H5z"/>
                          </svg>
                      </div>
                      <h3>Community Driven</h3>
                      <p>Join a community of students helping each other make better academic decisions through shared experiences.</p>
                  </div>
              </div>
          </div>
      </section>
      <section className="how-it-works" id="how-it-works">
          <div className="container">
              <h2 className="section-title">How It Works</h2>
              <div className="steps-grid">
                  <div className="step-card">
                      <div className="step-number">1</div>
                      <h3>Search Courses</h3>
                      <p>Use our powerful search to find courses by name, instructor, university, or department. Filter by your preferences.</p>
                  </div>
                  <div className="step-card">
                      <div className="step-number">2</div>
                      <h3>Read Reviews</h3>
                      <p>Browse authentic student reviews covering course quality, difficulty, workload, and instructor teaching style.</p>
                  </div>
                  <div className="step-card">
                      <div className="step-number">3</div>
                      <h3>Make Decisions</h3>
                      <p>Use the insights to choose courses that match your learning style, schedule, and academic goals.</p>
                  </div>
                  <div className="step-card">
                      <div className="step-number">4</div>
                      <h3>Share Experience</h3>
                      <p>After completing a course, share your experience to help future students make informed decisions.</p>
                  </div>
              </div>
          </div>
      </section>
      <section className="cta-section">
          <div className="container">
              <h2>Ready to Make Better Academic Choices?</h2>
              <p>Join thousands of students who are already using RateMyCourse to excel in their academic journey</p>
              <div>
                  <a href="#" className="btn btn-primary" style={{ marginRight: '1rem', background: '#06c' }}>Get Started Free</a>
                  <a href="#" className="btn btn-secondary" style={{ color: '#f5f5f7', borderColor: '#a1a1a6' }}>Browse Courses</a>
              </div>
          </div>
      </section>
      <SearchResultModal open={showModal} onClose={() => setShowModal(false)}>
          {hasSearchResults && (
            <>
              <div style={{ marginBottom: '1.5rem' }}>
                <p style={{ color: '#86868b', fontSize: '0.875rem' }}>
                  Found {searchResults.length} course{searchResults.length !== 1 ? 's' : ''} matching "{searchInput}"
                </p>
              </div>
              {searchResults.map((course) => {
                return <CourseSummaryCard key={course.id} course={course} />;
              })}
            </>
          )}
          {!hasSearchResults && 
            <div style={{ textAlign: 'center', padding: '3rem' }}>
                <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>🔍</div>
                <h3 style={{ color: '#1d1d1f', marginBottom: '0.5rem' }}>No courses found</h3>
                <p style={{ color: '#86868b' }}>Try searching for course codes like "CS111", "6.006" or department names like "Computer Science", "MIT"</p>
            </div>
          }
      </SearchResultModal>
    </div>
  );
};

export default LandingPage;
