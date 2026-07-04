import { Brain, Heart, ExternalLink, Github, Twitter, Youtube } from 'lucide-react';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-slate-950 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="md:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-violet-500 to-purple-600 flex items-center justify-center">
                <Brain className="w-5 h-5 text-white" />
              </div>
              <div>
                <span className="font-bold text-lg text-white">Mind Tricks</span>
                <span className="text-xs text-violet-400 block -mt-1">Academy</span>
              </div>
            </div>
            <p className="text-slate-400 text-sm max-w-md mb-4">
              Learn the art of mentalism, psychology, and critical thinking. 
              Explore the techniques used by masters like James Randi, Derren Brown, and more.
            </p>
            <div className="flex gap-3">
              <a 
                href="https://github.com" 
                target="_blank" 
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-lg bg-slate-800 flex items-center justify-center text-slate-400 hover:text-white hover:bg-slate-700 transition-colors"
              >
                <Github className="w-4 h-4" />
              </a>
              <a 
                href="https://twitter.com" 
                target="_blank" 
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-lg bg-slate-800 flex items-center justify-center text-slate-400 hover:text-white hover:bg-slate-700 transition-colors"
              >
                <Twitter className="w-4 h-4" />
              </a>
              <a 
                href="https://youtube.com" 
                target="_blank" 
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-lg bg-slate-800 flex items-center justify-center text-slate-400 hover:text-white hover:bg-slate-700 transition-colors"
              >
                <Youtube className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold text-white mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li>
                <a href="#tricks" className="text-slate-400 hover:text-violet-400 text-sm transition-colors">
                  Mind Tricks
                </a>
              </li>
              <li>
                <a href="#legends" className="text-slate-400 hover:text-violet-400 text-sm transition-colors">
                  Legend Profiles
                </a>
              </li>
              <li>
                <a href="#experiences" className="text-slate-400 hover:text-violet-400 text-sm transition-colors">
                  Real Stories
                </a>
              </li>
              <li>
                <a href="#resources" className="text-slate-400 hover:text-violet-400 text-sm transition-colors">
                  Resources
                </a>
              </li>
            </ul>
          </div>

          {/* External Resources */}
          <div>
            <h4 className="font-semibold text-white mb-4">External Resources</h4>
            <ul className="space-y-2">
              <li>
                <a 
                  href="https://web.randi.org/" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-slate-400 hover:text-violet-400 text-sm transition-colors flex items-center gap-1"
                >
                  JREF
                  <ExternalLink className="w-3 h-3" />
                </a>
              </li>
              <li>
                <a 
                  href="https://www.theskepticsguide.org/" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-slate-400 hover:text-violet-400 text-sm transition-colors flex items-center gap-1"
                >
                  Skeptics Guide
                  <ExternalLink className="w-3 h-3" />
                </a>
              </li>
              <li>
                <a 
                  href="https://derrenbrown.co.uk/" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-slate-400 hover:text-violet-400 text-sm transition-colors flex items-center gap-1"
                >
                  Derren Brown
                  <ExternalLink className="w-3 h-3" />
                </a>
              </li>
              <li>
                <a 
                  href="https://www.themagiccircle.co.uk/" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-slate-400 hover:text-violet-400 text-sm transition-colors flex items-center gap-1"
                >
                  Magic Circle
                  <ExternalLink className="w-3 h-3" />
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-12 pt-8 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-slate-500 text-sm">
            © {currentYear} Mind Tricks Academy. Educational purposes only.
          </p>
          <p className="text-slate-500 text-sm flex items-center gap-1">
            Made with <Heart className="w-4 h-4 text-red-500 fill-red-500" /> for critical thinking
          </p>
        </div>

        {/* Disclaimer */}
        <div className="mt-8 p-4 rounded-lg bg-slate-900/50 border border-slate-800">
          <p className="text-xs text-slate-500 text-center">
            <strong>Disclaimer:</strong> This website is for educational and entertainment purposes only. 
            The techniques shared here should be used responsibly and ethically. Always respect others' 
            privacy and consent. The goal is to promote critical thinking and understanding of psychological 
            principles, not to deceive or manipulate.
          </p>
        </div>
      </div>
    </footer>
  );
}
