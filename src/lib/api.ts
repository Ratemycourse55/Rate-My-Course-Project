'use server';

import { supabaseClient } from "./supabase/client";

export const fetchCourseRatingSummary = async (input: string) => {
    try {
        let { data: payload, error } = await supabaseClient
            .from('course_rating_summary')
            .select('*')
            .or(`course_name.ilike.%${input}%,course_code.ilike.%${input}%`);

        if (error) throw error;

        return payload || [];
    } catch (error) {
        console.error('Error fetching course rating summary:', error);
        throw error;
    }
};

export const fetchCourseSummary = async (courseId: number) => {
    try {
        let { data: payload, error } = await supabaseClient
            .from('course_rating_summary')
            .select('*')
            .eq('id', courseId)
            .single();

        if (error) throw error;

        return payload || null;
    } catch (error) {
        console.error('Error fetching course summary:', error);
        throw error;
    }
}

export const fetchCourseReviews = async (courseId: number) => {
    try {
        let { data: payload, error } = await supabaseClient
            .from('reviews')
            .select('*')
            .eq('course_id', courseId)
            .order('created_at', { ascending: false });

        if (error) throw error;

        return payload || [];
    } catch (error) {
        console.error('Error fetching course reviews:', error);
        throw error;
    }
}

export const submitCourseReview = async (reviewData: any) => {
    try {
        const { data, error } = await supabaseClient
            .from('reviews')
            .insert([ reviewData ])
            .select()

        if (error) throw error;

        return data || null;
    } catch (error) {
        console.error('Error submitting course review:', error);
        throw error;
    }
}

export const checkUserNameAvailability = async (userName: string) => {
    try {
        const { data, error } = await supabaseClient
            .from('profiles')
            .select('id')
            .eq('username', userName)
            .maybeSingle();

        if (error) throw error;

        return !data;
    } catch (error) {
        console.error('Error checking username availability:', error);
        throw error;
    }
};