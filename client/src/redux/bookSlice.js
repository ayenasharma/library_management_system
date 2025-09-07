import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import API from "../api";

// Fetch books
export const fetchBooks = createAsyncThunk("books/fetchBooks", async () => {
  const { data } = await API.get("/books");
  return data;
});

// Add a new book (Admin only)
export const addBook = createAsyncThunk("books/addBook", async (bookData) => {
  const { data } = await API.post("/books", bookData);
  return data;
});

// Borrow book
export const borrowBook = createAsyncThunk("books/borrowBook", async (id) => {
  await API.put(`/books/${id}/borrow`);
  return id;
});

// Return book
export const returnBook = createAsyncThunk("books/returnBook", async (id) => {
  await API.put(`/books/${id}/return`);
  return id;
});

const bookSlice = createSlice({
  name: "books",
  initialState: { list: [], loading: false },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchBooks.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchBooks.fulfilled, (state, action) => {
        state.loading = false;
        state.list = action.payload;
      })
      .addCase(addBook.fulfilled, (state, action) => {
        state.list.push(action.payload);
      })
      .addCase(borrowBook.fulfilled, (state, action) => {
        const book = state.list.find((b) => b._id === action.payload);
        if (book) book.available = false;
      })
      .addCase(returnBook.fulfilled, (state, action) => {
        const book = state.list.find((b) => b._id === action.payload);
        if (book) book.available = true;
      });
  },
});

export default bookSlice.reducer;
