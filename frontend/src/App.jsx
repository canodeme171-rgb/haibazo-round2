import React from "react";
import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import Layout from "./components/Layout.jsx";
import AuthorsCreate from "./pages/AuthorsCreate.jsx";
import AuthorsList from "./pages/AuthorsList.jsx";
import BooksCreate from "./pages/BooksCreate.jsx";
import BooksList from "./pages/BooksList.jsx";
import ReviewsCreate from "./pages/ReviewsCreate.jsx";
import ReviewsList from "./pages/ReviewsList.jsx";
 
export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<Navigate to="/authors" replace />} />
          <Route path="/authors" element={<AuthorsList />} />
          <Route path="/authors/create" element={<AuthorsCreate />} />
          <Route path="/books" element={<BooksList />} />
          <Route path="/books/create" element={<BooksCreate />} />
          <Route path="/reviews" element={<ReviewsList />} />
          <Route path="/reviews/create" element={<ReviewsCreate />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
