import { execFile } from 'node:child_process';
import { mkdtemp, readFile, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

const NORG_CODE_BLOCK =
  /^[ \t]*@code(?:[ \t]+([^\s\r\n]+))?[ \t]*\r?\n([\s\S]*?)^[ \t]*@end[ \t]*$/gm;
const HTML_PRE_BLOCK = /<pre\b[^>]*>[\s\S]*?<\/pre>/g;

interface CodeBlock {
  lang: string;
  source: string;
}

function extractCodeBlocks(norg: string): CodeBlock[] {
  return [...norg.matchAll(NORG_CODE_BLOCK)].map((match) => ({
    lang: (match[1] ?? '').trim().toLowerCase(),
    source: match[2] ?? '',
  }));
}

function runD2(inputPath: string, outputPath: string): Promise<void> {
  return new Promise((resolve, reject) => {
    execFile('d2', ['--layout', 'tala', '--theme', '200', inputPath, outputPath], (error, _stdout, stderr) => {
      if (error) {
        reject(new Error(`d2 ${process.argv[1] ?? ''} failed: ${stderr.trim() || error.message}`));
        return;
      }
      resolve();
    });
  });
}

async function renderDiagram(source: string): Promise<string> {
  const dir = await mkdtemp(join(tmpdir(), 'portfolio-d2-'));
  const inputPath = join(dir, 'diagram.d2');
  const outputPath = join(dir, 'diagram.svg');

  try {
    await writeFile(inputPath, source, 'utf8');
    await runD2(inputPath, outputPath);
    return await readFile(outputPath, 'utf8');
  } catch (error) {
    const detail = error instanceof Error ? error.message : String(error);
    throw new Error(
      `[d2] Failed to render a D2 diagram. Make sure the "d2" CLI is installed and on PATH.\n${detail}`,
    );
  } finally {
    await rm(dir, { recursive: true, force: true });
  }
}

export async function renderD2Blocks(html: string, norg: string): Promise<string> {
  const blocks = extractCodeBlocks(norg);
  const d2Indexes = blocks.flatMap((block, index) =>
    block.lang === 'd2' ? [index] : [],
  );

  if (d2Indexes.length === 0) {
    return html;
  }

  const htmlBlockCount = (html.match(HTML_PRE_BLOCK) ?? []).length;
  if (htmlBlockCount !== blocks.length) {
    throw new Error(
      `[d2] Expected ${blocks.length} code blocks in the rendered Norg HTML, found ${htmlBlockCount}.`,
    );
  }

  const svgs = new Map<number, string>();
  for (const index of d2Indexes) {
    const block = blocks[index];
    if (block) {
      svgs.set(index, await renderDiagram(block.source));
    }
  }

  let htmlIndex = -1;
  return html.replace(HTML_PRE_BLOCK, (pre) => {
    htmlIndex += 1;
    const svg = svgs.get(htmlIndex);
    return svg ? `<figure class="d2-diagram"><button class="d2-diagram__open" type="button" aria-label="Enlarge diagram">${svg}</button></figure>` : pre;
  });
}
