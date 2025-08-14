export type CourseRatingSummary = {
    id: number;
    course_code: string;
    course_name: string;
    department: string;
    credits: number;
    description: string;
    short_name: string;
    overall_rating: number;
    easiness_rating: number;
    total_reviews: number;
};

export type CourseReview = {
    id: number;
    course_id: number;
    overall_rating: number;
    easiness_rating: number;
    usefulness_rating: number;
    best_part: string;
    worst_part: string;
    would_recommend: boolean;
    is_anonymous: boolean;
    created_at: Date;
};