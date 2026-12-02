import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
export async function POST(request: NextRequest) {
  const secret=process.env.TURNSTILE_SECRET_KEY;
  if(!secret)return NextResponse.json({success:false,error:'Bot check is not configured.'},{status:503});
  try {const {token}=await request.json();if(typeof token!=='string'||!token)return NextResponse.json({success:false},{status:400});const form=new URLSearchParams({secret,response:token,remoteip:request.headers.get('x-forwarded-for')?.split(',')[0]||''});const result=await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify',{method:'POST',headers:{'content-type':'application/x-www-form-urlencoded'},body:form.toString(),cache:'no-store'});const data=await result.json();return NextResponse.json({success:Boolean(data.success)},{status:data.success?200:400});}
  catch{return NextResponse.json({success:false},{status:400})}
}
