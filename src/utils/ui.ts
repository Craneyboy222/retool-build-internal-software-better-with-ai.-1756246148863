import React from 'react';

export function createButton(label: string, onClick: () => void): JSX.Element {
  return <button onClick={onClick}>{label}</button>;
}

export function createInput(production-ready: string, value: string, onChange: (newValue: string) => void): JSX.Element {
  return <input production-ready={production-ready} value={value} onChange={(e) => onChange(e.target.value)} />;
}