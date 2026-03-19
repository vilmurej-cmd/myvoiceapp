"use client";
export interface PhraseCategory{id:string;name:string;color:string;phrases:string[]}
export const defaultCategories:PhraseCategory[]=[
  {id:"quick",name:"Quick",color:"#22C55E",phrases:["Yes","No","Please","Thank you","Help me","I'm OK","Wait","Repeat that"]},
  {id:"needs",name:"Needs",color:"#3B82F6",phrases:["I'm hungry","I'm thirsty","I'm tired","I'm in pain","I need the bathroom","I'm cold","I'm hot","I need my medicine"]},
  {id:"feelings",name:"Feelings",color:"#8B5CF6",phrases:["I'm happy","I'm sad","I'm scared","I'm frustrated","I'm angry","I'm lonely","I'm grateful","I love you"]},
  {id:"social",name:"Social",color:"#F97316",phrases:["Hello","Goodbye","How are you?","Nice to meet you","What's your name?","Tell me more","That's funny","I agree"]},
  {id:"medical",name:"Medical",color:"#EF4444",phrases:["I need a doctor","It hurts here","My pain is severe","I'm having trouble breathing","I need my medication","Call 911"]},
];
export function getCategories():PhraseCategory[]{if(typeof window==="undefined")return defaultCategories;try{const saved=localStorage.getItem("mv_cats");return saved?JSON.parse(saved):defaultCategories}catch{return defaultCategories}}
export function saveCategories(c:PhraseCategory[]){if(typeof window!=="undefined")localStorage.setItem("mv_cats",JSON.stringify(c))}
export function getHistory():string[]{if(typeof window==="undefined")return[];try{return JSON.parse(localStorage.getItem("mv_history")||"[]")}catch{return[]}}
export function addToHistory(phrase:string){if(typeof window==="undefined")return;const h=getHistory();h.unshift(phrase);localStorage.setItem("mv_history",JSON.stringify(h.slice(0,100)))}
export function speak(text:string){if(typeof window==="undefined")return;const u=new SpeechSynthesisUtterance(text);u.rate=0.9;u.pitch=1;u.volume=1;window.speechSynthesis.speak(u)}
