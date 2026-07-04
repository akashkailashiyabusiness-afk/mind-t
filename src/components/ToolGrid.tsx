import { 
  Brain, BarChart3, Search, Heart, Bot, Code, Clock, BookMarked, Lightbulb,
  ExternalLink, Sparkles, Star, ArrowRight
} from 'lucide-react';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { tools, categories, getToolsByCategory } from '@/data/tools';
import { cn } from '@/lib/utils';

interface ToolGridProps {
  searchQuery: string;
  selectedCategory: string | null;
  onToolLaunch: (toolId: string) => void;
  limit?: number;
}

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

export function ToolGrid({ searchQuery, selectedCategory, onToolLaunch, limit }: ToolGridProps) {
  // Filter tools based on search and category
  let filteredTools = tools;
  
  if (searchQuery) {
    const query = searchQuery.toLowerCase();
    filteredTools = filteredTools.filter(tool => 
      tool.name.toLowerCase().includes(query) ||
      tool.description.toLowerCase().includes(query) ||
      tool.features.some(f => f.toLowerCase().includes(query))
    );
  }
  
  if (selectedCategory) {
    filteredTools = getToolsByCategory(selectedCategory as import('@/types/tools').ToolCategory);
  }
  
  if (limit) {
    filteredTools = filteredTools.slice(0, limit);
  }

  const displayTools = limit ? filteredTools : filteredTools;

  return (
    <div className="space-y-6">
      {/* Section Header */}
      {!limit && (
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold text-white">
              {selectedCategory 
                ? categories.find(c => c.id === selectedCategory)?.name 
                : 'All Tools'}
            </h2>
            <p className="text-slate-400 mt-1">
              {displayTools.length} tool{displayTools.length !== 1 ? 's' : ''} available
            </p>
          </div>
          {selectedCategory && (
            <Button 
              variant="outline" 
              onClick={() => window.location.reload()}
              className="border-slate-700 text-slate-300"
            >
              Clear Filter
            </Button>
          )}
        </div>
      )}

      {limit && (
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-bold text-white">Featured Tools</h2>
          <Button 
            variant="ghost" 
            size="sm"
            className="text-violet-400 hover:text-violet-300"
          >
            View All <ArrowRight className="w-4 h-4 ml-1" />
          </Button>
        </div>
      )}

      {/* Tools Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
        {displayTools.map((tool) => {
          const Icon = categoryIcons[tool.category] || Brain;
          const category = categories.find(c => c.id === tool.category);
          
          return (
            <Card 
              key={tool.id}
              className={cn(
                "group relative bg-slate-900/50 border-slate-800 hover:border-slate-700 transition-all duration-300 overflow-hidden",
                "hover:shadow-xl hover:shadow-violet-500/5 hover:-translate-y-1"
              )}
            >
              {/* Gradient Border Effect */}
              <div 
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                style={{
                  background: `linear-gradient(135deg, ${tool.color}20, transparent)`,
                }}
              />
              
              <CardHeader className="relative pb-3">
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-3">
                    <div 
                      className="w-10 h-10 rounded-lg flex items-center justify-center"
                      style={{ backgroundColor: `${tool.color}20` }}
                    >
                      <Icon 
                        className="w-5 h-5" 
                        style={{ color: tool.color }}
                      />
                    </div>
                    <div>
                      <h3 className="font-semibold text-white group-hover:text-violet-300 transition-colors">
                        {tool.name}
                      </h3>
                      <p className="text-xs text-slate-500">{category?.name}</p>
                    </div>
                  </div>
                  <div className="flex gap-1">
                    {tool.isNew && (
                      <Badge className="bg-emerald-500/20 text-emerald-400 text-xs">
                        <Sparkles className="w-3 h-3 mr-1" />
                        NEW
                      </Badge>
                    )}
                    {tool.isAdvanced && (
                      <Badge className="bg-violet-500/20 text-violet-400 text-xs">
                        <Star className="w-3 h-3 mr-1" />
                        PRO
                      </Badge>
                    )}
                  </div>
                </div>
              </CardHeader>
              
              <CardContent className="relative pt-0">
                <p className="text-sm text-slate-400 mb-4 line-clamp-2">
                  {tool.description}
                </p>
                
                {/* Features */}
                <div className="flex flex-wrap gap-1.5 mb-4">
                  {tool.features.slice(0, 3).map((feature, idx) => (
                    <span 
                      key={idx}
                      className="text-xs px-2 py-0.5 rounded-full bg-slate-800 text-slate-400"
                    >
                      {feature}
                    </span>
                  ))}
                </div>
                
                {/* Actions */}
                <div className="flex gap-2">
                  <Button 
                    size="sm"
                    className="flex-1 bg-violet-600 hover:bg-violet-700 text-white"
                    onClick={() => onToolLaunch(tool.id)}
                  >
                    <ExternalLink className="w-4 h-4 mr-1" />
                    Launch
                  </Button>
                  {tool.externalUrl && (
                    <Button 
                      size="sm"
                      variant="outline"
                      className="border-slate-700 text-slate-400"
                      onClick={() => window.open(tool.externalUrl, '_blank')}
                    >
                      Open
                    </Button>
                  )}
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {displayTools.length === 0 && (
        <div className="text-center py-12">
          <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-slate-800 flex items-center justify-center">
            <Search className="w-8 h-8 text-slate-500" />
          </div>
          <h3 className="text-lg font-medium text-slate-300">No tools found</h3>
          <p className="text-slate-500 mt-1">Try adjusting your search or filter</p>
        </div>
      )}
    </div>
  );
}
