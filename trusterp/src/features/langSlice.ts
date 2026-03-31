import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

const initialState = {
  lang: frappe.boot.lang || "en",
};

const langSlice = createSlice({
  name: "lang",
  initialState,
  reducers: {
    setLang: (state, action: PayloadAction<string>) => {
      state.lang = action.payload;
    },
  },
});

export const { setLang } = langSlice.actions;
export default langSlice.reducer;
