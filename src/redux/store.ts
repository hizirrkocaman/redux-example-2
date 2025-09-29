import { configureStore } from "@reduxjs/toolkit";
import counterReducer from "./counterSlice";
import userReducer from "./userSlice";
import {
  useDispatch,
  useSelector,
  type TypedUseSelectorHook,
} from "react-redux";

export const store = configureStore({
  reducer: {
    counter: counterReducer,
    user: userReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;

// Bu hook'lar sayesinde tip güvenliğini arttırıyorum. Nasıl?
// Redux'ın sağladığı any yerine bu uygulama içerisindeki type'ı kullanıyorum
// Böylece bana any değil, belirlediğim type dönüyor. Fevkalade!
export const useAppDispatch: () => AppDispatch = useDispatch;
export const useAppSelector: TypedUseSelectorHook<RootState> = useSelector;
