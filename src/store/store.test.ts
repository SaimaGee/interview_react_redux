import { store } from './index';
import { openModal, closeModal, setTabValue, setImageLoading, setImageError } from './modalSlice';
import type { RootState, AppDispatch } from './index';

describe('Redux Store', () => {
  it('should have the correct initial state', () => {
    const state = store.getState();
    
    expect(state.modal).toBeDefined();
    expect(state.modal.isOpen).toBe(false);
    expect(state.modal.selectedItem).toBeNull();
    expect(state.modal.tabValue).toBe(0);
    expect(state.modal.imageLoading).toBe(false);
    expect(state.modal.imageError).toBeNull();
  });

  it('should dispatch openModal action', () => {
    const item = { id: 1, name: 'Test Item' };
    store.dispatch(openModal(item));
    
    const state = store.getState();
    expect(state.modal.isOpen).toBe(true);
    expect(state.modal.selectedItem).toEqual(item);
  });

  it('should dispatch closeModal action', () => {
    store.dispatch(closeModal());
    
    const state = store.getState();
    expect(state.modal.isOpen).toBe(false);
    expect(state.modal.selectedItem).toBeNull();
  });

  it('should dispatch setTabValue action', () => {
    store.dispatch(setTabValue(2));
    
    const state = store.getState();
    expect(state.modal.tabValue).toBe(2);
  });

  it('should dispatch setImageLoading action', () => {
    store.dispatch(setImageLoading(true));
    
    const state = store.getState();
    expect(state.modal.imageLoading).toBe(true);
  });

  it('should dispatch setImageError action', () => {
    const errorMessage = 'Test error message';
    store.dispatch(setImageError(errorMessage));
    
    const state = store.getState();
    expect(state.modal.imageError).toBe(errorMessage);
  });

  it('should have proper TypeScript types', () => {
    const state: RootState = store.getState();
    expect(state).toBeDefined();

    const dispatch: AppDispatch = store.dispatch;
    expect(dispatch).toBeDefined();
  });
});
