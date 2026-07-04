import { useState } from 'react';
import { 
  BookOpen, Calendar, User, Tag, Lightbulb, Target,
  ChevronDown, ChevronUp
} from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { realExperiences } from '@/data/mindTricks';
import { cn } from '@/lib/utils';

const categoryColors: Record<string, string> = {
  'Exposé': 'bg-red-500/20 text-red-400 border-red-500/30',
  'Mentalism': 'bg-violet-500/20 text-violet-400 border-violet-500/30',
  'Psychology': 'bg-blue-500/20 text-blue-400 border-blue-500/30',
  'Social Experiment': 'bg-amber-500/20 text-amber-400 border-amber-500/30'
};

export function ExperiencesSection() {
  const [expandedStory, setExpandedStory] = useState<string | null>(null);

  return (
    <section id="experiences" className="py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <Badge className="mb-4 bg-amber-500/20 text-amber-400 border-amber-500/30">
            <BookOpen className="w-3 h-3 mr-1" />
            True Stories
          </Badge>
          <h2 className="text-4xl font-bold text-white mb-4">
            Real Experiences
          </h2>
          <p className="text-slate-400 max-w-2xl mx-auto">
            Fascinating true stories from the world of mentalism, psychology experiments, 
            and the exposure of fraud. Learn from history's most intriguing cases.
          </p>
        </div>

        {/* Stories Grid */}
        <div className="space-y-6">
          {realExperiences.map((experience) => {
            const isExpanded = expandedStory === experience.id;

            return (
              <Card 
                key={experience.id}
                className={cn(
                  "bg-slate-900/50 border-slate-800 overflow-hidden transition-all duration-300",
                  isExpanded && "ring-2 ring-amber-500/30"
                )}
              >
                <CardContent className="p-6">
                  {/* Header */}
                  <div className="flex flex-wrap items-start justify-between gap-4 mb-4">
                    <div>
                      <div className="flex items-center gap-3 mb-2">
                        <Badge 
                          variant="outline" 
                          className={cn("text-xs", categoryColors[experience.category])}
                        >
                          <Tag className="w-3 h-3 mr-1" />
                          {experience.category}
                        </Badge>
                        <span className="text-sm text-slate-500 flex items-center gap-1">
                          <Calendar className="w-3 h-3" />
                          {experience.date}
                        </span>
                      </div>
                      <h3 className="text-xl font-bold text-white">{experience.title}</h3>
                      <p className="text-sm text-violet-400 flex items-center gap-1 mt-1">
                        <User className="w-3 h-3" />
                        {experience.person}
                      </p>
                    </div>
                  </div>

                  {/* Story Preview */}
                  <p className={cn(
                    "text-slate-400 leading-relaxed",
                    !isExpanded && "line-clamp-3"
                  )}>
                    {experience.story}
                  </p>

                  {/* Expanded Content */}
                  {isExpanded && (
                    <div className="mt-6 space-y-4 animate-in slide-in-from-top-2 duration-200">
                      {/* Lesson */}
                      <div className="bg-violet-500/10 border border-violet-500/20 rounded-lg p-4">
                        <h4 className="text-sm font-medium text-violet-300 mb-2 flex items-center gap-2">
                          <Lightbulb className="w-4 h-4" />
                          Key Lesson
                        </h4>
                        <p className="text-slate-300 text-sm">{experience.lesson}</p>
                      </div>

                      {/* Outcome */}
                      <div className="bg-emerald-500/10 border border-emerald-500/20 rounded-lg p-4">
                        <h4 className="text-sm font-medium text-emerald-300 mb-2 flex items-center gap-2">
                          <Target className="w-4 h-4" />
                          Outcome
                        </h4>
                        <p className="text-slate-300 text-sm">{experience.outcome}</p>
                      </div>
                    </div>
                  )}

                  {/* Toggle Button */}
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => setExpandedStory(isExpanded ? null : experience.id)}
                    className="mt-4 text-amber-400 hover:text-amber-300 hover:bg-amber-500/10"
                  >
                    {isExpanded ? (
                      <>
                        <ChevronUp className="w-4 h-4 mr-2" />
                        Read Less
                      </>
                    ) : (
                      <>
                        <ChevronDown className="w-4 h-4 mr-2" />
                        Read Full Story
                      </>
                    )}
                  </Button>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Quote */}
        <div className="mt-16 text-center">
          <blockquote className="max-w-3xl mx-auto">
            <p className="text-2xl text-slate-300 italic mb-4">
              "The easiest people to fool are those who think they can't be fooled."
            </p>
            <cite className="text-violet-400">— James "The Amazing" Randi</cite>
          </blockquote>
        </div>
      </div>
    </section>
  );
}
