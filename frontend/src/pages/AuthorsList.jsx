import React, { useEffect, useState } from "react";
import { api } from "../api/client.js";
import ConfirmModal from "../components/ConfirmModal.jsx";
import DataTable from "../components/DataTable.jsx";
import EditModal from "../components/EditModal.jsx";
import Pagination from "../components/Pagination.jsx";
 
export default function AuthorsList() {
  const [authors, setAuthors] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [editing, setEditing] = useState(null);
  const [deleting, setDeleting] = useState(null);
  const [name, setName] = useState("");
  const pageSize = 5;
  const totalPages = Math.ceil(authors.length / pageSize);
  const startIndex = (currentPage - 1) * pageSize;
  const visibleAuthors = authors.slice(startIndex, startIndex + pageSize);
 
  async function loadAuthors() {
    const data = await api.get("/authors/");
    setAuthors(data);
    setCurrentPage(1);
  }
 
  useEffect(() => {
    loadAuthors();
  }, []);
 
  function openEdit(author) {
    setEditing(author);
    setName(author.name);
  }
 
  async function saveEdit(event) {
    event.preventDefault();
    await api.put(`/authors/${editing.id}`, { name });
    setEditing(null);
    setName("");
    loadAuthors();
  }
 
  async function confirmDelete() {
    await api.delete(`/authors/${deleting.id}`);
    setDeleting(null);
    loadAuthors();
  }
 
  return (
    <>
      <DataTable
        columns={[
          { key: "no", label: "No" },
          { key: "name", label: "Name" },
          { key: "books_count", label: "Books" },
        ]}
        rows={visibleAuthors}
        onEdit={openEdit}
        onDelete={setDeleting}
        startIndex={startIndex}
      />
      <Pagination currentPage={currentPage} totalPages={totalPages} onPageChange={setCurrentPage} />
      <EditModal open={Boolean(editing)} title="Update Author" onClose={() => setEditing(null)}>
        <form className="form" onSubmit={saveEdit}>
          <div className="field">
            <label>Name</label>
            <input value={name} onChange={(event) => setName(event.target.value)} />
          </div>
          <button className="primary-button">Update</button>
        </form>
      </EditModal>
      <ConfirmModal
        open={Boolean(deleting)}
        title="Delete Author"
        onCancel={() => setDeleting(null)}
        onConfirm={confirmDelete}
      />
    </>
  );
}
