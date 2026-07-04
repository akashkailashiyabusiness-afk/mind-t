import { useState } from 'react';
import { 
  Rocket, 
  Search, 
  Star,
  Clock,
  ExternalLink
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { tools } from '@/data/tools';

interface ToolLauncherProps {
  onLaunch: (toolId: string) => void;
}

export function ToolLauncher({ onLaunch }: ToolLauncherProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [recentTools, setRecentTools] = useState<string[]>([]);

  // Get featured tools
  const featuredTools = tools.filter(t => t.isAdvanced || t.category === 'AI').slice(0, 4);

  // Filter tools based on search
  const filteredTools = searchQuery 
    ? tools.filter(t => 
        t.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        t.category.toLowerCase().includes(searchQuery.toLowerCase())
      ).slice(0, 5)
    : [];

  const handleLaunch = (toolId: string) => {
    // Add to recent
    setRecentTools(prev => {
      const updated = [toolId, ...prev.filter(id => id !== toolId)].slice(0, 5);
      return updated;
    });
    onLaunch(toolId);
  };

  return (
    <Card className="bg-slate-900/50 border-slate-800">
      <CardHeader className="pb-3">
        <CardTitle className="text-lg flex items-center gap-2">
          <Rocket className="w-5 h-5 text-cyan-400" />
          Quick Launch
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Search */}
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
          <Input
            type="text"
            placeholder="Quick launch tool..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-9 bg-slate-800 border-slate-700 text-white text-sm"
          />
        </div>

        {/* Search Results */}
        {searchQuery && filteredTools.length > 0 && (
          <div className="space-y-1">
            {filteredTools.map(tool => (
              <button
                key={tool.id}
                onClick={() => handleLaunch(tool.id)}
                className="w-full flex items-center gap-2 p-2 rounded-lg bg-slate-800/50 hover:bg-slate-700 text-left transition-colors"
              >
                <div 
                  className="w-6 h-6 rounded flex items-center justify-center text-xs font-bold"
                  style={{ backgroundColor: `${tool.color}30`, color: tool.color }}
                >
                  {tool.name.charAt(0)}
                </div>
                <span className="text-sm text-slate-300 flex-1">{tool.name}</span>
                <ExternalLink className="w-3 h-3 text-slate-500" />
              </button>
            ))}
          </div>
        )}

        {/* Recent Tools */}
        {recentTools.length > 0 && !searchQuery && (
          <div>
            <p className="text-xs text-slate-500 mb-2 flex items-center gap-1">
              <Clock className="w-3 h-3" />
              Recent
            </p>
            <div className="flex flex-wrap gap-1">
              {recentTools.map(toolId => {
                const tool = tools.find(t => t.id === toolId);
                if (!tool) return null;
                return (
                  <button
                    key={toolId}
                    onClick={() => handleLaunch(toolId)}
                    className="px-2 py-1 rounded-full bg-slate-800 hover:bg-slate-700 text-xs text-slate-300 transition-colors"
                  >
                    {tool.name}
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* Featured/New Tools */}
        {!searchQuery && (
          <div>
            <p className="text-xs text-slate-500 mb-2 flex items-center gap-1">
              <Star className="w-3 h-3" />
              Featured
            </p>
            <div className="space-y-1">
              {featuredTools.map(tool => (
                <button
                  key={tool.id}
                  onClick={() => handleLaunch(tool.id)}
                  className="w-full flex items-center gap-2 p-2 rounded-lg bg-slate-800/30 hover:bg-slate-800 text-left transition-colors group"
                >
                  <div 
                    className="w-6 h-6 rounded flex items-center justify-center"
                    style={{ backgroundColor: `${tool.color}20` }}
                  >
                    <span 
                      className="text-xs font-bold"
                      style={{ color: tool.color }}
                    >
                      {tool.name.charAt(0)}
                    </span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm text-slate-300 truncate group-hover:text-violet-300 transition-colors">
                      {tool.name}
                    </p>
                  </div>
                  {tool.isNew && (
                    <Badge className="bg-emerald-500/20 text-emerald-400 text-[10px]">
                      NEW
                    </Badge>
                  )}
                </button>
              ))}
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
