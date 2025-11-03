import React from 'react';
import Link from 'next/link'
import {fetchCourseSummary, fetchCourseReviews } from '@/lib/api';
import { CourseRatingSummary, CourseReview } from '@/type/dto';
import './style.css';

const CoursePage: React.FC<{ params: Promise<{ course: string }> }> = async ({ params }) => {
  const { course } = await params;

  const [courseSummary, courseReviews]: [CourseRatingSummary, CourseReview[]] = await Promise.all([
    fetchCourseSummary(Number(course)),
    fetchCourseReviews(Number(course)),
  ]);

  return (
   <div className="main-container">
        <div className="course-header">
            <div className="course-title">
                <div className="course-info">
                    <h1>{courseSummary.course_code} - {courseSummary.course_name}</h1>
                    <div className="course-meta">
                        <span className="university-badge">{courseSummary.short_name}</span>
                        <span className="course-details">{courseSummary.department} • {courseSummary.credits} Credits</span>
                    </div>
                    <p style={{ color: '#86868b', marginTop: '0.5rem' }}>{courseSummary.description}</p>
                </div>
                <div className="overall-rating">
                    <div className="rating-circle">{courseSummary.overall_rating}</div>
                    <div className="rating-label">Overall Rating</div>
                    <div style={{ marginTop: '0.5rem', fontSize: '0.75rem', color: '#86868b' }}>Based on {courseSummary.total_reviews} reviews</div>
                </div>
            </div>
        </div>
        <div className="main-content">
            <div className="write-review">
                <div className="write-review-header">
                    <h2>Share Your Experience</h2>
                    <Link href={`/search/${course}/review`}><button className="btn btn-primary">Write a Review</button></Link>
                </div>
            </div>
            <div className="reviews-section">
                <div className="reviews-header">
                    <h2 className="reviews-title">Student Reviews ({courseSummary.total_reviews})</h2>
                    <select className="filter-dropdown">
                        <option>Most Recent</option>
                        <option>Highest Rated</option>
                        <option>Lowest Rated</option>
                        <option>Most Helpful</option>
                    </select>
                </div>
                {courseReviews.map((review: CourseReview) => (
                    <div key={review.id} className="review-card">
                        <div className="review-header">
                            <div className="reviewer-info">
                                <div className="reviewer-avatar">A</div>
                                <div className="reviewer-details">
                                    <h4>Anonymous Student</h4>
                                    <div className="review-date">2 weeks ago</div>
                                </div>
                            </div>
                        </div>

                        <div className="review-ratings">
                            <div className="rating-mini">
                                <div className="rating-mini-label">Easiness</div>
                                <div className="rating-mini-score">{review.easiness_rating}/5</div>
                            </div>
                            <div className="rating-mini">
                                <div className="rating-mini-label">Coursework</div>
                                <div className="rating-mini-score">5/5</div>
                            </div>
                            <div className="rating-mini">
                                <div className="rating-mini-label">Usefulness</div>
                                <div className="rating-mini-score">{review.usefulness_rating}/5</div>
                            </div>
                            <div className="rating-mini">
                                <div className="rating-mini-label">Satisfaction</div>
                                <div className="rating-mini-score">5/5</div>
                            </div>
                        </div>

                        <div className="review-ratings" style={{ marginBottom: '1.5rem' }}>
                            <div className="rating-mini">
                                <div className="rating-mini-label">Teaching</div>
                                <div className="rating-mini-score">4/5</div>
                            </div>
                            <div className="rating-mini">
                                <div className="rating-mini-label">Career Prep</div>
                                <div className="rating-mini-score">5/5</div>
                            </div>
                            <div className="rating-mini">
                                <div className="rating-mini-label">Diversity</div>
                                <div className="rating-mini-score">4/5</div>
                            </div>
                            <div className="rating-mini">
                                <div className="rating-mini-label">Overall</div>
                                <div className="rating-mini-score">{review.overall_rating}/5</div>
                            </div>
                        </div>

                        <div className="review-content">
                            <h5>Best Part:</h5>
                            <p className="review-text">{review.best_part}</p>

                            <h5>Worst Part:</h5>
                            <p className="review-text">{review.worst_part}</p>
                        </div>

                        <div className="review-actions">
                            <button className="helpful-btn">👍 Helpful</button>
                            <span className="helpful-count">24 found this helpful</span>
                        </div>
                    </div>
                ))} 
            </div>  
        </div>
        <div className="sidebar">
            <div className="rating-breakdown">
                <h3 className="breakdown-title">Rating Breakdown</h3>

                <div className="rating-item">
                    <div className="rating-info">
                        <div className="rating-name">Easiness</div>
                        <div className="rating-description">How easy is this course?</div>
                    </div>
                    <div className="rating-score">
                        <div className="score-number">{courseSummary.easiness_rating}</div>
                        <div className="rating-bar">
                            <div className="rating-fill" style={{ width: '76%' }}></div>
                        </div>
                    </div>
                </div>

                <div className="rating-item">
                    <div className="rating-info">
                        <div className="rating-name">Coursework</div>
                        <div className="rating-description">Quality of assignments</div>
                    </div>
                    <div className="rating-score">
                        <div className="score-number">4.5</div>
                        <div className="rating-bar">
                            <div className="rating-fill" style={{ width: '90%' }}></div>
                        </div>
                    </div>
                </div>

                <div className="rating-item">
                    <div className="rating-info">
                        <div className="rating-name">Usefulness</div>
                        <div className="rating-description">How useful for career?</div>
                    </div>
                    <div className="rating-score">
                        <div className="score-number">4.7</div>
                        <div className="rating-bar">
                            <div className="rating-fill" style={{ width: '94%' }}></div>
                        </div>
                    </div>
                </div>

                <div className="rating-item">
                    <div className="rating-info">
                        <div className="rating-name">Overall Satisfaction</div>
                        <div className="rating-description">How happy are you with course?</div>
                    </div>
                    <div className="rating-score">
                        <div className="score-number">4.3</div>
                        <div className="rating-bar">
                            <div className="rating-fill" style={{ width: '86%' }}></div>
                        </div>
                    </div>
                </div>

                <div className="rating-item">
                    <div className="rating-info">
                        <div className="rating-name">Teaching Quality</div>
                        <div className="rating-description">Are instructors effective?</div>
                    </div>
                    <div className="rating-score">
                        <div className="score-number">4.1</div>
                        <div className="rating-bar">
                            <div className="rating-fill" style={{ width: '82%' }}></div>
                        </div>
                    </div>
                </div>

                <div className="rating-item">
                    <div className="rating-info">
                        <div className="rating-name">Career Preparation</div>
                        <div className="rating-description">Prepares you for future?</div>
                    </div>
                    <div className="rating-score">
                        <div className="score-number">4.6</div>
                        <div className="rating-bar">
                            <div className="rating-fill" style={{ width: '92%' }}></div>
                        </div>
                    </div>
                </div>

                <div className="rating-item">
                    <div className="rating-info">
                        <div className="rating-name">Diversity & Inclusion</div>
                        <div className="rating-description">Welcoming to all students?</div>
                    </div>
                    <div className="rating-score">
                        <div className="score-number">4.0</div>
                        <div className="rating-bar">
                            <div className="rating-fill" style={{ width: '80%' }}></div>
                        </div>
                    </div>
                </div>

                <div style={{ marginTop: '2rem', paddingTop: '1.5rem', borderTop: '1px solid rgba(0, 0, 0, 0.1)' }}>
                    <h4 style={{ marginBottom: '1rem', color: '#1d1d1f' }}>Quick Stats</h4>
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', fontSize: '0.875rem' }}>
                        <div>
                            <div style={{ color: '#86868b' }}>Total Reviews</div>
                            <div style={{ fontWeight: 600, color: '#06c' }}>{courseSummary.total_reviews}</div>
                        </div>
                        <div>
                            <div style={{ color: '#86868b' }}>Would Take Again</div>
                             <div style={{ fontWeight: 600, color: '#06c' }}>
                                {`${Math.round(
                                    (courseReviews.filter(r => r.would_recommend).length / (courseReviews.length)) * 100
                                )}%`}
                            </div>
                        </div>
                        <div>
                            <div style={{ color: '#86868b' }}>Average Grade</div>
                            <div style={{ fontWeight: 600, color: '#06c' }}>B+</div>
                        </div>
                        <div>
                            <div style={{ color: '#86868b' }}>Attendance</div>
                            <div style={{ fontWeight: 600, color: '#06c' }}>Required</div>
                        </div>
                    </div>
                </div>
            </div>
    
            <div style={{
                background: 'white',
                borderRadius: '18px',
                padding: '2rem',
                marginTop: '2rem',
                boxShadow: '0 4px 20px rgba(0, 0, 0, 0.08)',
                border: '1px solid rgba(0, 0, 0, 0.05)'
            }}>
                <h3 style={{
                    fontSize: '1.25rem',
                    fontWeight: 600,
                    marginBottom: '1.5rem',
                    color: '#1d1d1f'
                }}>Course Information</h3>
                
                <div>
                    <div style={{ marginBottom: '1rem' }}>
                        <div style={{ fontWeight: 500, color: '#1d1d1f', marginBottom: '0.25rem' }}>Prerequisites</div>
                        <div style={{ fontSize: '0.875rem', color: '#86868b' }}>CS111, CS112, MATH135</div>
                    </div>
                    
                    <div style={{ marginBottom: '1rem' }}>
                        <div style={{ fontWeight: 500, color: '#1d1d1f', marginBottom: '0.25rem' }}>Instructor</div>
                        <div style={{ fontSize: '0.875rem', color: '#86868b' }}>Dr. Sarah Johnson</div>
                    </div>
                    
                    <div style={{ marginBottom: '1rem' }}>
                        <div style={{ fontWeight: 500, color: '#1d1d1f', marginBottom: '0.25rem' }}>Textbook</div>
                        <div style={{ fontSize: '0.875rem', color: '#86868b' }}>Python for Data Analysis (Optional)</div>
                    </div>
                    
                    <div style={{ marginBottom: '1rem' }}>
                        <div style={{ fontWeight: 500, color: '#1d1d1f', marginBottom: '0.25rem' }}>Grading</div>
                        <div style={{ fontSize: '0.875rem', color: '#86868b' }}>
                            Projects (40%)<br />
                            Midterm (25%)<br />
                            Final (25%)<br />
                            Participation (10%)
                        </div>
                    </div>
                </div>
            </div>

            <div style={{
                background: 'white',
                borderRadius: '18px',
                padding: '2rem',
                marginTop: '2rem',
                boxShadow: '0 4px 20px rgba(0, 0, 0, 0.08)',
                border: '1px solid rgba(0, 0, 0, 0.05)'
            }}>
                <h3 style={{
                    fontSize: '1.25rem',
                    fontWeight: 600,
                    marginBottom: '1.5rem',
                    color: '#1d1d1f'
                }}>Related Courses</h3>
                
                <div>
                    <div style={{
                        padding: '1rem',
                        background: '#f5f5f7',
                        borderRadius: '8px',
                        marginBottom: '1rem'
                    }}>
                        <div style={{ fontWeight: 500, color: '#06c', marginBottom: '0.25rem' }}>CS445 - Machine Learning</div>
                        <div style={{ fontSize: '0.875rem', color: '#86868b' }}>Rating: 4.3/5</div>
                    </div>
                    
                    <div style={{
                        padding: '1rem',
                        background: '#f5f5f7',
                        borderRadius: '8px',
                        marginBottom: '1rem'
                    }}>
                        <div style={{ fontWeight: 500, color: '#06c', marginBottom: '0.25rem' }}>CS336 - Database Systems</div>
                        <div style={{ fontSize: '0.875rem', color: '#86868b' }}>Rating: 4.0/5</div>
                    </div>
                    
                    <div style={{
                        padding: '1rem',
                        background: '#f5f5f7',
                        borderRadius: '8px'
                    }}>
                        <div style={{ fontWeight: 500, color: '#06c', marginBottom: '0.25rem' }}>STAT361 - Statistical Methods</div>
                        <div style={{ fontSize: '0.875rem', color: '#86868b' }}>Rating: 3.8/5</div>
                    </div>
                </div>
            </div>
        </div>
    </div>
    );
};

export default CoursePage;