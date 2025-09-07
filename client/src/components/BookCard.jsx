import { useDispatch, useSelector } from "react-redux";
import { borrowBook, returnBook } from "../redux/bookSlice";
import { toast } from "react-toastify";
import { useState } from "react";

export default function BookCard({ book }) {
  const dispatch = useDispatch();
  const role = useSelector((state) => state.auth.role);
  const [loading, setLoading] = useState(false);

  const handleBorrow = () => {
    setLoading(true);
    dispatch(borrowBook(book._id))
      .unwrap()
      .then(() => toast.success(`✅ You borrowed "${book.title}"`))
      .catch(() => toast.error("❌ Failed to borrow book."))
      .finally(() => setLoading(false));
  };

  const handleReturn = () => {
    setLoading(true);
    dispatch(returnBook(book._id))
      .unwrap()
      .then(() => toast.info(`📚 You returned "${book.title}"`))
      .catch(() => toast.error("❌ Failed to return book."))
      .finally(() => setLoading(false));
  };

  return (
    <div className="book-card">
      <div>
        <h3>{book.title}</h3>
        <p>by {book.author}</p>
        <p style={{ fontSize: "12px", color: "#666" }}>ISBN: {book.isbn}</p>
        <p className={`status ${book.available ? "available" : "borrowed"}`}>
          {book.available ? "Available" : "Borrowed"}
        </p>
      </div>
      {role === "Member" && (
        <button
          onClick={book.available ? handleBorrow : handleReturn}
          className={book.available ? "borrow" : "return"}
          disabled={loading}
        >
          {loading ? "⏳ Please wait..." : book.available ? "Borrow" : "Return"}
        </button>
      )}
    </div>
  );
}

