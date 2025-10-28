import React from "react";
export default function SearchBar({ value, onChange }) {
  return (<div className="flex gap-2">
    <input type="search" value={value} onChange={e=>onChange(e.target.value)}
    placeholder="Search books by title..."
    className="flex-1 px-4 py-3 border rounded-md focus:outline-none focus:ring focus:border-blue-300"
    aria-label="Search books by title"/>
    <button onClick={()=>onChange("")} className="px-4 py-3 bg-gray-100 border rounded-md hover:bg-gray-200">Clear</button>
  </div>);
}