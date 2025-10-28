import React from "react";
function coverUrl(cover_i){return cover_i?`https://covers.openlibrary.org/b/id/${cover_i}-M.jpg`:"https://via.placeholder.com/180x260?text=No+Cover";}
export default function BookCard({ book,onSelect }){
  const title=book.title||"Untitled";
  const authors=(book.author_name||[]).slice(0,2).join(", ");
  const year=book.first_publish_year;
  const cover=coverUrl(book.cover_i);
  return (<article className="bg-white shadow-sm rounded-md overflow-hidden flex flex-col hover:shadow-md transition-shadow">
  <img src={cover} alt={title+" cover"} className="w-full h-44 object-cover"/>
  <div className="p-3 flex-1 flex flex-col">
  <h3 className="font-semibold text-sm mb-1" title={title}>{title}</h3>
  <p className="text-xs text-gray-600 mb-2 truncate" title={authors}>{authors}</p>
  <div className="mt-auto flex items-center justify-between text-xs text-gray-500">
  <span>{year?`First: ${year}`:""}</span>
  {onSelect&&<button onClick={onSelect} className="text-blue-600 hover:underline text-xs">Details</button>}
  </div></div></article>);
}