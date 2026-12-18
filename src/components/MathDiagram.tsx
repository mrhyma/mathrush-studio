import React from 'react';
import { QuestionDiagram } from '../curriculum/types';

export const MathDiagram: React.FC<{ diagram: QuestionDiagram }> = ({ diagram }) => {
  if (diagram.type === 'right-triangle') {
    return (
      <svg viewBox="0 0 220 130" className="mx-auto mt-3 h-28 w-auto" role="img" aria-label="Right triangle diagram">
        <polygon points="45,105 175,105 45,25" fill="rgba(217,70,239,0.12)" stroke="#e879f9" strokeWidth="2.5" strokeLinejoin="round" />
        <polyline points="45,91 59,91 59,105" fill="none" stroke="#22d3ee" strokeWidth="2" />
        <text x="24" y="68" fill="#f8fafc" fontSize="13" fontWeight="bold" textAnchor="middle">{diagram.a}</text>
        <text x="110" y="122" fill="#f8fafc" fontSize="13" fontWeight="bold" textAnchor="middle">{diagram.b}</text>
        <text x="122" y="58" fill="#fde047" fontSize="13" fontWeight="bold" textAnchor="middle">{diagram.c}</text>
      </svg>
    );
  }

  if (diagram.type === 'angle-line') {
    return (
      <svg viewBox="0 0 220 105" className="mx-auto mt-3 h-24 w-auto" role="img" aria-label="Supplementary angles diagram">
        <line x1="20" y1="82" x2="200" y2="82" stroke="#94a3b8" strokeWidth="2.5" strokeLinecap="round" />
        <line x1="110" y1="82" x2="158" y2="22" stroke="#e879f9" strokeWidth="2.5" strokeLinecap="round" />
        <path d="M 88 82 A 22 22 0 0 1 124 64" fill="none" stroke="#22d3ee" strokeWidth="2" />
        <path d="M 124 64 A 22 22 0 0 1 132 82" fill="none" stroke="#fde047" strokeWidth="2" />
        <text x="72" y="62" fill="#22d3ee" fontSize="13" fontWeight="bold" textAnchor="middle">{diagram.a}</text>
        <text x="150" y="68" fill="#fde047" fontSize="13" fontWeight="bold" textAnchor="middle">{diagram.b}</text>
      </svg>
    );
  }

  if (diagram.type === 'angle-right') {
    return (
      <svg viewBox="0 0 180 110" className="mx-auto mt-3 h-24 w-auto" role="img" aria-label="Complementary angles diagram">
        <polyline points="45,18 45,90 145,90" fill="none" stroke="#94a3b8" strokeWidth="2.5" strokeLinecap="round" />
        <polyline points="45,76 59,76 59,90" fill="none" stroke="#22d3ee" strokeWidth="1.8" />
        <line x1="45" y1="90" x2="128" y2="35" stroke="#e879f9" strokeWidth="2.5" strokeLinecap="round" />
        <text x="72" y="48" fill="#22d3ee" fontSize="13" fontWeight="bold">{diagram.a}</text>
        <text x="98" y="80" fill="#fde047" fontSize="13" fontWeight="bold">{diagram.b}</text>
      </svg>
    );
  }

  if (diagram.type === 'angle-triangle') {
    return (
      <svg viewBox="0 0 220 120" className="mx-auto mt-3 h-24 w-auto" role="img" aria-label="Triangle angles diagram">
        <polygon points="35,100 185,100 105,22" fill="rgba(34,211,238,0.1)" stroke="#22d3ee" strokeWidth="2.5" strokeLinejoin="round" />
        <text x="64" y="92" fill="#f8fafc" fontSize="12" fontWeight="bold">{diagram.a}</text>
        <text x="142" y="92" fill="#f8fafc" fontSize="12" fontWeight="bold">{diagram.b}</text>
        <text x="105" y="46" fill="#fde047" fontSize="12" fontWeight="bold" textAnchor="middle">{diagram.c}</text>
      </svg>
    );
  }

  if (diagram.type === 'cylinder') {
    return (
      <svg viewBox="0 0 180 125" className="mx-auto mt-3 h-26 w-auto" role="img" aria-label={diagram.isCone ? 'Cone diagram' : 'Cylinder diagram'}>
        {diagram.isCone ? (
          <g>
            <ellipse cx="90" cy="96" rx="42" ry="12" fill="rgba(16,185,129,0.18)" stroke="#34d399" strokeWidth="2" />
            <line x1="48" y1="96" x2="90" y2="20" stroke="#34d399" strokeWidth="2.5" />
            <line x1="132" y1="96" x2="90" y2="20" stroke="#34d399" strokeWidth="2.5" />
            <line x1="90" y1="20" x2="90" y2="96" stroke="#fde047" strokeWidth="1.5" strokeDasharray="3 3" />
            <line x1="90" y1="96" x2="132" y2="96" stroke="#22d3ee" strokeWidth="2" />
            <text x="100" y="62" fill="#fde047" fontSize="12" fontWeight="bold">h={diagram.h}</text>
            <text x="110" y="114" fill="#22d3ee" fontSize="12" fontWeight="bold" textAnchor="middle">r={diagram.r}</text>
          </g>
        ) : (
          <g>
            <ellipse cx="90" cy="96" rx="40" ry="11" fill="rgba(16,185,129,0.18)" stroke="#34d399" strokeWidth="2" />
            <line x1="50" y1="30" x2="50" y2="96" stroke="#34d399" strokeWidth="2.5" />
            <line x1="130" y1="30" x2="130" y2="96" stroke="#34d399" strokeWidth="2.5" />
            <ellipse cx="90" cy="30" rx="40" ry="11" fill="rgba(16,185,129,0.28)" stroke="#34d399" strokeWidth="2.5" />
            <line x1="90" y1="30" x2="130" y2="30" stroke="#22d3ee" strokeWidth="2" />
            <text x="110" y="24" fill="#22d3ee" fontSize="12" fontWeight="bold" textAnchor="middle">r={diagram.r}</text>
            <text x="148" y="66" fill="#fde047" fontSize="12" fontWeight="bold">h={diagram.h}</text>
          </g>
        )}
      </svg>
    );
  }

  // slope-grid
  const { x1, y1, x2, y2 } = diagram;
  const maxCoord = Math.max(6, Math.abs(x1), Math.abs(x2), Math.abs(y1), Math.abs(y2)) + 1;
  const toSvgX = (x: number) => 90 + (x / maxCoord) * 70;
  const toSvgY = (y: number) => 65 - (y / maxCoord) * 52;

  return (
    <svg viewBox="0 0 180 130" className="mx-auto mt-3 h-28 w-auto" role="img" aria-label="Coordinate plane slope diagram">
      <line x1="15" y1="65" x2="165" y2="65" stroke="rgba(255,255,255,0.25)" strokeWidth="1.5" />
      <line x1="90" y1="10" x2="90" y2="120" stroke="rgba(255,255,255,0.25)" strokeWidth="1.5" />
      <line
        x1={toSvgX(x1)}
        y1={toSvgY(y1)}
        x2={toSvgX(x2)}
        y2={toSvgY(y2)}
        stroke="#f59e0b"
        strokeWidth="2.5"
      />
      <circle cx={toSvgX(x1)} cy={toSvgY(y1)} r="4" fill="#22d3ee" />
      <circle cx={toSvgX(x2)} cy={toSvgY(y2)} r="4" fill="#e879f9" />
    </svg>
  );
};
