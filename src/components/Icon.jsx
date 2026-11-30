import { ArrowLeft, BookOpen, Check, ChevronRight, CircleHelp, FolderOpen, Monitor, Pause, Play, Plus, RotateCcw, StepForward, Trash2, X } from 'lucide-react';

const icons = { arrow: ChevronRight, back: ArrowLeft, play: Play, pause: Pause, step: StepForward, reset: RotateCcw, lab: Monitor, folder: FolderOpen, book: BookOpen, close: X, plus: Plus, delete: Trash2, check: Check, help: CircleHelp };
export default function Icon({ name, size = 18 }) {
  const Component = icons[name] || ChevronRight;
  return <Component size={size} strokeWidth={1.6} aria-hidden="true" focusable="false" />;
}
