import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest'; // 1. Added Vitest imports
import React from 'react';
import { render, screen, waitFor } from '@testing-library/react';
import { Provider } from 'react-redux';
import { configureStore } from '@reduxjs/toolkit';
import App from './App';
import modalReducer from './store/modalSlice';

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

// 2. Helper to create a Mock Response (Cleaner than typing the whole object)
const createMockResponse = (data: any) => ({
  ok: true,
  json: async () => data,
} as Response);

beforeEach(() => {
  global.fetch = vi.fn(); // 3. Changed jest.fn() to vi.fn()
});

afterEach(() => {
  vi.restoreAllMocks(); // 4. Changed jest.resetAllMocks() to vi.restoreAllMocks()
});

describe('App Component', () => {
  it('renders without crashing', async () => {
    // 5. Changed casting to vi.mocked for Vitest/TypeScript compatibility
    vi.mocked(global.fetch).mockResolvedValueOnce(createMockResponse(mockItems));

    const store = createTestStore();
    const { container } = render(
      <Provider store={store}>
        <App />
      </Provider>
    );
    expect(container).toBeInTheDocument();
  });

  it('renders Container component', async () => {
    vi.mocked(global.fetch).mockResolvedValueOnce(createMockResponse(mockItems));

    const store = createTestStore();
    const { container } = render(
      <Provider store={store}>
        <App />
      </Provider>
    );

    // MuiContainer-root is a Material UI class
    await waitFor(() => {
      const appContainer = container.querySelector('.MuiContainer-root');
      expect(appContainer).toBeInTheDocument();
    });
  });

  it('renders ItemTable component', async () => {
    vi.mocked(global.fetch).mockResolvedValueOnce(createMockResponse(mockItems));

    const store = createTestStore();
    render(
      <Provider store={store}>
        <App />
      </Provider>
    );

    // Using getByRole is the preferred way to find elements via Testing Library
    await waitFor(() => {
      const table = screen.getByRole('table');
      expect(table).toBeInTheDocument();
    });
  });
});
