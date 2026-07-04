import { 
  LayoutDashboard, 
  Grid3X3, 
  Share2, 
  Workflow, 
  Settings, 
  Database,
  Brain,
  BarChart3,
  Search,
  Heart,
  Bot,
  Code,
  Clock,
  BookMarked,
  Lightbulb,
  Sparkles,
  ChevronRight
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { categories } from '@/data/tools';

interface SidebarProps {
  currentView: string;
  onViewChange: (view: any) => void;
  selectedCategory: string | null;
  onCategoryChange: (category: string | null) => void;
}

const navItems = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { id: 'tools', label: 'All Tools', icon: Grid3X3 },
  { id: 'interconnect', label: 'Interconnect', icon: Share2 },
  { id: 'workflows', label: 'Workflows', icon: Workflow },
  { id: 'data', label: 'Data Manager', icon: Database },
  { id: 'settings', label: 'Settings', icon: Settings },
];

const categoryIcons: Record<string, React.ElementType> = {
  Thinking: Brain,
  Data: BarChart3,
  Analysis: Search,
  Health: Heart,
  AI: Bot,
  Development: Code,
  Productivity: Clock,
  Research: BookMarked,
  Creative: Lightbulb
};

export function Sidebar({ 
  currentView, 
  onViewChange, 
  selectedCategory, 
  onCategoryChange 
}: SidebarProps) {
  return (
    <aside className="fixed left-0 top-0 h-full w-64 bg-slate-900/95 backdrop-blur-xl border-r border-slate-800 z-50">
      {/* Logo */}
      <div className="p-6 border-b border-slate-800">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-violet-500 to-cyan-500 flex items-center justify-center">
            <Sparkles className="w-5 h-5 text-white" />
          </div>
          <div>
            <h1 className="font-bold text-lg text-white">AI Tools Nexus</h1>
            <p className="text-xs text-slate-400">Connected Intelligence</p>
          </div>
        </div>
      </div>

      {/* Main Navigation */}
      <nav className="p-4">
        <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-3 px-3">
          Main
        </p>
        <ul className="space-y-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            return (
              <li key={item.id}>
                <button
                  onClick={() => onViewChange(item.id)}
                  className={cn(
                    "w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all duration-200",
                    currentView === item.id
                      ? "bg-violet-500/20 text-violet-300 border border-violet-500/30"
                      : "text-slate-400 hover:text-slate-100 hover:bg-slate-800/50"
                  )}
                >
                  <Icon className="w-4 h-4" />
                  {item.label}
                  {currentView === item.id && (
                    <ChevronRight className="w-4 h-4 ml-auto" />
                  )}
                </button>
              </li>
            );
          })}
        </ul>
      </nav>

      {/* Categories */}
      <div className="p-4 border-t border-slate-800">
        <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-3 px-3">
          Categories
        </p>
        <ul className="space-y-1">
          {categories.map((category) => {
            const Icon = categoryIcons[category.id] || Grid3X3;
            return (
              <li key={category.id}>
                <button
                  onClick={() => onCategoryChange(
                    selectedCategory === category.id ? null : category.id
                  )}
                  className={cn(
                    "w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-all duration-200",
                    selectedCategory === category.id
                      ? "text-white"
                      : "text-slate-400 hover:text-slate-100"
                  )}
                  style={{
                    backgroundColor: selectedCategory === category.id 
                      ? `${category.color}20` 
                      : 'transparent',
                    borderLeft: selectedCategory === category.id 
                      ? `3px solid ${category.color}` 
                      : '3px solid transparent'
                  }}
                >
                  <Icon 
                    className="w-4 h-4" 
                    style={{ color: category.color }}
                  />
                  {category.name}
                </button>
              </li>
            );
          })}
        </ul>
      </div>

      {/* Footer */}
      <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-slate-800">
        <div className="flex items-center gap-2 text-xs text-slate-500">
          <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
          System Active
        </div>
      </div>
    </aside>
  );
}
