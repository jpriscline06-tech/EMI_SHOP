import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const srcDir = path.resolve(__dirname, '../src');

let totalFixed = 0;

function fixFile(filePath) {
  let content = fs.readFileSync(filePath, 'utf-8');
  const original = content;

  // 1. Fix: duplicate "from '@heroicons/react/24/outline' from '@heroicons/react/24/outline'"
  content = content.replace(/from\s+['"]@heroicons\/react\/24\/outline['"]\s+from\s+['"]@heroicons\/react\/24\/outline['"]/g, "from '@heroicons/react/24/outline'");

  // 2. Fix: broken icon names with double suffix (IconIcon)
  content = content.replace(/([A-Z]\w+)IconIcon/g, '$1Icon');

  // 3. Fix: broken icon names like "IconNameIconIcon" -> "IconNameIcon"
  // Also fix "EyeIconOff" -> keep as is (might be EyeSlashIcon)
  content = content.replace(/EyeIconOff/g, 'EyeSlashIcon');

  // 4. Fix: empty className attributes
  // className="" or className=" " or className="  " -> remove entirely
  content = content.replace(/\s+className\s*=\s*["']\s*["']/g, '');

  // 5. Fix: import statements with icons that don't exist in Heroicons
  // Replace BarChart3Icon with ChartBarIcon
  content = content.replace(/BarChart3Icon/g, 'ChartBarIcon');
  // Replace ActivityIcon with ChartBarSquareIcon
  content = content.replace(/\bActivityIcon\b/g, 'ChartBarSquareIcon');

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

console.log('🔧 Running systematic fix across all files...\n');
const total = walkDir(srcDir);
console.log(`\n✅ ${total} fichier(s) corrigé(s).`);
console.log('🔄 Run "npx next build" to verify all errors are fixed.');
