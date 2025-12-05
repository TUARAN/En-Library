import { NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';

export async function POST(req: Request) {
  const { searchParams } = new URL(req.url);
  const type = searchParams.get('type');
  if (!type || !['deck','article','prompt'].includes(type)) {
    return new NextResponse('Invalid type', { status: 400 });
  }
  const body = await req.text();
  let data: any;
  try {
    data = JSON.parse(body);
  } catch {
    return new NextResponse('Invalid JSON', { status: 400 });
  }
  const dir = path.join(process.cwd(), 'content', type === 'deck' ? 'decks' : type === 'article' ? 'articles' : 'prompts');
  if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
  const id = data.id || `${type}-${Date.now()}`;
  fs.writeFileSync(path.join(dir, `${id}.json`), JSON.stringify({ ...data, id }, null, 2));
  return new NextResponse(`Saved ${type} ${id}`);
}
