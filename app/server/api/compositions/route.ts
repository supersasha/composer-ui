import { NextResponse } from 'next/server';
import { join } from 'node:path';
import { readdir } from 'node:fs/promises';

export async function GET() {
  const path = join(process.cwd(), '/compositions');

  const entries = await readdir(path, { withFileTypes: true });
  const names = entries
    .filter((e) => e.isFile() && e.name.endsWith('.comp'))
    .map((e) => e.name.replace(/.comp$/, ''));

  return NextResponse.json({ names });
}

