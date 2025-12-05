import { NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';

export async function GET() {
  const dir = path.join(process.cwd(), 'content', 'decks');
  const files = fs.existsSync(dir) ? fs.readdirSync(dir) : [];
  const items = files.filter(f => f.endsWith('.json')).map(f => {
    const data = JSON.parse(fs.readFileSync(path.join(dir, f), 'utf-8'));
    return { id: data.id, title: data.title, tags: data.tags ?? [], size: (data.words ?? []).length };
  });
  return NextResponse.json(items);
}
