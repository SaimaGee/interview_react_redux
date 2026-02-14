import {
  default as modalReducer,
  openModal,
  closeModal,
  setTabValue,
  setImageLoading,
  setImageError,
} from './modalSlice';

interface Item {
  [key: string]: any;
}

interface ModalState {
  isOpen: boolean;
  selectedItem: Item | null;
  tabValue: number;
  imageLoading: boolean;
  imageError: string | null;
}

describe('modalSlice reducer', () => {
  const initialState: ModalState = {
    isOpen: false,
    selectedItem: null,
    tabValue: 0,
    imageLoading: false,
    imageError: null,
  };

  it('should return the initial state', () => {
    expect(modalReducer(undefined, { type: 'unknown' })).toEqual(initialState);
  });

  describe('openModal action', () => {
    it('should set isOpen to true and store selected item', () => {
      const item: Item = { id: 1, name: 'Test Item' };
      const state = modalReducer(initialState, openModal(item));

      expect(state.isOpen).toBe(true);
      expect(state.selectedItem).toEqual(item);
      expect(state.tabValue).toBe(0);
      expect(state.imageError).toBeNull();
      expect(state.imageLoading).toBe(false);
    });

    it('should reset tabValue, imageLoading, and imageError when opening modal', () => {
      const previousState: ModalState = {
        isOpen: true,
        selectedItem: { id: 1, name: 'Previous Item' },
        tabValue: 2,
        imageLoading: true,
        imageError: 'Previous error',
      };

      const item: Item = { id: 2, name: 'New Item' };
      const state = modalReducer(previousState, openModal(item));

      expect(state.isOpen).toBe(true);
      expect(state.selectedItem).toEqual(item);
      expect(state.tabValue).toBe(0);
      expect(state.imageLoading).toBe(false);
      expect(state.imageError).toBeNull();
    });
  });

  describe('closeModal action', () => {
    it('should set isOpen to false and clear state', () => {
      const previousState: ModalState = {
        isOpen: true,
        selectedItem: { id: 1, name: 'Test Item' },
        tabValue: 1,
        imageLoading: true,
        imageError: 'An error',
      };

      const state = modalReducer(previousState, closeModal());

      expect(state.isOpen).toBe(false);
      expect(state.selectedItem).toBeNull();
      expect(state.tabValue).toBe(0);
      expect(state.imageLoading).toBe(false);
      expect(state.imageError).toBeNull();
    });
  });

  describe('setTabValue action', () => {
    it('should set tabValue and clear image state', () => {
      const previousState: ModalState = {
        isOpen: true,
        selectedItem: { id: 1, name: 'Test Item' },
        tabValue: 0,
        imageLoading: true,
        imageError: 'An error',
      };

      const state = modalReducer(previousState, setTabValue(2));

      expect(state.tabValue).toBe(2);
      expect(state.imageError).toBeNull();
      expect(state.imageLoading).toBe(false);
      expect(state.isOpen).toBe(true);
      expect(state.selectedItem).toEqual(previousState.selectedItem);
    });

    it('should handle different tab values', () => {
      const state1 = modalReducer(initialState, setTabValue(0));
      expect(state1.tabValue).toBe(0);

      const state2 = modalReducer(state1, setTabValue(1));
      expect(state2.tabValue).toBe(1);

      const state3 = modalReducer(state2, setTabValue(5));
      expect(state3.tabValue).toBe(5);
    });
  });

  describe('setImageLoading action', () => {
    it('should set imageLoading to true', () => {
      const state = modalReducer(initialState, setImageLoading(true));
      expect(state.imageLoading).toBe(true);
    });

    it('should set imageLoading to false', () => {
      const previousState: ModalState = {
        ...initialState,
        imageLoading: true,
      };
      const state = modalReducer(previousState, setImageLoading(false));
      expect(state.imageLoading).toBe(false);
    });

    it('should preserve other state when setting imageLoading', () => {
      const previousState: ModalState = {
        isOpen: true,
        selectedItem: { id: 1, name: 'Test Item' },
        tabValue: 1,
        imageLoading: false,
        imageError: null,
      };

      const state = modalReducer(previousState, setImageLoading(true));

      expect(state.imageLoading).toBe(true);
      expect(state.isOpen).toBe(previousState.isOpen);
      expect(state.selectedItem).toEqual(previousState.selectedItem);
      expect(state.tabValue).toBe(previousState.tabValue);
      expect(state.imageError).toBe(previousState.imageError);
    });
  });

  describe('setImageError action', () => {
    it('should set imageError to a string', () => {
      const errorMessage = 'Failed to load image';
      const state = modalReducer(initialState, setImageError(errorMessage));
      expect(state.imageError).toBe(errorMessage);
    });

    it('should set imageError to null', () => {
      const previousState: ModalState = {
        ...initialState,
        imageError: 'An error',
      };
      const state = modalReducer(previousState, setImageError(null));
      expect(state.imageError).toBeNull();
    });

    it('should preserve other state when setting imageError', () => {
      const previousState: ModalState = {
        isOpen: true,
        selectedItem: { id: 1, name: 'Test Item' },
        tabValue: 1,
        imageLoading: true,
        imageError: null,
      };

      const errorMessage = 'New error';
      const state = modalReducer(previousState, setImageError(errorMessage));

      expect(state.imageError).toBe(errorMessage);
      expect(state.isOpen).toBe(previousState.isOpen);
      expect(state.selectedItem).toEqual(previousState.selectedItem);
      expect(state.tabValue).toBe(previousState.tabValue);
      expect(state.imageLoading).toBe(previousState.imageLoading);
    });
  });

  describe('multiple actions sequence', () => {
    it('should handle a sequence of actions', () => {
      let state = initialState;

      const item: Item = { id: 1, name: 'Test Item' };
      state = modalReducer(state, openModal(item));
      expect(state.isOpen).toBe(true);

      state = modalReducer(state, setTabValue(1));
      expect(state.tabValue).toBe(1);

      state = modalReducer(state, setImageLoading(true));
      expect(state.imageLoading).toBe(true);

      state = modalReducer(state, setImageError('Error occurred'));
      expect(state.imageError).toBe('Error occurred');

      state = modalReducer(state, closeModal());
      expect(state.isOpen).toBe(false);
      expect(state.selectedItem).toBeNull();
    });
  });
});
