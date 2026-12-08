import { join } from 'node:path';
import { writeFile, readFile } from 'node:fs/promises';
import { NextRequest, NextResponse } from 'next/server';

export type SaveSpec = {
  name: string;
  composition: any;
}

export type Params = {
  name: string;
}

function filePath(name: string) {
  return join(process.cwd(), 'compositions', `${name}.comp`);
}

export async function POST(req: NextRequest, ctx: RouteContext<'/server/api/composition/[name]'>) {
  const saveSpec: SaveSpec = await req.json();
  const { name } = await ctx.params;
  const path = filePath(name);
  await writeFile(path, JSON.stringify(saveSpec, null, 2));
  return NextResponse.json({ result: 'ok' });
}

export async function GET(_req: Request, ctx: RouteContext<'/server/api/composition/[name]'>) {
  const { name } = await ctx.params;
  const path = filePath(name);
  const content = await readFile(path, { encoding: 'utf8' });
  const json = JSON.parse(content);
  return NextResponse.json(json);
}
