import React from "react";
import { BookOpen, MessageSquareText, UserRound } from "lucide-react";
import { NavLink } from "react-router-dom";
 
export default function Sidebar() {
  return (
    <aside className="sidebar">
      <div className="menu-group">
        <div className="menu-title"><UserRound size={18} /> Authors</div>
        <NavLink to="/authors" end>List</NavLink>
        <NavLink to="/authors/create">Create</NavLink>
      </div>
      <div className="menu-group">
        <div className="menu-title"><BookOpen size={18} /> Books</div>
        <NavLink to="/books" end>List</NavLink>
        <NavLink to="/books/create">Create</NavLink>
      </div>
      <div className="menu-group">
        <div className="menu-title"><MessageSquareText size={18} /> Reviews</div>
        <NavLink to="/reviews" end>List</NavLink>
        <NavLink to="/reviews/create">Create</NavLink>
      </div>
    </aside>
  );
}
