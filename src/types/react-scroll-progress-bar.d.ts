declare module 'react-scroll-progress-bar' {
    import React from 'react';
    
    interface ProgressBarProps {
      height?: string | number;
      bgcolor?: string;
      duration?: string | number;
    }
    
    const ProgressBar: React.FC<ProgressBarProps>;
    
    export default ProgressBar;
  }