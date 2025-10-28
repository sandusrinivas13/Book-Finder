import React from "react";
import BookCard from "./BookCard";
export default function BookList({ books, onSelect }) {
  if(!books||books.length===0) return <div className="text-center text-gray-600 py-8">No books found.</div>;
  return (<div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
  {books.map(b=>{
    const key=b.key||b.title+(b.cover_i||Math.random());
    return <BookCard key={key} book={b} onSelect={()=>{
      const wk=b.key?.startsWith("/works/")?b.key.replace("/works/",""):null;
      if(wk) onSelect(wk);
    }}/>;
  })}
  </div>);
}