import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const srcDir = path.resolve(__dirname, '../src');

// Fix duplicate icon names in import statements, 
// fix wrong mappings (Leaf→Squares2X2Icon should be LeafIcon),
// and fix Loader2→ArrowPathIcon needs animate-spin
function fixFile(filePath) {
  let content = fs.readFileSync(filePath, 'utf-8');
  const original = content;

  // Fix 1: Remove duplicate icon names from import statements
  // e.g., "import { Squares2X2Icon, Squares2X2Icon, ... }" -> "import { Squares2X2Icon, ... }"
  // Also fix "import {\n  Squares2X2Icon,\n  Squares2X2Icon,\n" pattern
  content = content.replace(
    /(import\s*\{[^}]*?)(\w+Icon)([^}]*?)\2([^}]*?\})/g,
    (match, prefix, iconName, between, suffix) => {
      // Only remove duplicates
      const uniqueIcons = [...new Set(match.match(/\w+Icon/g))];
      return `import { ${uniqueIcons.join(',\n  ')} } from '@heroicons/react/24/outline'`;
    }
  );

  // Fix 2: Change Squares2X2Icon to LeafIcon (the correct Heroicons name)
  content = content.replace(/Squares2X2Icon/g, 'LeafIcon');

  // Fix 3: Change CircleStackIcon (for wheat/bean/apple) to a better alternative
  // Keep CircleStackIcon for Database mappings but use QueueListIcon for Wheat
  // Actually, just keep CircleStackIcon as the simplest fallback for now

  // Fix 4: Add animate-spin to ArrowPathIcon (loader replacement)
  // Find <ArrowPathIcon .../> and ensure animate-spin is in className
  content = content.replace(
    /<ArrowPathIcon([^>]*?)\/>/g,
    (match, props) => {
      if (props.includes('animate-spin')) return match;
      if (props.includes('className=')) {
        return match.replace(/className="([^"]*)"/, (m, cls) => `className="${cls} animate-spin"`);
      }
      return `<ArrowPathIcon className="animate-spin"${props}/>`;
    }
  );

  // Fix 5: Fix duplicate className attributes more aggressively
  // Pattern: className="..." rest className="..." -> className="merged"
  let prev;
  do {
    prev = content;
    content = content.replace(
      /className="([^"]*)"([^>]*?)className="([^"]*)"/g,
      (match, c1, between, c2) => {
        const merged = [...new Set([...c1.split(' '), ...c2.split(' ')].filter(Boolean))].join(' ');
        return match.replace(`className="${c1}"${between}className="${c2}"`, `className="${merged}"`);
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

console.log('🔧 Fixing all remaining icon issues...\n');
const total = walkDir(srcDir);
console.log(`\n✅ ${total} fichier(s) réparé(s).`);
