import React,{useEffect,useState}from"react";
export default function DetailsModal({workKey,onClose}){
  const [work,setWork]=useState(null);
  const [loading,setLoading]=useState(false);
  const [error,setError]=useState(null);
  useEffect(()=>{
    if(!workKey){setWork(null);setError(null);setLoading(false);return;}
    let cancel=false;const controller=new AbortController();
    const fetchWork=async()=>{
      setLoading(true);setError(null);
      try{
        const res=await fetch(`https://openlibrary.org/works/${workKey}.json`,{signal:controller.signal});
        if(!res.ok)throw new Error("HTTP "+res.status);
        const data=await res.json();if(!cancel)setWork(data);
      }catch(e){if(e.name!=="AbortError")setError(e.message);}
      finally{if(!cancel)setLoading(false);}
    };fetchWork();return()=>{cancel=true;controller.abort();};
  },[workKey]);
  if(!workKey)return null;
  return(<div className="fixed inset-0 z-50 flex items-start justify-center p-4 sm:p-8">
  <div className="absolute inset-0 bg-black/40" onClick={onClose}/>
  <div className="relative bg-white rounded-lg shadow-lg max-w-2xl w-full z-10 overflow-auto max-h-[80vh]">
  <header className="p-4 border-b flex justify-between items-center"><h3 className="font-semibold">Work details</h3><button className="text-sm text-gray-600" onClick={onClose}>Close</button></header>
  <div className="p-4">{loading&&<div>Loading details…</div>}{error&&<div className='text-red-600'>Error: {error}</div>}
  {!loading&&!error&&work&&(<div className='space-y-3 text-sm text-gray-700'>
  <div className='text-lg font-semibold'>{work.title}</div>
  {work.description?(<p>{typeof work.description==='string'?work.description:work.description.value}</p>):(<p className='text-gray-500'>No description available.</p>)}
  {work.subjects&&<div><div className='font-semibold text-xs text-gray-600 mb-1'>Subjects</div><div className='flex flex-wrap gap-2'>{work.subjects.slice(0,20).map(s=><span key={s} className='px-2 py-1 bg-gray-100 rounded-full text-xs'>{s}</span>)}</div></div>}
  <div><div className='font-semibold text-xs text-gray-600'>First publish date</div><div>{work.first_publish_date||"Unknown"}</div></div>
  <a className='text-blue-600 hover:underline text-sm' href={`https://openlibrary.org/works/${workKey}`} target='_blank' rel='noreferrer'>View on Open Library</a></div>)}</div></div></div>);
}