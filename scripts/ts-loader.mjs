import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const TS_EXTENSIONS = ['.ts', '.tsx', '.mts', '.cts', '.js', '.mjs'];

function resolveFileCandidate(fsPath) {
  if (fs.existsSync(fsPath) && fs.statSync(fsPath).isFile()) {
    return fsPath;
  }
  for (const ext of TS_EXTENSIONS) {
    const withExt = `${fsPath}${ext}`;
    if (fs.existsSync(withExt) && fs.statSync(withExt).isFile()) {
      return withExt;
    }
  }
  if (fs.existsSync(fsPath) && fs.statSync(fsPath).isDirectory()) {
    for (const ext of TS_EXTENSIONS) {
      const idx = path.join(fsPath, `index${ext}`);
      if (fs.existsSync(idx) && fs.statSync(idx).isFile()) {
        return idx;
      }
    }
  }
  return null;
}

export async function resolve(specifier, context, nextResolve) {
  if (specifier.startsWith('node:') || (!specifier.startsWith('.') && !specifier.startsWith('/'))) {
    return nextResolve(specifier, context);
  }

  let baseDir = process.cwd();
  if (context.parentURL && context.parentURL.startsWith('file://')) {
    baseDir = path.dirname(fileURLToPath(context.parentURL));
  }

  const candidatePath = specifier.startsWith('/')
    ? specifier
    : path.resolve(baseDir, specifier);

  const matched = resolveFileCandidate(candidatePath);
  if (matched) {
    return {
      shortCircuit: true,
      url: pathToFileURL(matched).href,
    };
  }

  return nextResolve(specifier, context);
}
