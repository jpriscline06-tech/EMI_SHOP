import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const srcDir = path.resolve(__dirname, '../src');

// Dictionary of BROKEN -> CORRECT icon names
const FIXES = {
  'ClosedIcon': 'LockClosedIcon',
  'CheckIconIcon': 'CheckIcon',
  'MarkIcon': 'XMarkIcon',
  'CalendarDaysIconDays': 'CalendarDaysIcon',
  'CalendarDaysDays': 'CalendarDaysIcon',
  'LockClosedIconClosed': 'LockClosedIcon',
  'ShieldCheckIconCheck': 'ShieldCheckIcon',
  'XMarkIconMark': 'XMarkIcon',
  'UserIconPlus': 'UserPlusIcon',
  'EyeIconOff': 'EyeSlashIcon',
  'InformationCircleIconrmationCircle': 'InformationCircleIcon',
  'BarChart3Icon': 'ChartBarIcon',
  'ActivityIcon': 'ChartBarSquareIcon',
};

let count = 0;

function fixFile(filePath) {
  let content = fs.readFileSync(filePath, 'utf-8');
  const original = content;

  // Apply each fix in the dictionary
  for (const [broken, correct] of Object.entries(FIXES)) {
    while (content.includes(broken)) {
      content = content.replace(broken, correct);
    }
  }

  // Fix duplicate props: if className="X" appears twice on same element, merge them
  let prev;
  do {
    prev = content;
    content = content.replace(
      /className="([^"]*)"([^>]*?)className="([^"]*)"/g,
      (match, c1, between, c2) => {
        // Don't merge if between contains > (different elements)
        if (between.includes('>')) return match;
        const merged = [...new Set([...c1.split(' '), ...c2.split(' ')].filter(Boolean))].join(' ');
        return `className="${merged}"${between}`;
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

console.log('🔧 Applying dictionary-based fixes...\n');
const total = walkDir(srcDir);
console.log(`\n✅ ${total} fichier(s) corrigé(s).`);
