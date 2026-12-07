import {
  Play,
  Pause,
  RotateCcw,
  Search,
  BookOpen,
  BarChart3,
  Award,
  Maximize2,
  Minimize2,
  SlidersHorizontal,
  Compass,
  Eye,
  EyeOff,
  Tag,
  X,
  ChevronLeft,
  ChevronRight,
  Focus,
  Globe,
  Sparkles,
  CheckCircle2,
  XCircle,
  Info,
  Keyboard,
  Menu,
  ArrowRight,
  Sun,
  Orbit,
  Gauge,
  Thermometer,
  Scale,
  Ruler,
  Clock,
  Moon,
  HelpCircle,
  Rewind,
  FastForward,
  Calendar,
  SkipBack,
  SkipForward,
} from 'lucide';

const ICONS = {
  play: Play,
  pause: Pause,
  reset: RotateCcw,
  search: Search,
  book: BookOpen,
  compare: BarChart3,
  quiz: Award,
  fullscreen: Maximize2,
  exitFullscreen: Minimize2,
  settings: SlidersHorizontal,
  overview: Compass,
  eye: Eye,
  eyeOff: EyeOff,
  tag: Tag,
  close: X,
  chevronLeft: ChevronLeft,
  chevronRight: ChevronRight,
  focus: Focus,
  globe: Globe,
  sparkles: Sparkles,
  check: CheckCircle2,
  wrong: XCircle,
  info: Info,
  keyboard: Keyboard,
  menu: Menu,
  arrowRight: ArrowRight,
  sun: Sun,
  orbit: Orbit,
  gauge: Gauge,
  thermometer: Thermometer,
  scale: Scale,
  ruler: Ruler,
  clock: Clock,
  moon: Moon,
  help: HelpCircle,
  rewind: Rewind,
  fastForward: FastForward,
  calendar: Calendar,
  stepBack: SkipBack,
  stepForward: SkipForward,
};

/**
 * Render a Lucide icon definition as an inline SVG string.
 */
export function iconSvg(name, size = 16, className = '') {
  const nodes = ICONS[name];
  if (!nodes) return '';
  const inner = nodes
    .map(([tag, attrs]) => {
      const attrStr = Object.entries(attrs)
        .map(([k, v]) => `${k}="${v}"`)
        .join(' ');
      return `<${tag} ${attrStr}></${tag}>`;
    })
    .join('');

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" class="icon ${className}" aria-hidden="true">${inner}</svg>`;
}

export function escapeHtml(str) {
  return String(str)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

export function isTypingInInput(event) {
  const target = event?.target;
  if (!target) return false;
  const tag = target.tagName;
  return (
    tag === 'INPUT' ||
    tag === 'TEXTAREA' ||
    tag === 'SELECT' ||
    target.isContentEditable
  );
}
