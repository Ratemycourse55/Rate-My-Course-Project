CREATE MATERIALIZED VIEW course_rating_summary AS
    SELECT
        ct.id,
        ct.course_code,
        ct.course_name,
        ct.department,
        ct.credits,
        ct.description,
        uv.short_name,
        ROUND(AVG(rv.overall_rating), 2) AS overall_rating,
        ROUND(AVG(rv.easiness_rating), 2) AS easiness_rating,
        COUNT(rv.id) AS total_reviews
    FROM
        courses ct
    JOIN
        reviews rv ON ct.id = rv.course_id
    JOIN
        universities uv ON ct.university_id = uv.id
    GROUP BY
        ct.id,
        ct.course_code,
        ct.course_name,
        ct.department,
        ct.credits,
        ct.description,
        uv.short_name;