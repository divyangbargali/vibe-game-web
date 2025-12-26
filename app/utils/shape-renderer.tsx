import React from 'react';
import { ShapeType, SHAPE_COLORS } from '@/app/types/game';

interface ShapeProps {
  size: number;
  shape: ShapeType;
  isOutline?: boolean;
}

export const renderShape = ({ size, shape, isOutline = false }: ShapeProps): React.ReactNode => {
  const color = SHAPE_COLORS[shape];

  const baseStyle = {
    width: `${size}px`,
    height: `${size}px`,
    ...(isOutline 
      ? { backgroundColor: 'transparent', border: `3px solid ${color}` }
      : { backgroundColor: color }
    ),
  };

  switch (shape) {
    case 'circle':
      return <div style={{ ...baseStyle, borderRadius: '50%' }} />;

    case 'square':
      return <div style={baseStyle} />;

    case 'triangle':
      if (isOutline) {
        return (
          <svg width={size} height={size} style={{ display: 'block' }}>
            <polygon
              points={`${size/2},${size * 0.1} ${size * 0.9},${size * 0.85} ${size * 0.1},${size * 0.85}`}
              fill="none"
              stroke={color}
              strokeWidth="3"
            />
          </svg>
        );
      }
      return (
        <div
          style={{
            width: 0,
            height: 0,
            borderLeft: `${size / 2}px solid transparent`,
            borderRight: `${size / 2}px solid transparent`,
            borderBottom: `${size}px solid ${color}`,
          }}
        />
      );

    case 'rectangle':
      return <div style={{ ...baseStyle, width: `${size * 1.5}px` }} />;

    case 'pentagon':
      return (
        <svg width={size} height={size} style={{ display: 'block' }}>
          <polygon
            points={generatePentagonPoints(size)}
            fill={isOutline ? 'none' : color}
            stroke={isOutline ? color : 'none'}
            strokeWidth={isOutline ? '3' : '0'}
          />
        </svg>
      );

    case 'hexagon':
      return (
        <svg width={size} height={size} style={{ display: 'block' }}>
          <polygon
            points={generateHexagonPoints(size)}
            fill={isOutline ? 'none' : color}
            stroke={isOutline ? color : 'none'}
            strokeWidth={isOutline ? '3' : '0'}
          />
        </svg>
      );

    case 'diamond':
      return (
        <div
          style={{
            width: `${size}px`,
            height: `${size}px`,
            backgroundColor: isOutline ? 'transparent' : color,
            border: isOutline ? `3px solid ${color}` : 'none',
            transform: 'rotate(45deg)',
          }}
        />
      );

    case 'oval':
      return (
        <div
          style={{
            ...baseStyle,
            width: `${size * 1.5}px`,
            borderRadius: '50%',
          }}
        />
      );

    case 'ring':
      return (
        <div
          style={{
            width: `${size}px`,
            height: `${size}px`,
            borderRadius: '50%',
            border: `3px solid ${color}`,
            backgroundColor: 'transparent',
          }}
        />
      );

    case 'heart':
      return (
        <svg width={size} height={size} style={{ display: 'block' }}>
          <path
            d={generateHeartPath(size)}
            fill={isOutline ? 'none' : color}
            stroke={isOutline ? color : 'none'}
            strokeWidth={isOutline ? '3' : '0'}
          />
        </svg>
      );

    case 'plus':
      return (
        <svg width={size} height={size} style={{ display: 'block' }}>
          <rect 
            x={size * 0.35} 
            y={size * 0.1} 
            width={size * 0.3} 
            height={size * 0.8} 
            fill={isOutline ? 'none' : color} 
            stroke={isOutline ? color : 'none'} 
            strokeWidth={isOutline ? '3' : '0'} 
          />
          <rect 
            x={size * 0.1} 
            y={size * 0.35} 
            width={size * 0.8} 
            height={size * 0.3} 
            fill={isOutline ? 'none' : color} 
            stroke={isOutline ? color : 'none'} 
            strokeWidth={isOutline ? '3' : '0'} 
          />
        </svg>
      );

    case 'chevron':
      return (
        <svg width={size} height={size} style={{ display: 'block' }}>
          <polyline
            points={`${size * 0.2},${size * 0.3} ${size * 0.5},${size * 0.6} ${size * 0.8},${size * 0.3}`}
            stroke={color}
            strokeWidth="3"
            fill="none"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );

    case 'arrow':
      return (
        <svg width={size} height={size} style={{ display: 'block' }}>
          <polygon
            points={`${size * 0.5},${size * 0.1} ${size * 0.9},${size * 0.6} ${size * 0.7},${size * 0.6} ${size * 0.7},${size * 0.9} ${size * 0.3},${size * 0.9} ${size * 0.3},${size * 0.6} ${size * 0.1},${size * 0.6}`}
            fill={isOutline ? 'none' : color}
            stroke={isOutline ? color : 'none'}
            strokeWidth={isOutline ? '3' : '0'}
          />
        </svg>
      );

    case 'cloud':
      return (
        <svg width={size} height={size} style={{ display: 'block' }}>
          {isOutline ? (
            <>
              <circle cx={size * 0.3} cy={size * 0.6} r={size * 0.3} fill="none" stroke={color} strokeWidth="3" />
              <circle cx={size * 0.5} cy={size * 0.4} r={size * 0.35} fill="none" stroke={color} strokeWidth="3" />
              <circle cx={size * 0.7} cy={size * 0.6} r={size * 0.3} fill="none" stroke={color} strokeWidth="3" />
            </>
          ) : (
            <>
              <circle cx={size * 0.3} cy={size * 0.6} r={size * 0.3} fill={color} />
              <circle cx={size * 0.5} cy={size * 0.4} r={size * 0.35} fill={color} />
              <circle cx={size * 0.7} cy={size * 0.6} r={size * 0.3} fill={color} />
            </>
          )}
        </svg>
      );

    case 'flower':
      return (
        <svg width={size} height={size} style={{ display: 'block' }}>
          {[0, 60, 120, 180, 240, 300].map((angle) => (
            <circle
              key={angle}
              cx={size / 2 + (size * 0.3) * Math.cos((angle * Math.PI) / 180)}
              cy={size / 2 + (size * 0.3) * Math.sin((angle * Math.PI) / 180)}
              r={size * 0.15}
              fill={isOutline ? 'none' : color}
              stroke={isOutline ? color : 'none'}
              strokeWidth={isOutline ? '3' : '0'}
            />
          ))}
          <circle 
            cx={size / 2} 
            cy={size / 2} 
            r={size * 0.1} 
            fill={isOutline ? 'none' : color} 
            stroke={isOutline ? color : 'none'} 
            strokeWidth={isOutline ? '3' : '0'} 
          />
        </svg>
      );

    case 'leaf':
      return (
        <svg width={size} height={size} style={{ display: 'block' }}>
          <path
            d={generateLeafPath(size)}
            fill={isOutline ? 'none' : color}
            stroke={isOutline ? color : 'none'}
            strokeWidth={isOutline ? '3' : '0'}
          />
        </svg>
      );

    case 'trapezoid':
      return (
        <svg width={size} height={size} style={{ display: 'block' }}>
          <polygon
            points={`${size * 0.3},${size * 0.2} ${size * 0.7},${size * 0.2} ${size * 0.9},${size * 0.8} ${size * 0.1},${size * 0.8}`}
            fill={isOutline ? 'none' : color}
            stroke={isOutline ? color : 'none'}
            strokeWidth={isOutline ? '3' : '0'}
          />
        </svg>
      );

    case 'parallelogram':
      return (
        <svg width={size} height={size} style={{ display: 'block' }}>
          <polygon
            points={`${size * 0.3},${size * 0.2} ${size * 0.9},${size * 0.2} ${size * 0.7},${size * 0.8} ${size * 0.1},${size * 0.8}`}
            fill={isOutline ? 'none' : color}
            stroke={isOutline ? color : 'none'}
            strokeWidth={isOutline ? '3' : '0'}
          />
        </svg>
      );

    default:
      return <div style={{ ...baseStyle, borderRadius: '50%' }} />;
  }
};

