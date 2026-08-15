import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

function processFile(filePath) {
  let content = fs.readFileSync(filePath, 'utf8');
  const original = content;

  // Handle: import X from './path' or from "./path" (with optional .js/.ts already)
  // Only add .js if not already present and it's a relative import
  content = content.replace(
    /from\s+(['"])(\.[./]*[^'"]+?)\1/g,
    (match, quote, importPath) => {
      // Skip if already has extension
      if (/\.(js|ts|json)$/.test(importPath)) {
        return match;
      }
      // Only process relative paths
      if (importPath.startsWith('.')) {
        return `from ${quote}${importPath}.js${quote}`;
      }
      return match;
    }
  );

  if (content !== original) {
    fs.writeFileSync(filePath, content, 'utf8');
    console.log(`✓ Fixed: ${path.relative(process.cwd(), filePath)}`);
    return true;
  }
  return false;
}

function walkDir(dir) {
  const files = fs.readdirSync(dir);
  let fixed = 0;

  for (const file of files) {
    const fullPath = path.join(dir, file);
    const stat = fs.statSync(fullPath);

    if (stat.isDirectory()) {
      fixed += walkDir(fullPath);
    } else if (file.endsWith('.ts') && !file.endsWith('.d.ts')) {
      if (processFile(fullPath)) {
        fixed++;
      }
    }
  }

  return fixed;
}

const srcDir = path.join(__dirname, 'backend', 'src');
const count = walkDir(srcDir);
console.log(`\n✅ Fixed imports in ${count} files`);

