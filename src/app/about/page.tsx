"use client";import Link from "next/link";
export default function AboutPage(){return(<div className="min-h-screen bg-[#1E293B] px-6 py-8"><div className="max-w-md mx-auto text-center">
  <Link href="/" className="phrase-btn mb-6" style={{backgroundColor:"#475569",minHeight:"56px",fontSize:"1rem",justifyContent:"center"}}>← Back</Link>
  <h1 className="text-3xl font-black" style={{color:"#F59E0B"}}>MY VOICE</h1>
  <p className="text-xl text-gray-400 mt-4">AAC devices cost $5,000-$15,000. MY VOICE is free. Because everyone deserves to be heard.</p>
  <div className="mt-6 rounded-xl p-5 text-left space-y-2" style={{backgroundColor:"#334155"}}><p className="font-bold" style={{color:"#22C55E"}}>✓ Always free</p><p className="font-bold" style={{color:"#22C55E"}}>✓ Natural voice output</p><p className="font-bold" style={{color:"#22C55E"}}>✓ Customizable phrase boards</p><p className="font-bold" style={{color:"#22C55E"}}>✓ Zero data collection</p></div>
  <p className="text-sm text-gray-500 mt-6">Built by <a href="https://vilmureventures.com" className="text-gray-400">Vilmure Ventures</a></p>
</div></div>);}
