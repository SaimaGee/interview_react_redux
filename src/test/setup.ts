import '@testing-library/jest-dom';
import { vi } from 'vitest';
import React from 'react';

// Mock Material-UI styles
vi.mock('@material-ui/core/styles', () => ({
  makeStyles: () => () => ({}),
  createStyles: (styles: any) => styles,
}));

// Mock the entire Material-UI Container
vi.mock('@material-ui/core/Container', () => ({
  default: ({ children }: { children: React.ReactNode }) => 
    React.createElement('div', { 
      'data-testid': 'mui-container',
      className: 'MuiContainer-root' 
    }, children)
}));

// Mock window.matchMedia (required by Material-UI)
Object.defineProperty(window, 'matchMedia', {
  writable: true,
  value: vi.fn().mockImplementation(query => ({
    matches: false,
    media: query,
    onchange: null,
    addListener: vi.fn(),
    removeListener: vi.fn(),
    addEventListener: vi.fn(),
    removeEventListener: vi.fn(),
    dispatchEvent: vi.fn(),
  })),
});