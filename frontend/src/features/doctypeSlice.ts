import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

const initialState: { doctypes: any[] } = {
  doctypes: [],
};

const docTypeSlice = createSlice({
  name: "fields",
  initialState,
  reducers: {
    setDoctypeInfo: (state, action: PayloadAction<any>) => {
      state.doctypes = action.payload;
    },
  },
});

export const { setDoctypeInfo } = docTypeSlice.actions;
export default docTypeSlice.reducer;
