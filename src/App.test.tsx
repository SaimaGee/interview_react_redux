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

beforeEach(() => {
  global.fetch = jest.fn();
});

afterEach(() => {
  jest.resetAllMocks();
});

describe('App Component', () => {
  it('renders without crashing', () => {
    (global.fetch as jest.Mock).mockResolvedValueOnce({
      ok: true,
      json: async () => mockItems,
    });

    const store = createTestStore();
    const { container } = render(
      <Provider store={store}>
        <App />
      </Provider>
    );
    expect(container).toBeInTheDocument();
  });

  it('renders Container component', async () => {
    (global.fetch as jest.Mock).mockResolvedValueOnce({
      ok: true,
      json: async () => mockItems,
    });

    const store = createTestStore();
    const { container } = render(
      <Provider store={store}>
        <App />
      </Provider>
    );

    await waitFor(() => {
      const appContainer = container.querySelector('.MuiContainer-root');
      expect(appContainer).toBeInTheDocument();
    });
  });

  it('renders ItemTable component', async () => {
    (global.fetch as jest.Mock).mockResolvedValueOnce({
      ok: true,
      json: async () => mockItems,
    });

    const store = createTestStore();
    const { container } = render(
      <Provider store={store}>
        <App />
      </Provider>
    );

    await waitFor(() => {
      const table = screen.getByRole('table');
      expect(table).toBeInTheDocument();
    });
  });
});
