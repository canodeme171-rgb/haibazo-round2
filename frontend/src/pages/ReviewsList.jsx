import React, { useEffect, useState } from "react";
import { api } from "../api/client.js";
import ConfirmModal from "../components/ConfirmModal.jsx";
import DataTable from "../components/DataTable.jsx";
import EditModal from "../components/EditModal.jsx";
import Pagination from "../components/Pagination.jsx";

export default function ReviewsList() {
  const [reviews, setReviews] = useState([]);
  const [books, setBooks] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [editing, setEditing] = useState(null);
  const [deleting, setDeleting] = useState(null);
  const [bookId, setBookId] = useState("");
  const [content, setContent] = useState("");
  const pageSize = 5;
  const totalPages = Math.ceil(reviews.length / pageSize);
  const startIndex = (currentPage - 1) * pageSize;
  const visibleReviews = reviews.slice(startIndex, startIndex + pageSize);

  async function loadData() {
    setReviews(await api.get("/reviews/"));
    setBooks(await api.get("/books/"));
    setCurrentPage(1);
  }

  useEffect(() => {
    loadData();
  }, []);

  function openEdit(review) {
    setEditing(review);
    setBookId(String(review.book_id));
    setContent(review.content);
  }

  async function saveEdit(event) {
    event.preventDefault();
    await api.put(`/reviews/${editing.id}`, { book_id: Number(bookId), content });
    setEditing(null);
    setBookId("");
    setContent("");
    loadData();
  }

  async function confirmDelete() {
    await api.delete(`/reviews/${deleting.id}`);
    setDeleting(null);
    loadData();
  }

  return (
    <>
      <DataTable
        columns={[
          { key: "no", label: "No" },
          { key: "book_title", label: "Book" },
          { key: "author_name", label: "Author" },
          { key: "content", label: "Review" },
        ]}
        rows={visibleReviews}
        onEdit={openEdit}
        onDelete={setDeleting}
        startIndex={startIndex}
      />
      <Pagination currentPage={currentPage} totalPages={totalPages} onPageChange={setCurrentPage} />
      <EditModal open={Boolean(editing)} title="Update Review" onClose={() => setEditing(null)}>
        <form className="form" onSubmit={saveEdit}>
          <div className="field">
            <label>Book</label>
            <select value={bookId} onChange={(event) => setBookId(event.target.value)}>
              {books.map((book) => (
                <option key={book.id} value={book.id}>{book.title}</option>
              ))}
            </select>
          </div>
          <div className="field">
            <label>Review</label>
            <textarea value={content} onChange={(event) => setContent(event.target.value)} />
          </div>
          <button className="primary-button">Update</button>
        </form>
      </EditModal>
      <ConfirmModal
        open={Boolean(deleting)}
        title="Delete Review"
        onCancel={() => setDeleting(null)}
        onConfirm={confirmDelete}
      />
    </>
  );
}
