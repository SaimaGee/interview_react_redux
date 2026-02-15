import { describe, it, expect } from 'vitest'; // Missing imports
import modalReducer, { // Ensure default import for reducer
  openModal,
  closeModal,
  setTabValue,
  setImageLoading,
  setImageError,
} from '../store/modalSlice';

// 1. Defined Interfaces to match your slice logic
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
    // 2. Updated to use a standard Redux "init" action check
    expect(modalReducer(undefined, { type: '@@INIT' })).toEqual(initialState);
  });

  describe('openModal action', () => {
    it('should set isOpen to true and store selected item', () => {
      const item: Item = { id: 1, name: 'Test Item' };
      const state = modalReducer(initialState, openModal(item));

      expect(state.isOpen).toBe(true);
      expect(state.selectedItem).toEqual(item);
      // Logic check: Ensure your slice resets these on open
      expect(state.tabValue).toBe(0);
      expect(state.imageError).toBeNull();
    });

    it('should reset state when opening modal with new item', () => {
      const previousState: ModalState = {
        isOpen: true,
        selectedItem: { id: 1, name: 'Old Item' },
        tabValue: 2,
        imageLoading: true,
        imageError: 'Old error',
      };

      const newItem: Item = { id: 2, name: 'New Item' };
      const state = modalReducer(previousState, openModal(newItem));

      expect(state.selectedItem).toEqual(newItem);
      expect(state.tabValue).toBe(0);
      expect(state.imageLoading).toBe(false);
      expect(state.imageError).toBeNull();
    });
  });

  describe('closeModal action', () => {
    it('should set isOpen to false and clear state', () => {
      const activeState: ModalState = {
        isOpen: true,
        selectedItem: { id: 1 },
        tabValue: 1,
        imageLoading: true,
        imageError: 'error',
      };

      const state = modalReducer(activeState, closeModal());

      expect(state.isOpen).toBe(false);
      expect(state.selectedItem).toBeNull();
      expect(state.tabValue).toBe(0);
      expect(state.imageError).toBeNull();
    });
  });

  describe('setTabValue action', () => {
    it('should update tabValue and reset image state', () => {
      const state = modalReducer(
        { ...initialState, imageError: 'prev error' }, 
        setTabValue(2)
      );
      expect(state.tabValue).toBe(2);
      expect(state.imageError).toBeNull();
    });
  });

  describe('setImageLoading and Error', () => {
    it('should update image status independently', () => {
      let state = modalReducer(initialState, setImageLoading(true));
      expect(state.imageLoading).toBe(true);

      state = modalReducer(state, setImageError('failed'));
      expect(state.imageError).toBe('failed');
      // Ensure loading state wasn't overwritten by error action unless intended
      expect(state.imageLoading).toBe(true); 
    });
  });
});