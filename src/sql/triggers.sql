CREATE TRIGGER reviews_insert_trigger
AFTER INSERT ON reviews
FOR EACH STATEMENT
EXECUTE FUNCTION refresh_course_rating_summary();