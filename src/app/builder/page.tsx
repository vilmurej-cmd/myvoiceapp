"use client";import { motion } from "framer-motion";import Link from "next/link";import { useState } from "react";import { addToHistory, speak } from "@/lib/store";
export default function BuilderPage(){
  const[text,setText]=useState("");const[suggestions,setSuggestions]=useState<string[]>([]);
  const predict=async(partial:string)=>{if(partial.length<3)return;try{const res=await fetch("/api/predict",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({partial})});const data=await res.json();setSuggestions(data.suggestions||[])}catch{}};
  const sayIt=()=>{if(!text.trim())return;speak(text);addToHistory(text);setText("")};
  const addSuggestion=(s:string)=>{setText(s);speak(s);addToHistory(s);setSuggestions([])};
  return(<div className="min-h-screen bg-[#1E293B]"><div className="max-w-lg mx-auto px-4 py-6">
    <Link href="/" className="phrase-btn mb-4" style={{backgroundColor:"#475569",minHeight:"56px",fontSize:"1rem",justifyContent:"center"}}>← Back</Link>
    <h1 className="text-2xl font-black mb-4" style={{color:"#F59E0B"}}>Build a Sentence</h1>
    <textarea value={text} onChange={e=>{setText(e.target.value);predict(e.target.value)}} placeholder="Type what you want to say..." rows={3} className="w-full px-5 py-4 rounded-xl bg-[#334155] border border-[#475569] text-xl focus:outline-none focus:border-[#F59E0B] resize-none mb-3"/>
    {suggestions.length>0&&<div className="flex flex-wrap gap-2 mb-3">{suggestions.map(s=>(<button key={s} onClick={()=>addSuggestion(s)} className="px-3 py-2 rounded-lg bg-[#334155] text-sm font-bold hover:bg-[#475569] transition-all truncate max-w-full">{s}</button>))}</div>}
    <button onClick={sayIt} disabled={!text.trim()} className="phrase-btn w-full disabled:opacity-30" style={{backgroundColor:"#F59E0B",color:"#1E293B",minHeight:"80px",fontSize:"1.5rem"}}>🔊 SPEAK</button>
  </div></div>);
}
