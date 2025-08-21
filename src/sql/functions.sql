CREATE OR REPLACE FUNCTION refresh_course_rating_summary()
RETURNS TRIGGER AS $$
BEGIN
    REFRESH MATERIALIZED VIEW course_rating_summary;
    RETURN NULL;
END;
$$ LANGUAGE plpgsql;

CREATE OR REPLACE FUNCTION handle_new_user () 
RETURNS TRIGGER AS $$
BEGIN
    INSERT INTO public.profiles (user_id, username, first_name, last_name, university)
    VALUES (
        new.id,
        new.raw_user_meta_data ->> 'username',
        new.raw_user_meta_data ->> 'first_name', 
        new.raw_user_meta_data ->> 'last_name', 
        CAST(new.raw_user_meta_data ->> 'university' AS NUMERIC)
    );
    RETURN new;
END;
$$ LANGUAGE plpgsql SECURITY definer;