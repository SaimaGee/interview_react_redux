import React from 'react';
import { render, screen, waitFor, within } from '@testing-library/react';
import { Provider } from 'react-redux';
import { configureStore } from '@reduxjs/toolkit';
import ItemTable from './ItemTable';
import modalReducer from '../store/modalSlice';
import { afterEach, beforeEach, describe, it, expect, vi } from 'vitest';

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
    property1: 'value1',
    property2: 'value2',
  },
  {
    guid: 'item-2',
    name: 'Test Item 2',
    path: 'path/to/item2',
    property1: 'value1',
    property2: 'value2',
  },
];

beforeEach(() => {
  global.fetch = vi.fn();
});

afterEach(() => {
  jest.resetAllMocks();
});

describe('ItemTable Component', () => {
  it('renders without crashing', () => {
    (global.fetch as jest.Mock).mockResolvedValueOnce({
      ok: true,
      json: async () => mockItems,
    });

    const store = createTestStore();
    const { container } = render(
      <Provider store={store}>
        <ItemTable />
      </Provider>
    );
    expect(container).toBeInTheDocument();
  });

  it('displays loading state initially', () => {
    (global.fetch as jest.Mock).mockImplementationOnce(
      () => new Promise(() => {}) // Never resolves
    );

    const store = createTestStore();
    const { container } = render(
      <Provider store={store}>
        <ItemTable />
      </Provider>
    );

    const progressIndicator = container.querySelector('[role="progressbar"]');
    expect(progressIndicator).toBeInTheDocument();
  });

  it('renders table with data after loading', async () => {
    (global.fetch as jest.Mock).mockResolvedValueOnce({
      ok: true,
      json: async () => mockItems,
    });

    const store = createTestStore();
    render(
      <Provider store={store}>
        <ItemTable />
      </Provider>
    );

    await waitFor(() => {
      const table = screen.getByRole('table');
      expect(table).toBeInTheDocument();
    });
  });

  it('renders table headers correctly', async () => {
    (global.fetch as jest.Mock).mockResolvedValueOnce({
      ok: true,
      json: async () => mockItems,
    });

    const store = createTestStore();
    render(
      <Provider store={store}>
        <ItemTable />
      </Provider>
    );

    await waitFor(() => {
      const headerCells = screen.getAllByRole('columnheader');
      expect(headerCells.length).toBe(3); // guid, name, path
    });
  });

  it('renders table body with rows', async () => {
    (global.fetch as jest.Mock).mockResolvedValueOnce({
      ok: true,
      json: async () => mockItems,
    });

    const store = createTestStore();
    render(
      <Provider store={store}>
        <ItemTable />
      </Provider>
    );

    await waitFor(() => {
      const rows = screen.getAllByRole('row');
      expect(rows.length).toBe(3); // 1 header + 2 data rows
    });
  });

  it('displays error message on fetch failure', async () => {
    (global.fetch as jest.Mock).mockResolvedValueOnce({
      ok: false,
      status: 500,
    });

    const store = createTestStore();
    render(
      <Provider store={store}>
        <ItemTable />
      </Provider>
    );

    await waitFor(() => {
      const errorContainer = screen.getByText(/API error/i);
      expect(errorContainer).toBeInTheDocument();
    });
  });

  it('displays "No items found" when response is empty', async () => {
    (global.fetch as jest.Mock).mockResolvedValueOnce({
      ok: true,
      json: async () => [],
    });

    const store = createTestStore();
    render(
      <Provider store={store}>
        <ItemTable />
      </Provider>
    );

    await waitFor(() => {
      expect(screen.getByText(/No items found/i)).toBeInTheDocument();
    });
  });

  it('renders modal closed initially', () => {
    (global.fetch as jest.Mock).mockResolvedValueOnce({
      ok: true,
      json: async () => mockItems,
    });

    const store = createTestStore();
    const { container } = render(
      <Provider store={store}>
        <ItemTable />
      </Provider>
    );

    const modal = container.querySelector('[role="dialog"]');
    expect(modal).not.toBeInTheDocument();
  });

  it('applies correct CSS class to table container', async () => {
    (global.fetch as jest.Mock).mockResolvedValueOnce({
      ok: true,
      json: async () => mockItems,
    });

    const store = createTestStore();
    const { container } = render(
      <Provider store={store}>
        <ItemTable />
      </Provider>
    );

    await waitFor(() => {
      const itemTableContainer = container.querySelector('.item-table-container');
      expect(itemTableContainer).toBeInTheDocument();
    });
  });

  it('renders table container with Paper component', async () => {
    (global.fetch as jest.Mock).mockResolvedValueOnce({
      ok: true,
      json: async () => mockItems,
    });

    const store = createTestStore();
    const { container } = render(
      <Provider store={store}>
        <ItemTable />
      </Provider>
    );

    await waitFor(() => {
      const paper = container.querySelector('.MuiPaper-root');
      expect(paper).toBeInTheDocument();
    });
  });

  it('integrates with Redux store', () => {
    (global.fetch as jest.Mock).mockResolvedValueOnce({
      ok: true,
      json: async () => mockItems,
    });

    const store = createTestStore();
    render(
      <Provider store={store}>
        <ItemTable />
      </Provider>
    );

    const state = store.getState();
    expect(state.modal).toBeDefined();
    expect(state.modal.isOpen).toBe(false);
  });

  describe('Modal interactions', () => {
    it('should not display modal when isOpen is false', () => {
      (global.fetch as jest.Mock).mockResolvedValueOnce({
        ok: true,
        json: async () => mockItems,
      });

      const store = createTestStore();
      const { container } = render(
        <Provider store={store}>
          <ItemTable />
        </Provider>
      );

      const modal = container.querySelector('[role="dialog"]');
      expect(modal).not.toBeInTheDocument();
    });
  });

  describe('Accessibility', () => {
    it('table should have proper ARIA roles when data is loaded', async () => {
      (global.fetch as jest.Mock).mockResolvedValueOnce({
        ok: true,
        json: async () => mockItems,
      });

      const store = createTestStore();
      render(
        <Provider store={store}>
          <ItemTable />
        </Provider>
      );

      await waitFor(() => {
        const table = screen.getByRole('table');
        expect(table).toBeInTheDocument();
      });
    });

    it('should have proper row structure', async () => {
      (global.fetch as jest.Mock).mockResolvedValueOnce({
        ok: true,
        json: async () => mockItems,
      });

      const store = createTestStore();
      render(
        <Provider store={store}>
          <ItemTable />
        </Provider>
      );

      await waitFor(() => {
        const rows = screen.getAllByRole('row');
        expect(rows.length).toBeGreaterThan(0);
      });
    });

    it('column headers should have correct text', async () => {
      (global.fetch as jest.Mock).mockResolvedValueOnce({
        ok: true,
        json: async () => mockItems,
      });

      const store = createTestStore();
      render(
        <Provider store={store}>
          <ItemTable />
        </Provider>
      );

      await waitFor(() => {
        expect(screen.getByText('GUID')).toBeInTheDocument();
        expect(screen.getByText('Name')).toBeInTheDocument();
        expect(screen.getByText('Path')).toBeInTheDocument();
      });
    });
  });
});
