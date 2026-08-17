import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const srcDir = path.resolve(__dirname, '../src');

let count = 0;

function fixFile(filePath) {
  let content = fs.readFileSync(filePath, 'utf-8');
  const original = content;

  // Fix 1: IconIcon double suffix (ANY case like LockClosedIconClosedIcon, ShieldCheckIconCheckIcon, XMarkIconMarkIcon)
  // Pattern: WordIconWordIcon -> WordIcon (where Word is repeated)
  content = content.replace(/([A-Z]\w+)Icon([A-Z]\w+)Icon/g, (match, p1, p2) => {
    // If p2 ends with the start of p1 (like MarkIcon + XMark -> XMarkIcon)
    // or p2 IS p1 (like ClosedIcon + LockClosed -> LockClosedIcon)
    // The correct name is probably the second part + Icon
    if (p1 === p2) return `${p1}Icon`;
    return `${p2}Icon`;
  });

  // Fix 2: UserIconPlus -> UserPlusIcon
  content = content.replace(/UserIconPlus/g, 'UserPlusIcon');

  // Fix 3: Fix duplicate props in JSX (same prop appearing twice)
  // e.g., className="a" ... className="b" -> merge
  let prev;
  do {
    prev = content;
    content = content.replace(
      /(\w+)=["']([^"']*)["']([^>]*?)\1=["']([^"']*)["']/g,
      (match, propName, val1, between, val2) => {
        if (propName === 'key' || propName === 'ref') return match;
        const merged = [...new Set([...val1.split(' '), ...val2.split(' ')].filter(Boolean))].join(' ');
        return match.replace(`${propName}="${val1}"${between}${propName}="${val2}"`, `${propName}="${merged}"`);
      }
    );
  } while (content !== prev);

  if (content !== original) {
    fs.writeFileSync(filePath, content, 'utf-8');
    return true;
  }
  return false;
}

function walkDir(dir) {
  const entries = fs.readdirSync(dir, { withFileTypes: true });
  let fixed = 0;
  for (const entry of entries) {
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory() && !entry.name.startsWith('.') && entry.name !== 'node_modules') {
      fixed += walkDir(fullPath);
    } else if (entry.isFile() && (entry.name.endsWith('.tsx') || entry.name.endsWith('.ts'))) {
      if (fixFile(fullPath)) {
        console.log(`✅ ${path.relative(srcDir, fullPath)}`);
        fixed++;
      }
    }
  }
  return fixed;
}

console.log('🔧 Final icon fix pass...\n');
const total = walkDir(srcDir);
console.log(`\n✅ ${total} fichier(s) corrigé(s).`);
