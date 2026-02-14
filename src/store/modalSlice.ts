import { createSlice, PayloadAction } from '@reduxjs/toolkit';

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

const initialState: ModalState = {
  isOpen: false,
  selectedItem: null,
  tabValue: 0,
  imageLoading: false,
  imageError: null,
};

const modalSlice = createSlice({
  name: 'modal',
  initialState,
  reducers: {
    openModal: (state, action: PayloadAction<Item>) => {
      state.isOpen = true;
      state.selectedItem = action.payload;
      state.tabValue = 0;
      state.imageError = null;
      state.imageLoading = false;
    },
    closeModal: (state) => {
      state.isOpen = false;
      state.selectedItem = null;
      state.tabValue = 0;
      state.imageLoading = false;
      state.imageError = null;
    },
    setTabValue: (state, action: PayloadAction<number>) => {
      state.tabValue = action.payload;
      state.imageError = null;
      state.imageLoading = false;
    },
    setImageLoading: (state, action: PayloadAction<boolean>) => {
      state.imageLoading = action.payload;
    },
    setImageError: (state, action: PayloadAction<string | null>) => {
      state.imageError = action.payload;
    },
  },
});

export const { openModal, closeModal, setTabValue, setImageLoading, setImageError } = modalSlice.actions;
export default modalSlice.reducer;
