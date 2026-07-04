import { useState } from 'react';
import { 
  Award, Quote, ExternalLink, Star, Sparkles,
  ChevronLeft, ChevronRight, Wand2, Trophy, BookOpen
} from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { legends } from '@/data/mindTricks';
import { cn } from '@/lib/utils';

export function LegendsSection() {
  const [activeLegend, setActiveLegend] = useState(legends[0]);
  const [activeTab, setActiveTab] = useState<'bio' | 'tricks' | 'quotes'>('bio');

  const currentIndex = legends.findIndex(l => l.id === activeLegend.id);

  const nextLegend = () => {
    const nextIndex = (currentIndex + 1) % legends.length;
    setActiveLegend(legends[nextIndex]);
    setActiveTab('bio');
  };

  const prevLegend = () => {
    const prevIndex = (currentIndex - 1 + legends.length) % legends.length;
    setActiveLegend(legends[prevIndex]);
    setActiveTab('bio');
  };

  return (
    <section id="legends" className="py-24 bg-slate-950/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <Badge className="mb-4 bg-purple-500/20 text-purple-400 border-purple-500/30">
            <Star className="w-3 h-3 mr-1" />
            Masters of the Craft
          </Badge>
          <h2 className="text-4xl font-bold text-white mb-4">
            Legendary Figures
          </h2>
          <p className="text-slate-400 max-w-2xl mx-auto">
            Learn from the masters who shaped the world of mentalism, magic, and skepticism. 
            Their stories, techniques, and wisdom continue to inspire.
          </p>
        </div>

        {/* Legend Navigation */}
        <div className="flex justify-center gap-2 mb-8 flex-wrap">
          {legends.map((legend) => (
            <button
              key={legend.id}
              onClick={() => {
                setActiveLegend(legend);
                setActiveTab('bio');
              }}
              className={cn(
                "px-4 py-2 rounded-full text-sm font-medium transition-all",
                activeLegend.id === legend.id
                  ? "bg-violet-600 text-white"
                  : "bg-slate-800 text-slate-400 hover:bg-slate-700 hover:text-white"
              )}
            >
              {legend.name.split(' ')[0]}
            </button>
          ))}
        </div>

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Profile Card */}
          <Card className="bg-slate-900/50 border-slate-800 lg:col-span-1">
            <CardContent className="p-6">
              {/* Avatar */}
              <div className="w-full aspect-square rounded-xl bg-gradient-to-br from-violet-500/20 via-purple-500/20 to-pink-500/20 flex items-center justify-center mb-6 border border-violet-500/20">
                <div className="text-center">
                  <Sparkles className="w-16 h-16 text-violet-400 mx-auto mb-3" />
                  <p className="text-slate-400 text-sm font-medium">{activeLegend.name}</p>
                </div>
              </div>

              <h3 className="text-2xl font-bold text-white mb-1">{activeLegend.name}</h3>
              <p className="text-violet-400 text-sm mb-2">{activeLegend.years}</p>
              <p className="text-slate-400 text-sm mb-6">{activeLegend.title}</p>

              {/* Quick Stats */}
              <div className="grid grid-cols-2 gap-3 mb-6">
                <div className="bg-slate-800/50 rounded-lg p-3 text-center">
                  <Trophy className="w-5 h-5 text-amber-400 mx-auto mb-1" />
                  <p className="text-xl font-bold text-white">{activeLegend.achievements.length}</p>
                  <p className="text-xs text-slate-500">Achievements</p>
                </div>
                <div className="bg-slate-800/50 rounded-lg p-3 text-center">
                  <Wand2 className="w-5 h-5 text-violet-400 mx-auto mb-1" />
                  <p className="text-xl font-bold text-white">{activeLegend.famousTricks.length}</p>
                  <p className="text-xs text-slate-500">Famous Tricks</p>
                </div>
              </div>

              {/* Resources */}
              <div>
                <p className="text-sm font-medium text-slate-300 mb-3 flex items-center gap-2">
                  <BookOpen className="w-4 h-4" />
                  Resources
                </p>
                <div className="space-y-2">
                  {activeLegend.resources.slice(0, 3).map((resource, idx) => (
                    <a
                      key={idx}
                      href={resource.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 text-sm text-slate-400 hover:text-violet-400 transition-colors p-2 rounded-lg hover:bg-slate-800/50"
                    >
                      <ExternalLink className="w-3 h-3" />
                      <span className="truncate">{resource.title}</span>
                    </a>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Details Card */}
          <Card className="bg-slate-900/50 border-slate-800 lg:col-span-2">
            <CardContent className="p-6">
              {/* Tabs */}
              <div className="flex gap-2 mb-6">
                {(['bio', 'tricks', 'quotes'] as const).map((tab) => (
                  <button
                    key={tab}
                    onClick={() => setActiveTab(tab)}
                    className={cn(
                      "px-4 py-2 rounded-lg text-sm font-medium capitalize transition-all",
                      activeTab === tab
                        ? "bg-violet-600 text-white"
                        : "bg-slate-800 text-slate-400 hover:bg-slate-700 hover:text-white"
                    )}
                  >
                    {tab}
                  </button>
                ))}
              </div>

              {/* Tab Content */}
              <div className="min-h-[350px]">
                {activeTab === 'bio' && (
                  <div className="space-y-6">
                    <div>
                      <h4 className="text-lg font-medium text-white mb-3 flex items-center gap-2">
                        <Award className="w-5 h-5 text-violet-400" />
                        Biography
                      </h4>
                      <p className="text-slate-400 leading-relaxed">{activeLegend.bio}</p>
                    </div>

                    <div>
                      <h4 className="text-lg font-medium text-white mb-3 flex items-center gap-2">
                        <Star className="w-5 h-5 text-amber-400" />
                        Key Achievements
                      </h4>
                      <ul className="space-y-2">
                        {activeLegend.achievements.map((achievement, idx) => (
                          <li 
                            key={idx}
                            className="flex items-start gap-3 text-slate-400"
                          >
                            <span className="w-5 h-5 rounded-full bg-violet-500/20 text-violet-400 text-xs flex items-center justify-center shrink-0 mt-0.5">
                              {idx + 1}
                            </span>
                            {achievement}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                )}

                {activeTab === 'tricks' && (
                  <div>
                    <h4 className="text-lg font-medium text-white mb-4 flex items-center gap-2">
                      <Wand2 className="w-5 h-5 text-purple-400" />
                      Famous Tricks & Contributions
                    </h4>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {activeLegend.famousTricks.map((trick, idx) => (
                        <div 
                          key={idx}
                          className="bg-slate-800/50 rounded-lg p-4 flex items-start gap-3 hover:bg-slate-800 transition-colors"
                        >
                          <span className="w-6 h-6 rounded-lg bg-purple-500/20 text-purple-400 text-xs flex items-center justify-center shrink-0">
                            {idx + 1}
                          </span>
                          <p className="text-slate-300 text-sm">{trick}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {activeTab === 'quotes' && (
                  <div>
                    <h4 className="text-lg font-medium text-white mb-4 flex items-center gap-2">
                      <Quote className="w-5 h-5 text-cyan-400" />
                      Memorable Quotes
                    </h4>
                    <div className="space-y-4">
                      {activeLegend.quotes.map((quote, idx) => (
                        <blockquote 
                          key={idx}
                          className="border-l-4 border-violet-500/30 pl-4 py-3 bg-slate-800/30 rounded-r-lg"
                        >
                          <p className="text-slate-300 italic">"{quote}"</p>
                          <cite className="text-sm text-slate-500 mt-2 block">
                            — {activeLegend.name}
                          </cite>
                        </blockquote>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* Navigation */}
              <div className="flex justify-between mt-6 pt-6 border-t border-slate-800">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={prevLegend}
                  className="border-slate-700 text-slate-400 hover:text-white"
                >
                  <ChevronLeft className="w-4 h-4 mr-2" />
                  Previous
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={nextLegend}
                  className="border-slate-700 text-slate-400 hover:text-white"
                >
                  Next
                  <ChevronRight className="w-4 h-4 ml-2" />
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}
