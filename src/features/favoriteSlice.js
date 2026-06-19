import { createSlice } from "@reduxjs/toolkit";
const initialState = JSON.parse(localStorage.getItem("favorites")) || [];

const favoriteSlice = createSlice({
  name: "favorites",
  initialState,
  reducers: {
    addFavorite: (state, action) => {
      const exists = state.find((movie) => movie.id === action.payload.id);
      if (!exists) {
        state.push(action.payload);
       
        localStorage.setItem("favorites", JSON.stringify(state));
      }
    },
    removeFavorite: (state, action) => {
      const updatedState = state.filter((movie) => movie.id !== action.payload);
      
      localStorage.setItem("favorites", JSON.stringify(updatedState));
      return updatedState;
    },
  },
});

export const { addFavorite, removeFavorite } = favoriteSlice.actions;
export default favoriteSlice.reducer;