"use client";import Link from "next/link";import { speak } from "@/lib/store";
const scenarios=[
  {name:"At the Doctor",emoji:"🏥",phrases:["I'm here for my appointment","I've been having pain","It started last week","Is it serious?","What should I do?","Thank you, doctor"]},
  {name:"At a Restaurant",emoji:"🍽️",phrases:["Table for two, please","May I see the menu?","I'll have the...","No allergies","The check, please","Thank you"]},
  {name:"Meeting Someone",emoji:"👋",phrases:["Hello, nice to meet you","My name is...","How are you?","I use this device to communicate","It's great talking to you","Goodbye"]},
  {name:"Emergency",emoji:"🚨",phrases:["HELP ME","CALL 911","I NEED A DOCTOR","I CAN'T BREATHE","I'M IN PAIN","PLEASE HELP"]},
];
export default function ConversationsPage(){return(<div className="min-h-screen bg-[#1E293B]"><div className="max-w-lg mx-auto px-4 py-6">
  <Link href="/" className="phrase-btn mb-4" style={{backgroundColor:"#475569",minHeight:"56px",fontSize:"1rem",justifyContent:"center"}}>← Back</Link>
  <h1 className="text-2xl font-black mb-4" style={{color:"#F59E0B"}}>Conversation Guides</h1>
  <div className="space-y-4">{scenarios.map(s=>(<div key={s.name}><p className="text-lg font-bold mb-2">{s.emoji} {s.name}</p><div className="grid grid-cols-2 gap-2">{s.phrases.map(p=>(<button key={p} onClick={()=>speak(p)} className="phrase-btn text-sm" style={{backgroundColor:s.name==="Emergency"?"#EF4444":"#3B82F6",minHeight:"56px"}}>{p}</button>))}</div></div>))}</div>
</div></div>);}
