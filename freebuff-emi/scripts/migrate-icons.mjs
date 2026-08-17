import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const srcDir = path.resolve(__dirname, '../src');

// Mapping lucide → heroicons (24/outline)
const ICON_MAP = {
  AlertCircle: 'ExclamationCircleIcon',
  AlertTriangle: 'ExclamationTriangleIcon',
  ArrowLeft: 'ArrowLeftIcon',
  ArrowRight: 'ArrowRightIcon',
  ArrowUpDown: 'ArrowsUpDownIcon',
  Beaker: 'BeakerIcon',
  Briefcase: 'BriefcaseIcon',
  Calendar: 'CalendarDaysIcon',
  Check: 'CheckIcon',
  CheckCircle: 'CheckCircleIcon',
  ChevronDown: 'ChevronDownIcon',
  ChevronLeft: 'ChevronLeftIcon',
  ChevronRight: 'ChevronRightIcon',
  ChevronUp: 'ChevronUpIcon',
  Clock: 'ClockIcon',
  Database: 'CircleStackIcon',
  DollarSign: 'CurrencyDollarIcon',
  Download: 'ArrowDownTrayIcon',
  Eye: 'EyeIcon',
  EyeOff: 'EyeSlashIcon',
  FileText: 'DocumentTextIcon',
  Filter: 'FunnelIcon',
  HandCoins: 'CurrencyDollarIcon',
  Heart: 'HeartIcon',
  Home: 'HomeIcon',
  Info: 'InformationCircleIcon',
  Lock: 'LockClosedIcon',
  LogIn: 'ArrowRightEndOnRectangleIcon',
  LogOut: 'ArrowLeftStartOnRectangleIcon',
  Mail: 'EnvelopeIcon',
  MapPin: 'MapPinIcon',
  Menu: 'Bars3Icon',
  MessageSquare: 'ChatBubbleLeftEllipsisIcon',
  Minus: 'MinusIcon',
  Package: 'CubeIcon',
  Pencil: 'PencilIcon',
  Phone: 'PhoneIcon',
  Plus: 'PlusIcon',
  RotateCcw: 'ArrowUturnLeftIcon',
  Save: 'DocumentArrowDownIcon',
  Search: 'MagnifyingGlassIcon',
  Send: 'PaperAirplaneIcon',
  Shield: 'ShieldCheckIcon',
  ShieldCheck: 'ShieldCheckIcon',
  ShoppingBag: 'ShoppingBagIcon',
  ShoppingCart: 'ShoppingCartIcon',
  SlidersHorizontal: 'AdjustmentsHorizontalIcon',
  Star: 'StarIcon',
  Store: 'BuildingStorefrontIcon',
  Tags: 'TagIcon',
  Trash2: 'TrashIcon',
  TrendingUp: 'ArrowTrendingUpIcon',
  Truck: 'TruckIcon',
  Upload: 'ArrowUpTrayIcon',
  User: 'UserIcon',
  UserPlus: 'UserPlusIcon',
  Users: 'UsersIcon',
  Wifi: 'WifiIcon',
  X: 'XMarkIcon',
  XCircle: 'XCircleIcon',
  ZoomIn: 'MagnifyingGlassPlusIcon',
  Loader2: 'ArrowPathIcon',
  LogOut: 'ArrowLeftStartOnRectangleIcon',
  Facebook: 'GlobeAltIcon',
  Instagram: 'GlobeAltIcon',
  // Aucun équivalent direct, on utilise des alternatives proches :
  Leaf: 'Squares2X2Icon',
  Sprout: 'Squares2X2Icon',
  Quote: 'ChatBubbleLeftRightIcon',
  Flower2: 'SparklesIcon',
  Apple: 'CircleStackIcon',
  Bean: 'CircleStackIcon',
  Droplets: 'BoltIcon',
  Wheat: 'CircleStackIcon',
  Recycle: 'ArrowsRightLeftIcon',
};

