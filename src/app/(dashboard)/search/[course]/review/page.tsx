import React from 'react';
import { CourseReviewForm } from '@/components/client/CourseReviewForm';
import { fetchCourseSummary, submitCourseReview } from '@/lib/api';
import { CourseRatingSummary } from '@/type/dto';
import './style.css';
import withAuth from '@/components/server/WithAuth';

const CourseReviewPage: React.FC<{ params: Promise<{ course: string }> }> = async ({ params }) => {
    const { course } = await params;

    const courseSummary: CourseRatingSummary = await fetchCourseSummary(Number(course));

    const submitForm = async (data: any) => {
        'use server';
        await submitCourseReview(data);
    };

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
            <CourseReviewForm course={courseSummary} onSubmit={submitForm}/>
        </div>
    );
};

export default withAuth(CourseReviewPage);