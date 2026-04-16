import React from 'react';
import './Skeleton.css';

const Skeleton = ({ width, height, borderRadius, className = "" }) => {
  const style = {
    width: width || '100%',
    height: height || '1.25rem',
    borderRadius: borderRadius || '4px',
  };

  return <div className={`skeleton-item ${className}`} style={style} />;
};

export const ServiceSkeleton = () => (
  <div className="service-skeleton-card">
    <Skeleton height="60px" width="60px" borderRadius="4px" className="mb-2" />
    <Skeleton width="40%" height="1.5rem" className="mb-1" />
    <Skeleton width="90%" height="1rem" className="mb-05" />
    <Skeleton width="80%" height="1rem" />
  </div>
);

export const ProjectSkeleton = () => (
  <div className="project-skeleton-card">
    <Skeleton height="240px" borderRadius="4px" className="mb-1" />
    <Skeleton width="70%" height="1.5rem" className="mb-1" />
    <Skeleton width="40%" height="0.8rem" className="mb-1" />
    <Skeleton width="90%" height="1rem" />
  </div>
);

export default Skeleton;
