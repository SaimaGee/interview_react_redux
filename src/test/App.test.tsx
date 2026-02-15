/**
 * @vitest-environment jsdom
 */

import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest';
import React from 'react';
import { render, screen, waitFor } from '@testing-library/react';
import { Provider } from 'react-redux';
import { configureStore } from '@reduxjs/toolkit';
import App from '../App';
import modalReducer from '../store/modalSlice';

// Mock the ItemTable component
vi.mock('./components/ItemTable', () => ({
  default: () => <div data-testid="mock-item-table">Mock ItemTable</div>
}));

const createTestStore = () => {
  return configureStore({
    reducer: {
      modal: modalReducer,
    },
  });
};

const mockItems = [
  {
    guid: 'item-1',
    name: 'Test Item 1',
    path: 'path/to/item1',
  },
];

const createMockResponse = (data: any, ok = true, status = 200) => ({
  ok,
  status,
  json: async () => data,
  headers: new Headers(),
} as Response);

beforeEach(() => {
  global.fetch = vi.fn();
});

afterEach(() => {
  vi.restoreAllMocks();
});

describe('App Component', () => {
  it('renders without crashing', async () => {
    vi.mocked(global.fetch).mockResolvedValueOnce(createMockResponse(mockItems));

    const store = createTestStore();
    const { container } = render(
      <Provider store={store}>
        <App />
      </Provider>
    );
    
    // Wait for any async operations
    await waitFor(() => {
      expect(container).toBeInTheDocument();
    });
  });

  it('renders Container component', async () => {
    vi.mocked(global.fetch).mockResolvedValueOnce(createMockResponse(mockItems));

    const store = createTestStore();
    render(
      <Provider store={store}>
        <App />
      </Provider>
    );

    await waitFor(() => {
      expect(screen.getByTestId('mock-item-table')).toBeInTheDocument();
    });
  });
});