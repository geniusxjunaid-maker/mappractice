import React from 'react';
import logoSrc from '../assets/images/logo.png';

export const Brand: React.FC<{ size?: 'sm' | 'lg' }> = ({ size = 'sm' }) => (
  <span className="inline-flex items-center gap-2 whitespace-nowrap">
    <img
      src={logoSrc}
      alt=""
      width={256}
      height={197}
      className={`${size === 'lg' ? 'h-16' : 'h-10'} w-auto object-contain`}
      draggable={false}
    />
    <span className={`${size === 'lg' ? 't-h2' : 't-h3'} tracking-tight text-on-surface`}>
      MAP<span className="text-primary">practice</span>
    </span>
  </span>
);
