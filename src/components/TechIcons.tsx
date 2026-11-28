import React from 'react';
import type { SkillItem } from '../data/portfolioData';

type IconKey = SkillItem['iconKey'];

interface TechIconProps {
  iconKey: IconKey;
  className?: string;
}

export const TechIcon: React.FC<TechIconProps> = ({ iconKey, className = 'w-6 h-6' }) => {
  switch (iconKey) {
    case 'c':
      return (
        <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
          <path
            d="M16 3L27.258 9.5V22.5L16 29L4.742 22.5V9.5L16 3Z"
            fill="#10B981"
            fillOpacity="0.1"
            stroke="#34D399"
            strokeWidth="1.75"
            strokeLinejoin="round"
          />
          <path
            d="M20.6 12.15C19.45 10.8 17.85 10.1 15.95 10.1C12.55 10.1 9.95 12.65 9.95 16C9.95 19.35 12.55 21.9 15.95 21.9C17.85 21.9 19.45 21.15 20.6 19.85"
            stroke="#F0FDF4"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
        </svg>
      );
    case 'python':
      return (
        <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
          <path
            d="M15.85 4.25C11.75 4.25 12.1 6.05 12.1 6.05V8.6H16.1V9.55H9.65C9.65 9.55 6.25 9.15 6.25 14.35C6.25 19.55 9.2 19.25 9.2 19.25H11.2V16.7C11.2 16.7 11.1 13.85 14.05 13.85H18.35C18.35 13.85 20.9 13.95 20.9 11.3V6.85C20.9 6.85 21.3 4.25 15.85 4.25Z"
            fill="#34D399"
            fillOpacity="0.14"
            stroke="#34D399"
            strokeWidth="1.7"
            strokeLinejoin="round"
          />
          <path
            d="M16.15 27.75C20.25 27.75 19.9 25.95 19.9 25.95V23.4H15.9V22.45H22.35C22.35 22.45 25.75 22.85 25.75 17.65C25.75 12.45 22.8 12.75 22.8 12.75H20.8V15.3C20.8 15.3 20.9 18.15 17.95 18.15H13.65C13.65 18.15 11.1 18.05 11.1 20.7V25.15C11.1 25.15 10.7 27.75 16.15 27.75Z"
            fill="#F0FDF4"
            fillOpacity="0.08"
            stroke="#F0FDF4"
            strokeWidth="1.7"
            strokeLinejoin="round"
          />
          <circle cx="14.1" cy="6.95" r="1.05" fill="#34D399" />
          <circle cx="17.9" cy="25.05" r="1.05" fill="#F0FDF4" />
        </svg>
      );
    case 'javascript':
      return (
        <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
          <rect
            x="4.5"
            y="4.5"
            width="23"
            height="23"
            rx="4.5"
            fill="#10B981"
            fillOpacity="0.1"
            stroke="#34D399"
            strokeWidth="1.75"
          />
          <path
            d="M13.75 13.5V20.15C13.75 21.75 12.8 22.55 11.35 22.55C10.25 22.55 9.45 21.95 9.05 21.15"
            stroke="#F0FDF4"
            strokeWidth="2.05"
            strokeLinecap="round"
          />
          <path
            d="M22.25 14.85C21.65 13.95 20.65 13.5 19.55 13.5C17.95 13.5 17 14.4 17 15.65C17 16.95 18.05 17.45 19.75 18.05C21.45 18.65 22.45 19.25 22.45 20.6C22.45 21.95 21.25 22.7 19.55 22.7C18.05 22.7 17.05 22.1 16.4 21.1"
            stroke="#34D399"
            strokeWidth="2.05"
            strokeLinecap="round"
          />
        </svg>
      );
    case 'react':
      return (
        <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
          <circle cx="16" cy="16" r="2.15" fill="#34D399" />
          <ellipse
            cx="16"
            cy="16"
            rx="11.5"
            ry="4.4"
            stroke="#34D399"
            strokeWidth="1.65"
          />
          <ellipse
            cx="16"
            cy="16"
            rx="11.5"
            ry="4.4"
            transform="rotate(60 16 16)"
            stroke="#F0FDF4"
            strokeOpacity="0.88"
            strokeWidth="1.65"
          />
          <ellipse
            cx="16"
            cy="16"
            rx="11.5"
            ry="4.4"
            transform="rotate(120 16 16)"
            stroke="#34D399"
            strokeWidth="1.65"
          />
        </svg>
      );
    case 'tailwindcss':
      return (
        <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
          <path
            d="M16 7.75C12.2 7.75 9.85 9.65 8.95 13.4C10.35 11.55 11.95 10.85 13.75 11.3C14.8 11.55 15.55 12.35 16.4 13.2C17.75 14.55 19.35 16.15 22.85 16.15C26.65 16.15 29 14.25 29.9 10.5C28.5 12.35 26.9 13.05 25.1 12.6C24.05 12.35 23.3 11.55 22.45 10.7C21.1 9.35 19.5 7.75 16 7.75Z"
            fill="#10B981"
            fillOpacity="0.16"
            stroke="#34D399"
            strokeWidth="1.7"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M9.15 15.85C5.35 15.85 3 17.75 2.1 21.5C3.5 19.65 5.1 18.95 6.9 19.4C7.95 19.65 8.7 20.45 9.55 21.3C10.9 22.65 12.5 24.25 16 24.25C19.8 24.25 22.15 22.35 23.05 18.6C21.65 20.45 20.05 21.15 18.25 20.7C17.2 20.45 16.45 19.65 15.6 18.8C14.25 17.45 12.65 15.85 9.15 15.85Z"
            fill="#F0FDF4"
            fillOpacity="0.08"
            stroke="#F0FDF4"
            strokeWidth="1.7"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case 'nodejs':
      return (
        <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
          <path
            d="M16 3.25L27 9.6V22.4L16 28.75L5 22.4V9.6L16 3.25Z"
            fill="#10B981"
            fillOpacity="0.1"
            stroke="#10B981"
            strokeWidth="1.75"
            strokeLinejoin="round"
          />
          <path
            d="M16 7.5L23.3 11.7V20.3L16 24.5L8.7 20.3V11.7L16 7.5Z"
            stroke="#34D399"
            strokeOpacity="0.55"
            strokeWidth="1.2"
            strokeLinejoin="round"
          />
          <path
            d="M13.25 13V17.9C13.25 19.05 12.55 19.65 11.45 19.65C10.95 19.65 10.5 19.45 10.2 19.1"
            stroke="#F0FDF4"
            strokeWidth="1.85"
            strokeLinecap="round"
          />
          <path
            d="M20.85 13.95C20.35 13.3 19.55 12.95 18.65 12.95C17.4 12.95 16.6 13.65 16.6 14.6C16.6 15.65 17.45 16.05 18.8 16.5C20.15 16.95 20.95 17.45 20.95 18.5C20.95 19.55 20 20.15 18.65 20.15C17.5 20.15 16.65 19.7 16.15 18.9"
            stroke="#34D399"
            strokeWidth="1.85"
            strokeLinecap="round"
          />
        </svg>
      );
    case 'mongodb':
      return (
        <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
          <path
            d="M16 3.25C16 3.25 22.75 9.65 22.75 16.75C22.75 22.35 18.75 25.9 16 27.65C13.25 25.9 9.25 22.35 9.25 16.75C9.25 9.65 16 3.25 16 3.25Z"
            fill="#10B981"
            fillOpacity="0.14"
            stroke="#34D399"
            strokeWidth="1.75"
            strokeLinejoin="round"
          />
          <path
            d="M16 8.5V28.75"
            stroke="#F0FDF4"
            strokeWidth="1.75"
            strokeLinecap="round"
          />
          <path
            d="M16 14.5L19.1 12.4M16 18.75L12.9 16.65"
            stroke="#34D399"
            strokeOpacity="0.8"
            strokeWidth="1.35"
            strokeLinecap="round"
          />
        </svg>
      );
    case 'mysql':
      return (
        <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
          {/* Stylized MySQL leaping dolphin & SQL wave */}
          <path
            d="M6.25 21.75C8.5 16.75 11.2 12.1 15.9 9.65C18.55 8.25 21.2 8.25 23.15 9.55C21.85 9.9 21.1 10.65 20.9 11.45C22.3 12.05 24 12.45 25.65 12.45C24.25 14 22.15 14.65 20.15 14.35C18.55 15.8 17.75 18.05 18.4 20.55C18.8 22 19.65 23.1 20.75 23.85C18.5 23.6 16.75 22.3 15.85 20.4C15.1 18.85 15.1 17 15.65 15.45C13.3 16.55 11.15 18.75 9.75 21.6"
            fill="#10B981"
            fillOpacity="0.14"
            stroke="#34D399"
            strokeWidth="1.75"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M13.35 11.25L12.6 8.35C14.1 8.55 15.2 9.1 15.9 9.7"
            stroke="#F0FDF4"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="20.4" cy="10.75" r="0.85" fill="#F0FDF4" />
          <path
            d="M5.5 24.6C8.2 23.3 11 23.3 13.7 24.6C16.4 25.9 19.2 25.9 21.9 24.6C23.5 23.85 25.05 23.65 26.5 24.05"
            stroke="#F0FDF4"
            strokeOpacity="0.75"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
        </svg>
      );
  }
};
