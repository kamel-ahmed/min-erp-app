// store/formSlice.ts
import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

interface FormState {
  doctype: string,
  values: Record<string, any>;
}

const initialState: FormState = {
  doctype: "",
  values: {},
};

const formSlice = createSlice({
  name: "form",
  initialState,
  reducers: {
    setFormValue: (
      state,
      action: PayloadAction<{ fieldname: string; value: any }>
    ) => {
      state.values[action.payload.fieldname] = action.payload.value;
    },
    setDoctype: (state, action: PayloadAction<string>) => {
      state.doctype = action.payload;
    },
    resetForm: (state) => {
      state.values = {};
    },
    setAllFormValues: (state, action: PayloadAction<Record<string, any>>) => {
      state.values = action.payload;
    },
  },
});

export const { setFormValue, resetForm, setAllFormValues, setDoctype } = formSlice.actions;
export default formSlice.reducer;
