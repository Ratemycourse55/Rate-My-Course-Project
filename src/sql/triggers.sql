CREATE OR REPLACE TRIGGER reviews_insert_trigger
AFTER INSERT ON reviews
FOR EACH STATEMENT
EXECUTE FUNCTION refresh_course_rating_summary();

CREATE OR REPLACE TRIGGER on_auth_user_created
AFTER INSERT ON auth.users 
FOR EACH ROW
EXECUTE PROCEDURE handle_new_user ();