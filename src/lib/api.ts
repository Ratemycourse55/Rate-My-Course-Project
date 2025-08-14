import { supabase } from "./supabase";

export const fetchCourseRatingSummary = async (input: string) => {
    try {
        let { data: payload, error } = await supabase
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