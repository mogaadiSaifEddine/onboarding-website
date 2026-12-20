import { ogImage } from "@/lib/og";
import { ogKey, ogPages } from "@/lib/og-pages";

export const dynamic = "force-static";
export const dynamicParams = false;

export function generateStaticParams() {
  return Object.keys(ogPages).map((path) => ({ file: `${ogKey(path)}.png` }));
}

export async function GET(_req: Request, { params }: { params: Promise<{ file: string }> }) {
  const { file } = await params;
  const path = Object.keys(ogPages).find((p) => `${ogKey(p)}.png` === file)!;
  return ogImage(ogPages[path]);
}
