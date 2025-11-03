import React from 'react';
import withAuth from '@/components/server/WithAuth';

const CourseSearchPage: React.FC = () => {
    return (
        <div style={{ marginTop: '80px', marginBottom: '40px', textAlign: 'center' }}>
            <h1 style={{ fontSize: '2rem', fontWeight: 'bold' }}>Search Page</h1>
            <p style={{ marginTop: '16px', color: '#888' }}>This feature is under construction. Please check back soon!</p>
        </div>
    );
};

export default withAuth(CourseSearchPage);