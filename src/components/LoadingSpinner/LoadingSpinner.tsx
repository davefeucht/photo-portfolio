import "./LoadingSpinner.css";

import { CircularProgress } from '@mui/material';
import * as React from 'react';

const LoadingSpinner: React.FC = () => {
    return (
        <div className="loading-spinner">
            <CircularProgress aria-label="Loading..." />
        </div>
    )
};

export default LoadingSpinner;
