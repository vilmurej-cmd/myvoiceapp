import { NextResponse } from "next/server";import OpenAI from "openai";
const openai=new OpenAI({apiKey:process.env.OPENAI_API_KEY||""});
export async function POST(request:Request){
  try{const{partial}=await request.json();
    const completion=await openai.chat.completions.create({model:"gpt-4o",max_tokens:150,response_format:{type:"json_object"},
      messages:[{role:"system",content:`Complete this sentence for a communication device user. Return 4 natural completions. Return JSON: {"suggestions":["completion 1","completion 2","completion 3","completion 4"]}`},
        {role:"user",content:`Complete: "${partial}"`}]});
    const c=completion.choices[0]?.message?.content||"{}";let result;try{result=JSON.parse(c)}catch{result={suggestions:[]}}
    return NextResponse.json(result);
  }catch{return NextResponse.json({suggestions:[]});}
}
