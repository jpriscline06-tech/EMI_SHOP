import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const srcDir = path.resolve(__dirname, '../src');

// ICONS THAT END WITH 'Icon' in Heroicons naming — we need to detect
// if a JSX tag has double IconIcon suffix (e.g., <XMarkIconIcon> -> <XMarkIcon>)
function fixFile(filePath) {
  let content = fs.readFileSync(filePath, 'utf-8');
  const original = content;

  // Fix 1: Double Icon suffix (e.g., StarIconIcon -> StarIcon, ShoppingCartIconIcon -> ShoppingCartIcon)
  // Pattern: <WordIconIcon or </WordIconIcon
  content = content.replace(/(<\/?[A-Z]\w+)IconIcon/g, '$1Icon');

  // Fix 2: Duplicate className attributes
  // Pattern: className="X" ... className="Y" -> merge into className="X Y"
  // We handle this by finding the first className and removing subsequent ones
  content = content.replace(
    /(className="([^"]*)")[^>]*?className="([^"]*)"/g,
    (match, first, firstVal, secondVal) => {
      const merged = [...new Set([...firstVal.split(' '), ...secondVal.split(' ')])].join(' ');
      return match.replace(first, `className="${merged}"`).replace(/\s*className="([^"]*)"/, '');
    }
  );

  // Fix 3: Some icons might still have className repeated in different forms
  // Remove any remaining duplicate className attributes
  // Pattern: className="A" something className="B" -> className="A B"
  let prevContent;
  do {
    prevContent = content;
    content = content.replace(
      /(className=")([^"]*)("[\s\S]*?)(className=")([^"]*)(")/g,
      (match, p1, v1, mid, p3, v2, p4) => {
        const merged = [...new Set([...v1.split(' '), ...v2.split(' ')].filter(Boolean))].join(' ');
        return `${p1}${merged}${mid}`.replace(/\s*className="[^"]*"/, '');
      }
    );
  } while (content !== prevContent);

  // Fix 4: Some icons that had no size prop might still need proper className
  // This is handled by Fix 2 already

  if (content !== original) {
    fs.writeFileSync(filePath, content, 'utf-8');
    return true;
  }
  return false;
}

// Walk through all tsx files in src
function walkDir(dir) {
  const entries = fs.readdirSync(dir, { withFileTypes: true });
  let count = 0;
  for (const entry of entries) {
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory() && !entry.name.startsWith('.') && entry.name !== 'node_modules') {
      count += walkDir(fullPath);
    } else if (entry.isFile() && (entry.name.endsWith('.tsx') || entry.name.endsWith('.ts'))) {
      if (fixFile(fullPath)) {
        console.log(`✅ ${path.relative(srcDir, fullPath)}`);
        count++;
      }
    }
  }
  return count;
}

console.log('🔧 Fixing icon migration issues...\n');
const total = walkDir(srcDir);
console.log(`\n✅ ${total} fichier(s) réparé(s).`);
