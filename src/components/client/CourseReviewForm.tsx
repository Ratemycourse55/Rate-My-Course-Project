'use client';

import React, { useState } from 'react';
import { CourseRatingSummary } from '@/type/dto';

export const CourseReviewForm: React.FC<{ course: CourseRatingSummary, onSubmit: (data: any) => Promise<void> }> = ({ course, onSubmit }) => {
    const [isAnonymous, setIsAnonymous] = React.useState(false);
    const [ratings, setRatings] = useState<{ [key: string]: number }>({});
    const [hovered, setHovered] = useState<{ [key: string]: number }>({});
    const [formData, setFormData] = useState<{ [key: string]: string }>({});
    const [charCounts, setCharCounts] = useState<{ [key: string]: number }>({});
    const [successMessageVisible, setSuccessMessageVisible] = useState(false);
    const [isSubmitting, setIsSubmitting] = React.useState(false);


    function toggleAnonymous() {
        if (isAnonymous) {
            document.getElementById('anonymousToggle')?.classList.remove('active');
            setIsAnonymous(false);
        } else {
            document.getElementById('anonymousToggle')?.classList.add('active');
            setIsAnonymous(true);
        }
    }

    const handleStarClick = (category: string, ratingValue: number) => {
        setRatings(prev => ({
            ...prev,
            [category]: ratingValue,
        }));
    };

    const handleCategoryClick = (event: React.MouseEvent<HTMLDivElement>) => {
        const categoryContainer = (event.target as HTMLElement).closest('.rating-category') as HTMLElement;
        if (categoryContainer) {
            categoryContainer.classList.add('selected');
        }
    };

    const handleStarMouseEnter = (category: string, index: number) => {
        setHovered(prev => ({
            ...prev,
            [category]: index + 1,
        }));
    };

    const handleStarMouseLeave = (category: string) => {
        setHovered(prev => ({
            ...prev,
            [category]: 0,
        }));
    };

    const renderStars = (category: string) => {
        const currentRating = ratings[category] || 0;
        const currentHover = hovered[category] || 0;
        return (
            <div>
                {Array.from({ length: 5 }).map((_, i) => (
                    <span
                        key={i}
                        className={`star${i < (currentHover || currentRating) ? ' active' : ''}`}
                        data-rating={i + 1}
                        style={{
                            color: i < (currentHover || currentRating) ? '#fbbf24' : '#d1d5db',
                            cursor: 'pointer',
                        }}
                        onClick={() => handleStarClick(category, i + 1)}
                        onMouseEnter={() => handleStarMouseEnter(category, i)}
                        onMouseLeave={() => handleStarMouseLeave(category)}
                    >
                        ★
                    </span>
                ))}
                {currentRating > 0 && <div className="rating-value">{currentRating}/5</div>}
            </div>
        );
    };

    function updateCharCount(
        textarea: HTMLTextAreaElement,
        countId: 'bestPart' | 'worstPart' | 'advice'
    ) {
        const value = textarea.value;
        setCharCounts(prev => ({
            ...prev,
            [countId]: value.length,
        }));
        setFormData(prev => ({ ...prev, [countId]: value }));
    }

    React.useEffect(() => {
        const completedSteps: number[] = [];

        // At least 5 rating categories filled
        if (Object.keys(ratings).filter(key => ratings[key] > 0).length >= 5) {
            completedSteps.push(1);
        }

        // Both textareas have at least 10 chars
        if ((charCounts["bestPart"] ?? 0) >= 10 && (charCounts["worstPart"] ?? 0) >= 10) {
            completedSteps.push(2);
        }

        // Update progress indicators
        for (let i = 1; i <= 5; i++) {
            const step = document.getElementById(`step${i}`);
            if (!step) continue;
            if (completedSteps.includes(i)) {
                step.classList.add('completed');
                step.classList.remove('active');
            } else if (i === completedSteps.length + 1) {
                step.classList.add('active');
                step.classList.remove('completed');
            } else {
                step.classList.remove('active', 'completed');
            }
        }

        // Enable submit button if first 3 steps are complete
        const submitBtn = document.getElementById('submitBtn') as HTMLButtonElement | null;
        if (submitBtn) {
            submitBtn.disabled = completedSteps.length < 2;
        }
    }, [ratings, charCounts]);

    function goToCoursePage() {
        if (confirm('Are you sure you want to leave? Your review progress will be lost.')) {
            window.history.back();
        }
    }

    async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
        event.preventDefault();
        setIsSubmitting(true);
        const reviewData: any = {
            course_id: course.id,
            overall_rating: ratings['satisfaction'],
            easiness_rating: ratings['easiness'],
            usefulness_rating: ratings['usefulness'],
            best_part: formData['bestPart'],
            worst_part: formData['worstPart'],
            is_anonymous: isAnonymous
        };
        console.dir(reviewData);
        await onSubmit(reviewData);
        setSuccessMessageVisible(true);
        setTimeout(() => {
            window.history.back();
        }, 5000);
    }

    React.useEffect(() => {
        if (isSubmitting) {
            const submitBtn = document.getElementById('submitBtn');
            if (submitBtn) {
                const originalText = submitBtn.innerHTML;
                submitBtn.innerHTML = '<span class="loading"></span> Submitting Review...';
                (submitBtn as HTMLButtonElement).disabled = true;

            return () => {
                if (submitBtn) {
                    submitBtn.innerHTML = originalText;
                    (submitBtn as HTMLButtonElement).disabled = false;
                }
            };
        }
    }}, [isSubmitting]);

    return (
        <div>
            {successMessageVisible && (
                <div className="success-message" id="successMessage">
                    <h4>✅ Review Submitted Successfully!</h4>
                    <p>Thank you for sharing your experience. Your review will help other students make better course decisions.</p>
                </div>
            )}
            { !successMessageVisible && (
                <div className="review-form-container">
                    <div className="form-header">
                        <h2>Write Your Review</h2>
                        <p>Your honest feedback helps the community</p>
                    </div>
                    <div className="progress-indicator">
                        <div className="progress-step active" id="step1"></div>
                        <div className="progress-step" id="step2"></div>
                        <div className="progress-step" id="step3"></div>
                        <div className="progress-step" id="step4"></div>
                        <div className="progress-step" id="step5"></div>
                    </div>
                    <form id="reviewForm" onSubmit={handleSubmit}>
                        <div className="anonymous-section">
                            <div className="anonymous-toggle">
                                <span className="anonymous-label">Post Anonymously</span>
                                <div className="toggle-switch" id="anonymousToggle" onClick={toggleAnonymous}>
                                    <div className="toggle-slider"></div>
                                </div>
                            </div>
                            <div className="anonymous-description">
                                When enabled, your review will be posted without any identifying information. Your privacy is protected.
                            </div>
                        </div>
                        <div className="form-section">
                            <div className="section-title">
                                <span className="section-number">1</span>
                                Rate Your Experience
                            </div>
                            <div className="rating-grid">
                                <div className="rating-category" onClick={handleCategoryClick}>
                                    <span className="category-icon">😌</span>
                                    <div className="average-rating">Avg: {course.easiness_rating}/5</div>
                                    <div className="category-label">Easiness</div>
                                    <div className="category-description">How easy is this course?</div>
                                    <div className="star-rating" data-category="easiness" >
                                        {renderStars("easiness")}
                                    </div>
                                </div>
                                <div className="rating-category" onClick={handleCategoryClick}>
                                    <span className="category-icon">📚</span>
                                    <div className="average-rating">Avg: 4.5/5</div>
                                    <div className="category-label">Coursework</div>
                                    <div className="category-description">Quality of assignments</div>
                                    <div className="star-rating" data-category="coursework">
                                        {renderStars("coursework")}
                                    </div>
                                </div>
                                <div className="rating-category" onClick={handleCategoryClick}>
                                    <span className="category-icon">🎯</span>
                                    <div className="average-rating">Avg: 4.7/5</div>
                                    <div className="category-label">Usefulness</div>
                                    <div className="category-description">How useful for career?</div>
                                    <div className="star-rating" data-category="usefulness">
                                        {renderStars("usefulness")}
                                    </div>
                                </div>
                                <div className="rating-category" onClick={handleCategoryClick}>
                                    <span className="category-icon">😊</span>
                                    <div className="average-rating">Avg: {course.overall_rating}/5</div>
                                    <div className="category-label">Overall Satisfaction</div>
                                    <div className="category-description">How happy are you with course?</div>
                                    <div className="star-rating" data-category="satisfaction">
                                        {renderStars("satisfaction")}
                                    </div>
                                </div>
                                <div className="rating-category" onClick={handleCategoryClick}>
                                    <span className="category-icon">👨‍🏫</span>
                                    <div className="average-rating">Avg: 4.1/5</div>
                                    <div className="category-label">Teaching Quality</div>
                                    <div className="category-description">Are instructors effective?</div>
                                    <div className="star-rating" data-category="teaching">
                                        {renderStars("teaching")}
                                    </div>
                                </div>
                                <div className="rating-category" onClick={handleCategoryClick}>
                                    <span className="category-icon">💼</span>
                                    <div className="average-rating">Avg: 4.6/5</div>
                                    <div className="category-label">Career Preparation</div>
                                    <div className="category-description">Prepares you for future?</div>
                                    <div className="star-rating" data-category="career">
                                        {renderStars("career")}
                                    </div>
                                </div>
                                <div className="rating-category" onClick={handleCategoryClick}>
                                    <span className="category-icon">🌍</span>
                                    <div className="average-rating">Avg: 4.2/5</div>
                                    <div className="category-label">Diversity & Inclusion</div>
                                    <div className="category-description">Inclusive learning environment?</div>
                                    <div className="star-rating" data-category="diversity">
                                        {renderStars("diversity")}
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="form-section">
                            <div className="section-title">
                                <span className="section-number">2</span>
                                Share Your Thoughts
                            </div>
                            <div className="textarea-container">
                                <label className="textarea-label" htmlFor="bestPart">What was the best part of this course? *</label>
                                <textarea
                                    className="textarea"
                                    id="bestPart"
                                    placeholder="Describe what you enjoyed most about this course, such as engaging lectures, practical projects, helpful instructor, interesting topics, etc..."
                                    maxLength={500}
                                    onInput={(e) => updateCharCount(e.target as HTMLTextAreaElement, 'bestPart')}
                                ></textarea>
                                <div className="char-count">{charCounts['bestPart'] || 0}/500</div>
                            </div>
                            <div className="textarea-container">
                                <label className="textarea-label" htmlFor="worstPart">What was the worst part of this course? *</label>
                                <textarea
                                    className="textarea"
                                    id="worstPart" 
                                    placeholder="Describe what you liked least about this course, such as heavy workload, unclear instructions, difficult exams, boring content, etc..."
                                    maxLength={500}
                                    onInput={(e) => updateCharCount(e.target as HTMLTextAreaElement, 'worstPart')}
                                ></textarea>
                                <div className="char-count">{charCounts['worstPart'] || 0}/500</div>
                            </div>
                            <div className="textarea-container">
                                <label className="textarea-label" htmlFor="advice">Any advice for future students?</label>
                                <textarea
                                    className="textarea"
                                    id="advice"
                                    placeholder="Share tips, study strategies, or recommendations for students considering this course..."
                                    maxLength={300}
                                    onInput={(e) => updateCharCount(e.target as HTMLTextAreaElement, 'advice')}
                                ></textarea>
                                <div className="char-count">{charCounts['advice'] || 0}/300</div>
                            </div>
                        </div>
                        <div className="form-section">
                            <div className="section-title">
                                <span className="section-number">3</span>
                                Additional Information
                            </div>
                            <div className="question-group">
                                <label className="question-label">Which of these topics were covered? (Select all that apply)</label>
                                <div className="checkbox-group">
                                    <div className="checkbox-item">
                                        <input type="checkbox" id="topic1" name="topics" value="data-visualization" />
                                        <label htmlFor="topic1">Data Visualization</label>
                                    </div>
                                    <div className="checkbox-item">
                                        <input type="checkbox" id="topic2" name="topics" value="machine-learning" />
                                        <label htmlFor="topic2">Machine Learning</label>
                                    </div>
                                    <div className="checkbox-item">
                                        <input type="checkbox" id="topic3" name="topics" value="statistics" />
                                        <label htmlFor="topic3">Statistics</label>
                                    </div>
                                    <div className="checkbox-item">
                                        <input type="checkbox" id="topic4" name="topics" value="python-programming" />
                                        <label htmlFor="topic4">Python Programming</label>
                                    </div>
                                    <div className="checkbox-item">
                                        <input type="checkbox" id="topic5" name="topics" value="databases" />
                                        <label htmlFor="topic5">Databases</label>
                                    </div>
                                    <div className="checkbox-item">
                                        <input type="checkbox" id="topic6" name="topics" value="big-data" />
                                        <label htmlFor="topic6">Big Data</label>
                                    </div>
                                    <div className="checkbox-item">
                                        <input type="checkbox" id="topic7" name="topics" value="data-mining" />
                                        <label htmlFor="topic7">Data Mining</label>
                                    </div>
                                    <div className="checkbox-item">
                                        <input type="checkbox" id="topic8" name="topics" value="web-scraping" />
                                        <label htmlFor="topic8">Web Scraping</label>
                                    </div>
                                </div>
                            </div>

                            <div className="question-group">
                                <label className="question-label">Would you take this course again?</label>
                                <div className="radio-group">
                                    <div className="radio-item">
                                        <input type="radio" id="again-yes" name="takeAgain" value="yes" />
                                        <label htmlFor="again-yes">Yes, definitely</label>
                                    </div>
                                    <div className="radio-item">
                                        <input type="radio" id="again-maybe" name="takeAgain" value="maybe" />
                                        <label htmlFor="again-maybe">Maybe</label>
                                    </div>
                                    <div className="radio-item">
                                        <input type="radio" id="again-no" name="takeAgain" value="no" />
                                        <label htmlFor="again-no">No, I wouldn't</label>
                                    </div>
                                </div>
                            </div>

                            <div className="question-group">
                                <label className="question-label">How much time did you spend on this course per week?</label>
                                <div className="radio-group">
                                    <div className="radio-item">
                                        <input type="radio" id="time1" name="timeSpent" value="0-5" />
                                        <label htmlFor="time1">0-5 hours</label>
                                    </div>
                                    <div className="radio-item">
                                        <input type="radio" id="time2" name="timeSpent" value="6-10" />
                                        <label htmlFor="time2">6-10 hours</label>
                                    </div>
                                    <div className="radio-item">
                                        <input type="radio" id="time3" name="timeSpent" value="11-15" />
                                        <label htmlFor="time3">11-15 hours</label>
                                    </div>
                                    <div className="radio-item">
                                        <input type="radio" id="time4" name="timeSpent" value="16+" />
                                        <label htmlFor="time4">16+ hours</label>
                                    </div>
                                </div>
                            </div>

                            <div className="question-group">
                                <label className="question-label">What grade did you receive in this course?</label>
                                <div className="radio-group">
                                    <div className="radio-item">
                                        <input type="radio" id="grade-a" name="grade" value="A" />
                                        <label htmlFor="grade-a">A</label>
                                    </div>
                                    <div className="radio-item">
                                        <input type="radio" id="grade-b" name="grade" value="B" />
                                        <label htmlFor="grade-b">B</label>
                                    </div>
                                    <div className="radio-item">
                                        <input type="radio" id="grade-c" name="grade" value="C" />
                                        <label htmlFor="grade-c">C</label>
                                    </div>
                                    <div className="radio-item">
                                        <input type="radio" id="grade-d" name="grade" value="D" />
                                        <label htmlFor="grade-d">D</label>
                                    </div>
                                    <div className="radio-item">
                                        <input type="radio" id="grade-f" name="grade" value="F" />
                                        <label htmlFor="grade-f">F</label>
                                    </div>
                                    <div className="radio-item">
                                        <input type="radio" id="grade-na" name="grade" value="prefer-not-to-say" />
                                        <label htmlFor="grade-na">Prefer not to say</label>
                                    </div>
                                </div>
                            </div>

                            <div className="question-group">
                                <label className="question-label">Would you recommend this course to a friend?</label>
                                <div className="radio-group">
                                    <div className="radio-item">
                                        <input type="radio" id="recommend-yes" name="recommend" value="yes" />
                                        <label htmlFor="recommend-yes">Yes, highly recommend</label>
                                    </div>
                                    <div className="radio-item">
                                        <input type="radio" id="recommend-maybe" name="recommend" value="maybe" />
                                        <label htmlFor="recommend-maybe">Maybe, depends on interests</label>
                                    </div>
                                    <div className="radio-item">
                                        <input type="radio" id="recommend-no" name="recommend" value="no" />
                                        <label htmlFor="recommend-no">No, would not recommend</label>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="form-section">
                            <div className="section-title">
                                <span className="section-number">4</span>
                                Submit Your Review
                            </div>

                            <div className="privacy-notice">
                                <h4>🔒 Privacy & Guidelines</h4>
                                <p>Your review will help thousands of students make informed decisions. Please keep it respectful and constructive. Reviews are moderated to ensure quality and helpfulness for the community. Personal information is never shared.</p>
                            </div>

                            <div className="submit-section">
                                <div className="form-buttons">
                                    <button type="button" className="btn-review btn-secondary" onClick={goToCoursePage}>Cancel</button>
                                    <button type="submit" className="btn-review btn-primary" id="submitBtn">Submit Review</button>
                                </div>
                            </div>
                        </div>
                    </form>
                </div> 
            )}
        </div>
    );
};