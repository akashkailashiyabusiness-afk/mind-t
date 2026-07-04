import { useState } from 'react';
import { 
  Brain, Eye, Sparkles, Database, MessageCircle, User, Layers,
  ChevronDown, ChevronUp, Lightbulb, History, PlayCircle, BookOpen,
  Copy, Check
} from 'lucide-react';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { mindTricks, categories } from '@/data/mindTricks';
import { cn } from '@/lib/utils';
import { toast } from 'sonner';

const categoryIcons: Record<string, React.ElementType> = {
  psychology: Brain,
  mentalism: Eye,
  'card-tricks': Layers,
  memory: Database,
  nlp: MessageCircle,
  'cold-reading': User,
  'body-language': Eye
};

const difficultyColors = {
  beginner: 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30',
  intermediate: 'bg-amber-500/20 text-amber-400 border-amber-500/30',
  advanced: 'bg-red-500/20 text-red-400 border-red-500/30'
};

export function TricksSection() {
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [expandedTrick, setExpandedTrick] = useState<string | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const filteredTricks = selectedCategory 
    ? mindTricks.filter(t => t.category === selectedCategory)
    : mindTricks;

  const copyToClipboard = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    toast.success('Copied to clipboard!');
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <section id="tricks" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <Badge className="mb-4 bg-violet-500/20 text-violet-400 border-violet-500/30">
            <Sparkles className="w-3 h-3 mr-1" />
            Learn & Master
          </Badge>
          <h2 className="text-4xl font-bold text-white mb-4">
            Mind Tricks & Techniques
          </h2>
          <p className="text-slate-400 max-w-2xl mx-auto">
            Explore the secrets behind mentalism, psychological illusions, and the art of influence. 
            From beginner tricks to advanced techniques used by professionals.
          </p>
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          <button
            onClick={() => setSelectedCategory(null)}
            className={cn(
              "px-4 py-2 rounded-full text-sm font-medium transition-all",
              selectedCategory === null
                ? "bg-violet-600 text-white"
                : "bg-slate-800 text-slate-400 hover:bg-slate-700 hover:text-white"
            )}
          >
            All Tricks
          </button>
          {categories.map((cat) => {
            const Icon = categoryIcons[cat.id] || Brain;
            return (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={cn(
                  "flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium transition-all",
                  selectedCategory === cat.id
                    ? "text-white"
                    : "bg-slate-800 text-slate-400 hover:bg-slate-700 hover:text-white"
                )}
                style={{
                  backgroundColor: selectedCategory === cat.id ? cat.color : undefined
                }}
              >
                <Icon className="w-4 h-4" />
                {cat.name}
              </button>
            );
          })}
        </div>

        {/* Category Description */}
        {selectedCategory && (
          <div className="mb-8 p-4 rounded-xl bg-slate-800/50 border border-slate-700">
            <p className="text-slate-400 text-center">
              {categories.find(c => c.id === selectedCategory)?.description}
            </p>
          </div>
        )}

        {/* Tricks Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {filteredTricks.map((trick) => {
            const Icon = categoryIcons[trick.category] || Brain;
            const category = categories.find(c => c.id === trick.category);
            const isExpanded = expandedTrick === trick.id;

            return (
              <Card 
                key={trick.id}
                className={cn(
                  "bg-slate-900/50 border-slate-800 overflow-hidden transition-all duration-300",
                  isExpanded && "ring-2 ring-violet-500/30"
                )}
              >
                <CardHeader className="pb-4">
                  <div className="flex items-start justify-between">
                    <div className="flex items-center gap-3">
                      <div 
                        className="w-10 h-10 rounded-lg flex items-center justify-center"
                        style={{ backgroundColor: `${category?.color}20` }}
                      >
                        <Icon 
                          className="w-5 h-5" 
                          style={{ color: category?.color }}
                        />
                      </div>
                      <div>
                        <h3 className="font-semibold text-white">{trick.title}</h3>
                        <p className="text-xs text-slate-500">{category?.name}</p>
                      </div>
                    </div>
                    <Badge 
                      variant="outline" 
                      className={cn("text-xs", difficultyColors[trick.difficulty])}
                    >
                      {trick.difficulty}
                    </Badge>
                  </div>
                </CardHeader>

                <CardContent className="pt-0">
                  <p className="text-slate-400 text-sm mb-4">
                    {trick.description}
                  </p>

                  {/* Expandable Content */}
                  {isExpanded && (
                    <div className="space-y-5 mb-4 animate-in slide-in-from-top-2 duration-200">
                      {/* Steps */}
                      <div className="bg-slate-800/30 rounded-lg p-4">
                        <h4 className="text-sm font-medium text-violet-300 mb-3 flex items-center gap-2">
                          <PlayCircle className="w-4 h-4" />
                          Step-by-Step Instructions
                        </h4>
                        <ol className="space-y-3">
                          {trick.steps.map((step, idx) => (
                            <li 
                              key={idx}
                              className="flex gap-3 text-sm text-slate-300"
                            >
                              <span className="w-6 h-6 rounded-full bg-violet-500/20 text-violet-400 text-xs flex items-center justify-center shrink-0">
                                {idx + 1}
                              </span>
                              <span className="flex-1">{step}</span>
                            </li>
                          ))}
                        </ol>
                      </div>

                      {/* Examples (if available) */}
                      {trick.examples && trick.examples.length > 0 && (
                        <div>
                          <h4 className="text-sm font-medium text-cyan-300 mb-3 flex items-center gap-2">
                            <BookOpen className="w-4 h-4" />
                            Example Statements
                          </h4>
                          <div className="space-y-2">
                            {trick.examples.map((example, idx) => (
                              <div 
                                key={idx}
                                className="flex items-start gap-2 p-3 rounded-lg bg-slate-800/50 group"
                              >
                                <span className="text-slate-400 text-sm flex-1 italic">"{example}"</span>
                                <button
                                  onClick={() => copyToClipboard(example, `${trick.id}-${idx}`)}
                                  className="text-slate-500 hover:text-violet-400 transition-colors"
                                >
                                  {copiedId === `${trick.id}-${idx}` ? (
                                    <Check className="w-4 h-4" />
                                  ) : (
                                    <Copy className="w-4 h-4" />
                                  )}
                                </button>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}

                      {/* Tips */}
                      <div className="bg-amber-500/5 rounded-lg p-4 border border-amber-500/10">
                        <h4 className="text-sm font-medium text-amber-300 mb-3 flex items-center gap-2">
                          <Lightbulb className="w-4 h-4" />
                          Pro Tips
                        </h4>
                        <ul className="space-y-2">
                          {trick.tips.map((tip, idx) => (
                            <li 
                              key={idx}
                              className="text-sm text-slate-400 flex items-start gap-2"
                            >
                              <span className="text-amber-400 mt-1">•</span>
                              {tip}
                            </li>
                          ))}
                        </ul>
                      </div>

                      {/* History */}
                      {trick.history && (
                        <div className="bg-cyan-500/5 rounded-lg p-4 border border-cyan-500/10">
                          <h4 className="text-sm font-medium text-cyan-300 mb-2 flex items-center gap-2">
                            <History className="w-4 h-4" />
                            History & Background
                          </h4>
                          <p className="text-sm text-slate-400">{trick.history}</p>
                        </div>
                      )}
                    </div>
                  )}

                  {/* Toggle Button */}
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => setExpandedTrick(isExpanded ? null : trick.id)}
                    className="w-full text-violet-400 hover:text-violet-300 hover:bg-violet-500/10"
                  >
                    {isExpanded ? (
                      <>
                        <ChevronUp className="w-4 h-4 mr-2" />
                        Show Less
                      </>
                    ) : (
                      <>
                        <ChevronDown className="w-4 h-4 mr-2" />
                        Learn This Trick
                      </>
                    )}
                  </Button>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {filteredTricks.length === 0 && (
          <div className="text-center py-12">
            <p className="text-slate-500">No tricks found in this category.</p>
          </div>
        )}

        {/* Stats */}
        <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="text-center p-4 rounded-lg bg-slate-800/30">
            <p className="text-3xl font-bold text-violet-400">{mindTricks.length}</p>
            <p className="text-sm text-slate-500">Total Tricks</p>
          </div>
          <div className="text-center p-4 rounded-lg bg-slate-800/30">
            <p className="text-3xl font-bold text-emerald-400">
              {mindTricks.filter(t => t.difficulty === 'beginner').length}
            </p>
            <p className="text-sm text-slate-500">Beginner</p>
          </div>
          <div className="text-center p-4 rounded-lg bg-slate-800/30">
            <p className="text-3xl font-bold text-amber-400">
              {mindTricks.filter(t => t.difficulty === 'intermediate').length}
            </p>
            <p className="text-sm text-slate-500">Intermediate</p>
          </div>
          <div className="text-center p-4 rounded-lg bg-slate-800/30">
            <p className="text-3xl font-bold text-red-400">
              {mindTricks.filter(t => t.difficulty === 'advanced').length}
            </p>
            <p className="text-sm text-slate-500">Advanced</p>
          </div>
        </div>
      </div>
    </section>
  );
}
