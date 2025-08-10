import React, { ReactNode } from 'react';

type SearchResultModalProps = {
    open: boolean;
    onClose: () => void;
    children?: ReactNode;
};

const modalStyles: React.CSSProperties = {
    position: 'fixed',
    top: 0,
    left: 0,
    width: '100%',
    height: '100%',
    background: 'rgba(0, 0, 0, 0.5)',
    backdropFilter: 'blur(10px)',
    zIndex: 2000,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    padding: '2rem',
};

const containerStyles: React.CSSProperties = {
    background: 'white',
    borderRadius: 18,
    maxWidth: 800,
    width: '100%',
    maxHeight: '80vh',
    overflowY: 'auto',
    boxShadow: '0 20px 60px rgba(0, 0, 0, 0.2)',
    position: 'relative',
};

const headerStyles: React.CSSProperties = {
    padding: '2rem',
    borderBottom: '1px solid rgba(0, 0, 0, 0.1)',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    background: '#f5f5f7',
    borderRadius: '18px 18px 0 0',
};

const closeButtonStyles: React.CSSProperties = {
    background: 'none',
    border: 'none',
    fontSize: '1.5rem',
    cursor: 'pointer',
    color: '#86868b',
    padding: '0.5rem',
    borderRadius: '50%',
    transition: 'all 0.3s ease',
};

export const SearchResultModal: React.FC<SearchResultModalProps> = ({
    open,
    onClose,
    children,
}) => {
    if (!open) return null;

    const handleBackdropClick = (e: React.MouseEvent<HTMLDivElement>) => {
        if (e.target === e.currentTarget) {
            onClose();
        }
    };

    return (
        <div style={modalStyles} onClick={handleBackdropClick}>
            <div style={containerStyles}>
                <div style={headerStyles}>
                    <h2 style={{ margin: 0, color: '#1d1d1f', fontSize: '1.5rem', fontWeight: 600 }}>
                        Search Results
                    </h2>
                    <button style={closeButtonStyles} onClick={onClose} aria-label="Close modal">
                        ×
                    </button>
                </div>
                <div style={{ padding: '2rem' }}>
                    {children}
                </div>
            </div>
        </div>
    );
};