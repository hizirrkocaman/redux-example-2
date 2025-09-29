import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { RootState } from "./store";

const initialState = {
  email: "",
  token: "",
};

const userSlice = createSlice({
  name: "user",
  initialState,
  reducers: {
    login(state, action: PayloadAction<{ email: string }>) {
      state.email = action.payload.email;
      state.token = "12345";
    },
    lgoOff: () => initialState,
  },
});

export const { login, lgoOff } = userSlice.actions;
export default userSlice.reducer;

//selectors =)
export const selectEmail = (state: RootState) => state.user.email;
