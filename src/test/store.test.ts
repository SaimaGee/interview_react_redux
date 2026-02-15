import { describe, it, expect, beforeEach } from 'vitest'; // 1. Add missing Vitest imports
import { store } from '../store/index';
import { openModal, closeModal, setTabValue, setImageLoading, setImageError } from '../store/modalSlice';
import type { RootState, AppDispatch } from '../store/index';

describe('Redux Store Integration', () => {
  
  // 2. CRITICAL: Reset the store state before each test to prevent state leakage
  beforeEach(() => {
    store.dispatch({ type: 'RESET_APP_STATE_FOR_TESTING' }); 
    // Note: If you don't have a reset action, see "Better Approach" below.
  });

  it('should have the correct initial state', () => {
    const state = store.getState();
    
    expect(state.modal).toBeDefined();
    expect(state.modal.isOpen).toBe(false);
    expect(state.modal.selectedItem).toBeNull();
    expect(state.modal.tabValue).toBe(0);
    expect(state.modal.imageLoading).toBe(false);
    expect(state.modal.imageError).toBeNull();
  });

  it('should update state when openModal is dispatched', () => {
    const item = { id: 1, name: 'Test Item' };
    store.dispatch(openModal(item));
    
    const state = store.getState();
    expect(state.modal.isOpen).toBe(true);
    expect(state.modal.selectedItem).toEqual(item);
  });

  it('should clear state when closeModal is dispatched', () => {
    // Manually setup state first
    store.dispatch(openModal({ id: 1 }));
    store.dispatch(closeModal());
    
    const state = store.getState();
    expect(state.modal.isOpen).toBe(false);
    expect(state.modal.selectedItem).toBeNull();
  });

  it('should update tabValue correctly', () => {
    store.dispatch(setTabValue(2));
    
    const state = store.getState();
    expect(state.modal.tabValue).toBe(2);
  });

  it('should handle image loading and error states', () => {
    const errorMessage = 'Test error message';
    
    store.dispatch(setImageLoading(true));
    store.dispatch(setImageError(errorMessage));
    
    const state = store.getState();
    expect(state.modal.imageLoading).toBe(true);
    expect(state.modal.imageError).toBe(errorMessage);
  });

  it('should match the defined RootState type', () => {
    const state: RootState = store.getState();
    expect(state.modal).toBeDefined();

    const dispatch: AppDispatch = store.dispatch;
    expect(typeof dispatch).toBe('function');
  });
});
