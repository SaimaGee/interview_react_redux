import { afterEach, beforeEach, describe, it, expect, vi } from 'vitest';
import { render, screen, waitFor } from '@testing-library/react';
import { Provider } from 'react-redux';
import { configureStore } from '@reduxjs/toolkit';
import ItemTable from './ItemTable';
import modalReducer from '../store/modalSlice';

// 1. Helper to create a Mock Response easily
const createMockResponse = (data: any, ok = true, status = 200) => ({
  ok,
  status,
  json: async () => data,
  headers: new Headers(),
} as Response);

const createTestStore = () => configureStore({
  reducer: { modal: modalReducer },
});

const mockItems = [
  { guid: 'item-1', name: 'Test Item 1', path: 'path/to/item1' },
  { guid: 'item-2', name: 'Test Item 2', path: 'path/to/item2' },
];

beforeEach(() => {
  global.fetch = vi.fn();
});

afterEach(() => {
  vi.restoreAllMocks();
});

describe('ItemTable Component', () => {
  it('renders table with data after loading', async () => {
    // 2. Use the helper for clean, readable mocks
    vi.mocked(global.fetch).mockResolvedValueOnce(createMockResponse(mockItems));

    render(
      <Provider store={createTestStore()}>
        <ItemTable />
      </Provider>
    );

    await waitFor(() => {
      expect(screen.getByRole('table')).toBeInTheDocument();
      expect(screen.getAllByRole('row')).toHaveLength(3); // 1 header + 2 data rows
    });
  });

  it('displays error message on fetch failure', async () => {
    // 3. Mock a failure easily
    vi.mocked(global.fetch).mockResolvedValueOnce(createMockResponse(null, false, 500));

    render(
      <Provider store={createTestStore()}>
        <ItemTable />
      </Provider>
    );

    await waitFor(() => {
      expect(screen.getByText(/API error/i)).toBeInTheDocument();
    });
  });

  it('displays "No items found" when response is empty', async () => {
    vi.mocked(global.fetch).mockResolvedValueOnce(createMockResponse([]));

    render(
      <Provider store={createTestStore()}>
        <ItemTable />
      </Provider>
    );

    await waitFor(() => {
      expect(screen.getByText(/No items found/i)).toBeInTheDocument();
    });
  });
});