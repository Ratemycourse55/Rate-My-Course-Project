CREATE OR REPLACE FUNCTION refresh_course_rating_summary()
RETURNS TRIGGER AS $$
BEGIN
    REFRESH MATERIALIZED VIEW course_rating_summary;
    RETURN NULL;
END;
$$ LANGUAGE plpgsql;