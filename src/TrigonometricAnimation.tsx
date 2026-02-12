import { useCurrentFrame, useVideoConfig, interpolate } from 'remotion';
import React from 'react';

export const TrigonometricAnimation: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const duration = 5 * fps;
  const progress = interpolate(frame, [0, duration], [0, 4 * Math.PI], {
    extrapolateRight: 'wrap',
  });

  const radius = 150;
  const centerX = 280;
  const centerY = 540;
  const pointX = centerX + radius * Math.cos(progress);
  const pointY = centerY + radius * Math.sin(progress);

  const chartStartX = 500;
  const chartWidth = 1300;
  const chartHeight = 300;

  const sinY = 390;
  const cosY = 690;

  const chartOffset = interpolate(frame, [0, duration], [0, 4 * Math.PI], {
    extrapolateRight: 'wrap',
  });

  const numPoints = 200;

  const sinPoints = [];
  const cosPoints = [];

  for (let i = 0; i <= numPoints; i++) {
    const t = (i / numPoints) * 4 * Math.PI;
    const x = chartStartX + (t / (4 * Math.PI)) * chartWidth;
    sinPoints.push({
      x,
      y: sinY - Math.sin(t) * (chartHeight / 2),
    });
    cosPoints.push({
      x,
      y: cosY + Math.cos(t) * (chartHeight / 2),
    });
  }

  const visibleSinPoints = sinPoints.filter(p => p.x <= chartStartX + (chartOffset / (4 * Math.PI)) * chartWidth);
  const visibleCosPoints = cosPoints.filter(p => p.x <= chartStartX + (chartOffset / (4 * Math.PI)) * chartWidth);

  const getSinFillPath = (points: { x: number; y: number }[]) => {
    if (points.length < 2) return '';
    let path = `M ${points[0].x} ${sinY}`;
    points.forEach(p => {
      path += ` L ${p.x} ${p.y}`;
    });
    path += ` L ${points[points.length - 1].x} ${sinY} Z`;
    return path;
  };

  const getCosFillPath = (points: { x: number; y: number }[]) => {
    if (points.length < 2) return '';
    let path = `M ${points[0].x} ${cosY}`;
    points.forEach(p => {
      path += ` L ${p.x} ${p.y}`;
    });
    path += ` L ${points[points.length - 1].x} ${cosY} Z`;
    return path;
  };

  const getSinLinePath = (points: { x: number; y: number }[]) => {
    return points.map((p, i) => {
      return `${i === 0 ? 'M' : 'L'} ${p.x} ${p.y}`;
    }).join(' ');
  };

  return (
    <div style={{
      width: '100%',
      height: '100%',
      backgroundColor: '#808080',
      fontFamily: 'Arial, sans-serif',
    }}>
      <svg width="1920" height="1080">
        <g transform="translate(0, 0)">
          <rect x="20" y="50" width="1880" height="120" rx="15" fill="#FFD700" />
          <text x="960" y="125" fontSize="48" fontWeight="bold" fill="#000" textAnchor="middle" fontFamily="Arial, sans-serif">
            该如何理解三角函数？
          </text>
          
          <line x1="20" y1="540" x2="1880" y2="540" stroke="#000" strokeWidth="3" />
          <polygon points="1880,540 1860,520 1860,560" fill="#000" />
          
          <line x1="280" y1="200" x2="280" y2="880" stroke="#000" strokeWidth="3" />
          <polygon points="280,200 260,220 300,220" fill="#000" />
          
          <circle cx={centerX} cy={centerY} r={radius} fill="none" stroke="#000" strokeWidth="3" />
          
          <line x1={centerX} y1={centerY} x2={pointX} y2={pointY} stroke="#008800" strokeWidth="3" />
          
          <line x1={centerX} y1={centerY} x2={pointX} y2={centerY} stroke="#CC9900" strokeWidth="3" />
          <line x1={pointX} y1={centerY} x2={pointX} y2={pointY} stroke="#0000FF" strokeWidth="3" />
          
          <polygon
            points={`${centerX},${centerY} ${pointX},${centerY} ${pointX},${pointY}`}
            fill="rgba(0, 136, 0, 0.3)"
            stroke="none"
          />
          
          <circle cx={pointX} cy={pointY} r="8" fill="#FF0000" />
          
          <line x1={chartStartX} y1={sinY - chartHeight / 2} x2={chartStartX + chartWidth} y2={sinY - chartHeight / 2} stroke="#000" strokeWidth="2" />
          <line x1={chartStartX} y1={sinY} x2={chartStartX + chartWidth} y2={sinY} stroke="#000" strokeWidth="3" />
          <line x1={chartStartX} y1={sinY + chartHeight / 2} x2={chartStartX + chartWidth} y2={sinY + chartHeight / 2} stroke="#000" strokeWidth="2" />
          
          <line x1={chartStartX} y1={cosY - chartHeight / 2} x2={chartStartX + chartWidth} y2={cosY - chartHeight / 2} stroke="#000" strokeWidth="2" />
          <line x1={chartStartX} y1={cosY} x2={chartStartX + chartWidth} y2={cosY} stroke="#000" strokeWidth="3" />
          <line x1={chartStartX} y1={cosY + chartHeight / 2} x2={chartStartX + chartWidth} y2={cosY + chartHeight / 2} stroke="#000" strokeWidth="2" />
          
          <line x1={chartStartX} y1={sinY - chartHeight / 2 - 20} x2={chartStartX} y2={cosY + chartHeight / 2 + 20} stroke="#000" strokeWidth="2" />
          <polygon points={`${chartStartX},${sinY - chartHeight / 2 - 20} ${chartStartX - 10},${sinY - chartHeight / 2} ${chartStartX + 10},${sinY - chartHeight / 2}`} fill="#000" />
          
          <line x1={chartStartX + chartWidth} y1={sinY - chartHeight / 2 - 20} x2={chartStartX + chartWidth} y2={cosY + chartHeight / 2 + 20} stroke="#000" strokeWidth="2" />
          <polygon points={`${chartStartX + chartWidth},${cosY + chartHeight / 2 + 20} ${chartStartX + chartWidth - 10},${cosY + chartHeight / 2} ${chartStartX + chartWidth + 10},${cosY + chartHeight / 2}`} fill="#000" />
          
          {visibleSinPoints.length > 1 && (
            <path
              d={getSinFillPath(visibleSinPoints)}
              fill="rgba(0, 150, 255, 0.5)"
            />
          )}
          
          {visibleCosPoints.length > 1 && (
            <path
              d={getCosFillPath(visibleCosPoints)}
              fill="rgba(255, 200, 0, 0.5)"
            />
          )}
          
          {visibleSinPoints.length > 1 && (
            <path
              d={getSinLinePath(visibleSinPoints)}
              fill="none"
              stroke="#0066CC"
              strokeWidth="4"
            />
          )}
          
          {visibleCosPoints.length > 1 && (
            <path
              d={getSinLinePath(visibleCosPoints)}
              fill="none"
              stroke="#CC9900"
              strokeWidth="4"
            />
          )}
          
          {visibleSinPoints.map((p, i) => (
            <circle key={`sin-${i}`} cx={p.x} cy={p.y} r="3" fill="#FFFFFF" />
          ))}
          
          {visibleCosPoints.map((p, i) => (
            <circle key={`cos-${i}`} cx={p.x} cy={p.y} r="3" fill="#FFFFFF" />
          ))}
          
          {visibleSinPoints.length > 0 && (
            <circle cx={visibleSinPoints[visibleSinPoints.length - 1].x} cy={visibleSinPoints[visibleSinPoints.length - 1].y} r="6" fill="#FF0000" />
          )}
          
          {visibleCosPoints.length > 0 && (
            <circle cx={visibleCosPoints[visibleCosPoints.length - 1].x} cy={visibleCosPoints[visibleCosPoints.length - 1].y} r="6" fill="#FF0000" />
          )}
          
          <text x={1150} y={350} fontSize="36" fill="#FFFFFF" fontFamily="Arial, sans-serif">
            f(x) = sin x
          </text>
          
          <text x={1150} y={950} fontSize="36" fill="#FFFFFF" fontFamily="Arial, sans-serif">
            f(x) = cos x
          </text>
        </g>
      </svg>
    </div>
  );
};
