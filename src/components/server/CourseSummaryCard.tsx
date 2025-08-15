import { CourseRatingSummary } from '@/type/dto';
import Link from 'next/link'

export const CourseSummaryCard: React.FC<{ course: CourseRatingSummary }> = ({ course }) => {

    // Difficulty color logic
    const difficultyColor = Number(course.easiness_rating) >= 4 ? '#64b5f6' : Number(course.easiness_rating) >= 3 ? '#ffb74d' : '#e57373';
    // Stars rendering
    const stars = Array.from({ length: 5 }, (_, i) => (
        <span key={i} style={{ color: i < Math.round(Number(course.overall_rating)) ? '#FFD700' : '#e0e0e0', fontSize: '1rem' }}>★</span>
    ));

    return (
        <div
        style={{
            border: '1px solid rgba(0, 0, 0, 0.1)',
            borderRadius: 12,
            padding: '1.5rem',
            marginBottom: '1rem',
            transition: 'all 0.3s ease',
            cursor: 'pointer',
            background: '#fbfbfd',
            position: 'relative',
        }}
        onMouseOver={e => {
            (e.currentTarget as HTMLDivElement).style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.1)';
            (e.currentTarget as HTMLDivElement).style.transform = 'translateY(-2px)';
        }}
        onMouseOut={e => {
            (e.currentTarget as HTMLDivElement).style.boxShadow = 'none';
            (e.currentTarget as HTMLDivElement).style.transform = 'translateY(0)';
        }}
        >
        <div
            style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'flex-start',
            marginBottom: '1rem',
            paddingRight: '3rem',
            }}
        >
            <div>
            <h3
                style={{
                margin: '0 0 0.25rem 0',
                color: '#06c',
                fontSize: '1.2rem',
                fontWeight: 600,
                }}
            >
                {course.course_code}
            </h3>
            <h4
                style={{
                margin: '0 0 0.5rem 0',
                color: '#1d1d1f',
                fontSize: '1rem',
                fontWeight: 500,
                }}
            >
                {course.course_name}
            </h4>
            <div
                style={{
                display: 'flex',
                alignItems: 'center',
                gap: '1rem',
                marginBottom: '0.5rem',
                }}
            >
                <span style={{ color: '#86868b', fontSize: '0.875rem' }}>{course.department}</span>
                <span style={{ color: '#86868b', fontSize: '0.875rem' }}>
                {course.credits} units
                </span>
            </div>
            </div>
            
            <div style={{ textAlign: 'right' }}>
            <div
                style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                height: '2rem',
                minWidth: '4rem',
                top: '1rem',
                right: '1rem',
                background: '#CC0033',
                color: 'white',
                padding: '0.25rem 1rem',
                borderRadius: 6,
                fontSize: '0.75rem',
                fontWeight: 600,
                }}
            >
                {course.short_name}
            </div>
            <div style={{ color: '#FFD700', fontSize: '0.875rem', marginBottom: '0.25rem' }}>{stars}</div>
            <div style={{ color: '#1d1d1f', fontSize: '0.875rem', fontWeight: 600 }}>
                {course.overall_rating}/5
            </div>
            </div>
        </div>
        <p
            style={{
            color: '#86868b',
            fontSize: '0.875rem',
            lineHeight: 1.4,
            marginBottom: '1rem',
            }}
        >
            {course.description}
        </p>
        <div
            style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            }}
        >
            <div style={{ display: 'flex', gap: '0.5rem' }}>
            <span
                style={{
                background: difficultyColor,
                color: 'white',
                padding: '0.25rem 0.75rem',
                borderRadius: 12,
                fontSize: '0.75rem',
                fontWeight: 500,
                }}
            >
                Easiness: {course.easiness_rating}/5
            </span>
            </div>
            <Link href={`/search/${course.id}`} style={{ color: 'white', textDecoration: 'none' }}>
            <button
            style={{
                background: '#06c',
                color: 'white',
                border: 'none',
                padding: '0.5rem 1rem',
                borderRadius: 6,
                fontSize: '0.875rem',
                cursor: 'pointer',
                transition: 'all 0.3s ease',
            }}
            onMouseOver={e => ((e.currentTarget as HTMLButtonElement).style.background = '#004499')}
            onMouseOut={e => ((e.currentTarget as HTMLButtonElement).style.background = '#06c')}
            >
                View Reviews
            </button>
            </Link>
        </div>
        </div>
    )
};