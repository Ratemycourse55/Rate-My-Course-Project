import React from 'react';
import { CourseReviewForm } from '@/components/CourseReviewForm';
import { fetchCourseSummary } from '@/lib/api';
import { CourseRatingSummary } from '@/type/dto';
import './style.css';

async function CourseReviewPage({ 
    params 
}: { 
    params: Promise<{ course: string }>
}) {
    const { course } = await params;

    const courseSummary: CourseRatingSummary = await fetchCourseSummary(Number(course));

    return (
        <div className="main-container-review">
            <div className="course-header-review">
                <h1>{courseSummary.course_code} - {courseSummary.course_name}</h1>
                <div className="course-meta-review">
                    <span className="university-badge">{courseSummary.short_name}</span>
                    <span className="course-details-review">{courseSummary.department} • {courseSummary.credits} Credits</span>
                </div>
                <p className="course-description">Share your experience to help other students make informed decisions</p>
            </div>
            <div className="review-form-container">
                <div className="form-header">
                    <h2>Write Your Review</h2>
                    <p>Your honest feedback helps the community</p>
                </div>
                <CourseReviewForm course={courseSummary}/>
            </div>
        </div>
    );
};

export default CourseReviewPage;