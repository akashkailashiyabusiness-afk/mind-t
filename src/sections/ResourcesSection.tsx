import { useState } from 'react';
import { 
  BookOpen, Video, Globe, GraduationCap, FileText,
  Star, ExternalLink, Search, Filter
} from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { resources } from '@/data/mindTricks';
import { cn } from '@/lib/utils';

const typeIcons: Record<string, React.ElementType> = {
  book: BookOpen,
  video: Video,
  article: FileText,
  course: GraduationCap,
  website: Globe
};

const typeColors: Record<string, string> = {
  book: 'bg-emerald-500/20 text-emerald-400',
  video: 'bg-red-500/20 text-red-400',
  article: 'bg-blue-500/20 text-blue-400',
  course: 'bg-violet-500/20 text-violet-400',
  website: 'bg-cyan-500/20 text-cyan-400'
};

export function ResourcesSection() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedType, setSelectedType] = useState<string | null>(null);

  const filteredResources = resources.filter(resource => {
    const matchesSearch = 
      resource.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      resource.author.toLowerCase().includes(searchQuery.toLowerCase()) ||
      resource.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()));
    
    const matchesType = selectedType ? resource.type === selectedType : true;
    
    return matchesSearch && matchesType;
  });

  const renderStars = (rating: number) => {
    return Array(5).fill(0).map((_, i) => (
      <Star 
        key={i} 
        className={cn(
          "w-3 h-3",
          i < rating ? "text-amber-400 fill-amber-400" : "text-slate-600"
        )}
      />
    ));
  };

  return (
    <section id="resources" className="py-24 bg-slate-950/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <Badge className="mb-4 bg-cyan-500/20 text-cyan-400 border-cyan-500/30">
            <Globe className="w-3 h-3 mr-1" />
            Learn More
          </Badge>
          <h2 className="text-4xl font-bold text-white mb-4">
            Resources & Links
          </h2>
          <p className="text-slate-400 max-w-2xl mx-auto">
            Curated books, videos, courses, and websites to deepen your understanding 
            of mentalism, psychology, and critical thinking.
          </p>
        </div>

        {/* Search & Filter */}
        <div className="flex flex-col sm:flex-row gap-4 mb-8">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
            <Input
              type="text"
              placeholder="Search resources..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 bg-slate-800/50 border-slate-700 text-white"
            />
          </div>
          <div className="flex gap-2 flex-wrap">
            <Button
              variant={selectedType === null ? 'default' : 'outline'}
              size="sm"
              onClick={() => setSelectedType(null)}
              className={selectedType === null ? 'bg-violet-600' : 'border-slate-700 text-slate-400'}
            >
              <Filter className="w-4 h-4 mr-1" />
              All
            </Button>
            {(['book', 'video', 'course', 'website'] as const).map((type) => {
              const Icon = typeIcons[type];
              return (
                <Button
                  key={type}
                  variant={selectedType === type ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => setSelectedType(type)}
                  className={cn(
                    "capitalize",
                    selectedType === type ? 'bg-violet-600' : 'border-slate-700 text-slate-400'
                  )}
                >
                  <Icon className="w-4 h-4 mr-1" />
                  {type}s
                </Button>
              );
            })}
          </div>
        </div>

        {/* Resources Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredResources.map((resource) => {
            const Icon = typeIcons[resource.type];

            return (
              <Card 
                key={resource.id}
                className="bg-slate-900/50 border-slate-800 hover:border-slate-700 transition-all duration-300 group"
              >
                <CardContent className="p-5">
                  {/* Header */}
                  <div className="flex items-start justify-between mb-3">
                    <div 
                      className={cn(
                        "w-10 h-10 rounded-lg flex items-center justify-center",
                        typeColors[resource.type]
                      )}
                    >
                      <Icon className="w-5 h-5" />
                    </div>
                    <div className="flex items-center gap-1">
                      {renderStars(resource.rating)}
                    </div>
                  </div>

                  {/* Content */}
                  <h3 className="font-semibold text-white mb-1 group-hover:text-violet-300 transition-colors">
                    {resource.title}
                  </h3>
                  <p className="text-sm text-slate-500 mb-3">by {resource.author}</p>
                  <p className="text-sm text-slate-400 mb-4 line-clamp-2">
                    {resource.description}
                  </p>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-1.5 mb-4">
                    {resource.tags.map((tag, idx) => (
                      <span 
                        key={idx}
                        className="text-xs px-2 py-0.5 rounded-full bg-slate-800 text-slate-400"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* Action */}
                  {resource.url && (
                    <a
                      href={resource.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-sm text-violet-400 hover:text-violet-300 transition-colors"
                    >
                      <ExternalLink className="w-4 h-4" />
                      Visit Resource
                    </a>
                  )}
                </CardContent>
              </Card>
            );
          })}
        </div>

        {filteredResources.length === 0 && (
          <div className="text-center py-12">
            <p className="text-slate-500">No resources found matching your criteria.</p>
          </div>
        )}

        {/* Additional Links */}
        <div className="mt-16">
          <h3 className="text-xl font-bold text-white mb-6 text-center">
            External Resources
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              {
                title: 'James Randi Educational Foundation',
                url: 'https://web.randi.org/',
                description: 'Promoting critical thinking and skepticism'
              },
              {
                title: 'Skeptics Guide to the Universe',
                url: 'https://www.theskepticsguide.org/',
                description: 'Science and critical thinking podcast'
              },
              {
                title: 'Derren Brown Official',
                url: 'https://derrenbrown.co.uk/',
                description: 'Official website of the mentalist'
              },
              {
                title: 'Magic Circle',
                url: 'https://www.themagiccircle.co.uk/',
                description: 'The world\'s premier magic society'
              }
            ].map((link, idx) => (
              <a
                key={idx}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className="p-4 rounded-lg bg-slate-800/50 hover:bg-slate-800 border border-slate-700 hover:border-violet-500/30 transition-all group"
              >
                <h4 className="font-medium text-white group-hover:text-violet-300 transition-colors mb-1">
                  {link.title}
                </h4>
                <p className="text-xs text-slate-500">{link.description}</p>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
