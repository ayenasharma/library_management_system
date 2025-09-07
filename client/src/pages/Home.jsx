import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchBooks, addBook } from "../redux/bookSlice";
import { toast } from "react-toastify";
import BookCard from "../components/BookCard";
import Navbar from "../components/Navbar";

export default function Home() {
  const dispatch = useDispatch();
  const { list, loading } = useSelector((state) => state.books);
  const { role } = useSelector((state) => state.auth);

  const [newBook, setNewBook] = useState({ title: "", author: "", isbn: "" });
  const [search, setSearch] = useState("");

  useEffect(() => {
    dispatch(fetchBooks());
  }, [dispatch]);

  const filteredBooks = list.filter(
    (b) =>
      b.title.toLowerCase().includes(search.toLowerCase()) ||
      b.author.toLowerCase().includes(search.toLowerCase())
  );

  const handleAddBook = (e) => {
    e.preventDefault();

    // validation
    if (!newBook.title || !newBook.author || !newBook.isbn) {
      toast.error("❌ Please fill all fields.");
      return;
    }

    dispatch(addBook(newBook))
      .unwrap()
      .then(() => toast.success(`✅ Book "${newBook.title}" added successfully!`))
      .catch(() => toast.error("❌ Failed to add book."));
    setNewBook({ title: "", author: "", isbn: "" });
  };

  return (
    <>
      <Navbar />
      <div className="container">
        <input
          type="text"
          placeholder="🔍 Search by title/author..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="search-input"
        />

        {loading ? (
          <div className="spinner"></div>
        ) : filteredBooks.length === 0 ? (
          <p className="empty-state">📭 No books found.</p>
        ) : (
          <div className="books-grid">
            {filteredBooks.map((book) => (
              <BookCard key={book._id} book={book} />
            ))}
          </div>
        )}

        {role === "Admin" && (
          <form onSubmit={handleAddBook} className="add-book">
            <h3>➕ Add New Book</h3>
            <input
              type="text"
              placeholder="Title"
              value={newBook.title}
              onChange={(e) => setNewBook({ ...newBook, title: e.target.value })}
              required
            />
            <input
              type="text"
              placeholder="Author"
              value={newBook.author}
              onChange={(e) => setNewBook({ ...newBook, author: e.target.value })}
              required
            />
            <input
              type="text"
              placeholder="ISBN"
              value={newBook.isbn}
              onChange={(e) => setNewBook({ ...newBook, isbn: e.target.value })}
              required
            />
            <button type="submit">Add Book</button>
          </form>
        )}
      </div>
    </>
  );
}