function convertSizeToClass(size) {
  const s = parseInt(size);
  if (s <= 4) return 'h-1 w-1';
  if (s <= 8) return 'h-2 w-2';
  if (s <= 12) return 'h-3 w-3';
  if (s <= 16) return 'h-4 w-4';
  if (s <= 20) return 'h-5 w-5';
  if (s <= 24) return 'h-6 w-6';
  if (s <= 28) return 'h-7 w-7';
  if (s <= 32) return 'h-8 w-8';
  if (s <= 36) return 'h-9 w-9';
  if (s <= 40) return 'h-10 w-10';
  if (s <= 48) return 'h-12 w-12';
  return 'h-6 w-6';
}

function processFile(filePath) {
  let content = fs.readFileSync(filePath, 'utf-8');
  const original = content;

  // Find the lucide import line
  const lucideImportRegex = /import\s*\{([^}]*)\}\s*from\s*['"]lucide-react['"]\s*;?/;
  const match = content.match(lucideImportRegex);
  if (!match) return false;

  const iconNames = match[1].split(',').map(s => s.trim()).filter(Boolean);
  const heroicons = iconNames.map(name => ICON_MAP[name.trim()] || name.trim() + 'Icon').filter(Boolean);

  if (heroicons.length === 0) return false;

  // Replace import
  const newImport = `import {\n  ${heroicons.join(',\n  ')}\n} from '@heroicons/react/24/outline';`;
  content = content.replace(lucideImportRegex, newImport);

  // Replace icon usages: <IconName size={X} .../> → <IconName className="h-X/4 w-X/4" .../>
  // Also handle self-closing tags and size prop variations
  for (const lucideName of iconNames) {
    const heroName = ICON_MAP[lucideName.trim()] || lucideName.trim() + 'Icon';
    if (!heroName) continue;

    // Pattern: <LucideName size={number} ...> or <LucideName ... size={number}>
    // Also: <LucideName className="..." ...> and <LucideName ...>
    // We need to replace size={X} with className="h-X/4 w-X/4"

    // First pass: replace size prop with className
    const sizeRegex = new RegExp(`(<${lucideName}[^>]*?)\\s+size=\\{([^}]+)\\}`, 'g');
    content = content.replace(sizeRegex, (match, before, sizeVal) => {
      const sizeClass = convertSizeToClass(sizeVal);
      // Check if there's already a className
      if (before.includes('className=')) {
        // Append to existing className
        return before.replace(/className="([^"]*)"/, (m, cls) => `className="${cls} ${sizeClass}"`);
      }
      return `${before} className="${sizeClass}"`;
    });

    // Second pass: replace remaining size without className
    // Actually, the first pass already handled all size props
    // Some icons might not have size prop (use default)
    // Replace the component name (ensure Heroicons naming)
    // Actually we keep the same icon name pattern for Heroicons
    // No need to rename the component usage since the import already maps correctly

    // But wait - Heroicons components are PascalCase with Icon suffix
    // So if the lucide name is "Search", the import is "MagnifyingGlassIcon"
    // But the JSX uses `<Search .../>` - we need to update the JSX tag names too!
    const tagRegex = new RegExp(`<${lucideName}([^>]*)/>`, 'g');
    content = content.replace(tagRegex, `<${heroName}$1/>`);

    const openTagRegex = new RegExp(`<${lucideName}([^>]*)>`, 'g');
    content = content.replace(openTagRegex, `<${heroName}$1>`);

    const closeTagRegex = new RegExp(`</${lucideName}>`, 'g');
    content = content.replace(closeTagRegex, `</${heroName}>`);
  }

  if (content !== original) {
    fs.writeFileSync(filePath, content, 'utf-8');
    return true;
  }
  return false;
}

// Walk through all tsx/ts files in src
function walkDir(dir) {
  const entries = fs.readdirSync(dir, { withFileTypes: true });
  let count = 0;
  for (const entry of entries) {
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory() && !entry.name.startsWith('.') && entry.name !== 'node_modules') {
      count += walkDir(fullPath);
    } else if (entry.isFile() && (entry.name.endsWith('.tsx') || entry.name.endsWith('.ts'))) {
      if (processFile(fullPath)) {
        console.log(`✅ ${path.relative(srcDir, fullPath)}`);
        count++;
      }
    }
  }
  return count;
}

console.log('🚀 Migration lucide-react → @heroicons/react...\n');
const total = walkDir(srcDir);
console.log(`\n✅ ${total} fichier(s) modifié(s).`);
