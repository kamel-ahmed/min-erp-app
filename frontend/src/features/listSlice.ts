import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  docs: [],
  filters: [],
};

const listSlice = createSlice({
  name: "list",
  initialState,
  reducers: {
    setList: (state, action) => {
      state.docs = action.payload;
    },
    setFilters: (state, action) => {
      state.filters = action.payload;
    },
  },
});

export const { setList, setFilters } = listSlice.actions;
export default listSlice.reducer;
