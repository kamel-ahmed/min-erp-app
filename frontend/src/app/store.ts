import { configureStore } from "@reduxjs/toolkit";
import doctypeReducer from "../features/doctypeSlice";
import formReducer from "../features/formSlice";
import listReducer from "../features/listSlice";
export const store = configureStore({
  reducer: {
    sidemenu: doctypeReducer,
    form: formReducer,
    list: listReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
