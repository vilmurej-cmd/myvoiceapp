"use client";import { motion } from "framer-motion";import Link from "next/link";import { useState } from "react";import { addToHistory, getCategories, speak, type PhraseCategory } from "@/lib/store";
export default function BoardPage(){
  const categories=getCategories();const[activeCat,setActiveCat]=useState(categories[0]?.id||"quick");const[lastSpoken,setLastSpoken]=useState("");
  const cat=categories.find(c=>c.id===activeCat)||categories[0];
  const sayPhrase=(phrase:string)=>{speak(phrase);addToHistory(phrase);setLastSpoken(phrase)};
  return(<div className="min-h-screen bg-[#1E293B]"><div className="max-w-lg mx-auto px-3 py-4">
    <div className="flex items-center justify-between mb-3">
      <Link href="/" className="phrase-btn px-4" style={{backgroundColor:"#475569",minHeight:"56px",fontSize:"1rem"}}>← Back</Link>
      {lastSpoken&&<motion.div initial={{opacity:0}} animate={{opacity:1}} className="flex-1 mx-3 text-center"><p className="text-sm text-gray-400">Speaking:</p><p className="text-lg font-black" style={{color:"#F59E0B"}}>{lastSpoken}</p></motion.div>}
    </div>
    <div className="flex gap-1.5 mb-3 overflow-x-auto pb-1">{categories.map(c=>(<button key={c.id} onClick={()=>setActiveCat(c.id)} className={`px-3 py-2 rounded-lg text-sm font-bold whitespace-nowrap ${activeCat===c.id?"text-white":"text-gray-400 bg-[#334155]"}`} style={activeCat===c.id?{backgroundColor:c.color}:{}}>{c.name}</button>))}</div>
    <div className="grid grid-cols-2 gap-2">{cat?.phrases.map((phrase,i)=>(<motion.button key={phrase} initial={{opacity:0,scale:0.9}} animate={{opacity:1,scale:1}} transition={{delay:i*0.03}} onClick={()=>sayPhrase(phrase)} className="phrase-btn" style={{backgroundColor:cat.color}}>{phrase}</motion.button>))}</div>
    <div className="mt-3 grid grid-cols-2 gap-2">
      <button onClick={()=>sayPhrase("Yes")} className="phrase-btn" style={{backgroundColor:"#22C55E",minHeight:"80px",fontSize:"1.5rem"}}>✅ YES</button>
      <button onClick={()=>sayPhrase("No")} className="phrase-btn" style={{backgroundColor:"#EF4444",minHeight:"80px",fontSize:"1.5rem"}}>❌ NO</button>
    </div>
  </div></div>);
}
