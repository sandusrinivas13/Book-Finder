import React, { useState, useEffect } from "react";
import SearchBar from "./components/SearchBar";
import BookList from "./components/BookList";
import DetailsModal from "./components/DetailsModal";
export default function App() {
  const [query, setQuery] = useState("");
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [selectedWorkKey, setSelectedWorkKey] = useState(null);
  useEffect(() => {
    if (!query) { setBooks([]); setError(null); return; }
    const controller = new AbortController();
    let cancel = false;
    const fetchBooks = async () => {
      setLoading(true); setError(null);
      try {
        const res = await fetch(`https://openlibrary.org/search.json?title=${encodeURIComponent(query)}&limit=40`,{signal:controller.signal});
        if(!res.ok) throw new Error("HTTP "+res.status);
        const data = await res.json();
        if(!cancel) setBooks(data.docs||[]);
      } catch(e){ if(e.name!=="AbortError") setError(e.message);}
      finally{ if(!cancel) setLoading(false);}
    };
    const t=setTimeout(fetchBooks,350);
    return ()=>{cancel=true;controller.abort();clearTimeout(t);}
  },[query]);
  return (<div className="min-h-screen bg-gray-50 p-4 md:p-8">
  <div className="max-w-5xl mx-auto">
  <header className="mb-6 text-center"><h1 className="text-2xl md:text-3xl font-bold">📚 Book Finder</h1><p className="text-sm text-gray-600">Search books by title (Open Library)</p></header>
  <SearchBar value={query} onChange={setQuery}/>
  <main className="mt-6">
  {loading&&<div className="text-center py-8">Loading…</div>}
  {error&&<div className="text-red-600 text-center py-4">Error: {error}</div>}
  {!loading&&!error&&!query&&<div className="text-center text-gray-500 py-10">Try searching for “Harry Potter” or any title.</div>}
  {!loading&&!error&&query&&<>
  <div className="mb-3 text-sm text-gray-600">Showing <strong>{books.length}</strong> results for “{query}”</div>
  <BookList books={books} onSelect={wk=>setSelectedWorkKey(wk)}/>
  </>}
  </main>
  <footer className="mt-8 text-xs text-center text-gray-500">Data from Open Library — openlibrary.org</footer>
  <DetailsModal workKey={selectedWorkKey} onClose={()=>setSelectedWorkKey(null)}/>
  </div></div>);
}