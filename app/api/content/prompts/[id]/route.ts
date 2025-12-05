import { NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';

export async function GET(request: Request, { params }: { params: { id: string } }) {
  const dir = path.join(process.cwd(), 'content', 'prompts');
  const filePath = path.join(dir, `${params.id}.json`);
  
  if (!fs.existsSync(filePath)) {
    return new NextResponse('Prompt not found', { status: 404 });
  }

  const data = JSON.parse(fs.readFileSync(filePath, 'utf-8'));
  return NextResponse.json(data);
}
