import React, { ReactNode } from 'react';

type SearchResultModalProps = {
    children?: ReactNode;
    open: boolean;
    onClose: () => void;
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
        <div className="modal-overlay" onClick={handleBackdropClick}>
            <div className="modal-container">
                <div className="modal-header">
                    <h2 style={{ margin: 0, color: '#1d1d1f', fontSize: '1.5rem', fontWeight: 600 }}>
                        Search Results
                    </h2>
                    <button className="modal-close-btn" onClick={onClose} aria-label="Close modal">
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