function generatePentagonPoints(size: number): string {
  const center = size / 2;
  const radius = size / 2.2;
  const points = [];
  for (let i = 0; i < 5; i++) {
    const angle = (i * 72 - 90) * (Math.PI / 180);
    points.push(
      `${center + radius * Math.cos(angle)},${center + radius * Math.sin(angle)}`
    );
  }
  return points.join(' ');
}

function generateHexagonPoints(size: number): string {
  const center = size / 2;
  const radius = size / 2.2;
  const points = [];
  for (let i = 0; i < 6; i++) {
    const angle = (i * 60) * (Math.PI / 180);
    points.push(
      `${center + radius * Math.cos(angle)},${center + radius * Math.sin(angle)}`
    );
  }
  return points.join(' ');
}

function generateHeartPath(size: number): string {
  const s = size;
  return `M${s * 0.5},${s * 0.9} C${s * 0.5},${s * 0.9} ${s * 0.1},${s * 0.4} ${s * 0.1},${s * 0.2} 
           C${s * 0.1},${s * 0.05} ${s * 0.25},${s * 0.05} ${s * 0.35},${s * 0.15} 
           C${s * 0.5},${s * 0.03} ${s * 0.65},${s * 0.15} ${s * 0.65},${s * 0.15} 
           C${s * 0.75},${s * 0.05} ${s * 0.9},${s * 0.05} ${s * 0.9},${s * 0.2} 
           C${s * 0.9},${s * 0.4} ${s * 0.5},${s * 0.9} ${s * 0.5},${s * 0.9} Z`;
}

function generateLeafPath(size: number): string {
  const s = size;
  return `M${s * 0.5},${s * 0.1} Q${s * 0.8},${s * 0.5} ${s * 0.5},${s * 0.9} Q${s * 0.2},${s * 0.5} ${s * 0.5},${s * 0.1}`;
}
