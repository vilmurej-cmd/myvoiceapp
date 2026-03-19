"use client";import Link from "next/link";
export default function HomePage(){return(<div className="min-h-screen bg-[#1E293B] flex items-center justify-center px-4"><div className="max-w-md w-full text-center space-y-6">
  <div className="w-20 h-20 rounded-2xl flex items-center justify-center mx-auto mb-4" style={{backgroundColor:"#F59E0B"}}><span className="text-4xl">🗣️</span></div>
  <h1 className="text-4xl font-black" style={{color:"#F59E0B"}}>MY VOICE</h1>
  <p className="text-xl text-gray-400">Your voice. Your words. Your way.</p>
  <div className="space-y-4">
    <Link href="/board" className="phrase-btn block" style={{backgroundColor:"#22C55E"}}>🗣️ MY COMMUNICATION BOARD</Link>
    <Link href="/builder" className="phrase-btn block" style={{backgroundColor:"#3B82F6"}}>✏️ BUILD A SENTENCE</Link>
    <Link href="/conversations" className="phrase-btn block" style={{backgroundColor:"#8B5CF6"}}>💬 CONVERSATION GUIDES</Link>
  </div>
  <p className="text-xs text-gray-500 mt-8">Free. Always. A <a href="https://vilmureventures.com" className="text-gray-400">Vilmure Ventures</a> App</p>
</div></div>);}
