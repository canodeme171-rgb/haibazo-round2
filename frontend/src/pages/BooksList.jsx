import React, { useEffect, useState } from "react";
import { api } from "../api/client.js";
import ConfirmModal from "../components/ConfirmModal.jsx";
import DataTable from "../components/DataTable.jsx";
import EditModal from "../components/EditModal.jsx";
import Pagination from "../components/Pagination.jsx";
 
export default function BooksList() {
  const [books, setBooks] = useState([]);
  const [authors, setAuthors] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [editing, setEditing] = useState(null);
  const [deleting, setDeleting] = useState(null);
  const [title, setTitle] = useState("");
  const [authorId, setAuthorId] = useState("");
  const pageSize = 5;
  const totalPages = Math.ceil(books.length / pageSize);
  const startIndex = (currentPage - 1) * pageSize;
  const visibleBooks = books.slice(startIndex, startIndex + pageSize);
 
  async function loadData() {
    setBooks(await api.get("/books/"));
    setAuthors(await api.get("/authors/"));
    setCurrentPage(1);
  }
 
  useEffect(() => {
    loadData();
  }, []);
 
  function openEdit(book) {
    setEditing(book);
    setTitle(book.title);
    setAuthorId(String(book.author_id));
  }
 
  async function saveEdit(event) {
    event.preventDefault();
    await api.put(`/books/${editing.id}`, { title, author_id: Number(authorId) });
    setEditing(null);
    loadData();
  }
 
  async function confirmDelete() {
    await api.delete(`/books/${deleting.id}`);
    setDeleting(null);
    loadData();
  }
 
  return (
    <>
      <DataTable
        columns={[
          { key: "no", label: "No" },
          { key: "title", label: "Title" },
          { key: "author_name", label: "Author" },
        ]}
        rows={visibleBooks}
        onEdit={openEdit}
        onDelete={setDeleting}
        startIndex={startIndex}
      />
      <Pagination currentPage={currentPage} totalPages={totalPages} onPageChange={setCurrentPage} />
      <EditModal open={Boolean(editing)} title="Update Book" onClose={() => setEditing(null)}>
        <form className="form" onSubmit={saveEdit}>
          <div className="field">
            <label>Title</label>
            <input value={title} onChange={(event) => setTitle(event.target.value)} />
          </div>
          <div className="field">
            <label>Author</label>
            <select value={authorId} onChange={(event) => setAuthorId(event.target.value)}>
              {authors.map((author) => (
                <option key={author.id} value={author.id}>{author.name}</option>
              ))}
            </select>
          </div>
          <button className="primary-button">Update</button>
        </form>
      </EditModal>
      <ConfirmModal
        open={Boolean(deleting)}
        title="Delete Book"
        onCancel={() => setDeleting(null)}
        onConfirm={confirmDelete}
      />
    </>
  );
}
