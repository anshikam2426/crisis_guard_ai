import { configureStore, createSlice } from '@reduxjs/toolkit';

const initialState = {
  user: null,
  currentResult: null,
  evidenceList: [],
  loading: false
};

const appSlice = createSlice({
  name: 'app',
  initialState,
  reducers: {
    setUser: (state, action) => {
      state.user = action.payload;
    },
    setCurrentResult: (state, action) => {
      state.currentResult = action.payload;
    },
    setEvidenceList: (state, action) => {
      state.evidenceList = action.payload;
    },
    setLoading: (state, action) => {
      state.loading = action.payload;
    }
  }
});

export const { setUser, setCurrentResult, setEvidenceList, setLoading } = appSlice.actions;
export const store = configureStore({
  reducer: appSlice.reducer
});