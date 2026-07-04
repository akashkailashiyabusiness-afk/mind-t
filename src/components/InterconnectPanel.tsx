import { useState, useEffect } from 'react';
import { 
  Share2, 
  Settings, 
  MessageSquare, 
  Check, 
  X,
  RefreshCw,
  Zap,
  Shield,
  Globe
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Switch } from '@/components/ui/switch';
import { interconnect } from '@/lib/interconnect';
import { toast } from 'sonner';

interface InterconnectPanelProps {
  compact?: boolean;
}

export function InterconnectPanel({ compact }: InterconnectPanelProps) {
  const [settings, setSettings] = useState(interconnect.getGlobalSettings());
  const [activeConnections, setActiveConnections] = useState(0);

  useEffect(() => {
    const unsubscribe = interconnect.subscribe('settingsChanged', (newSettings) => {
      setSettings(newSettings);
    });

    // Count active connections
    const connections = Object.keys(localStorage).filter(k => 
      k.startsWith('ai_shared_data_')
    ).length;
    setActiveConnections(connections);

    return () => unsubscribe();
  }, []);

  const handleToggle = (key: keyof typeof settings) => {
    const newSettings = { ...settings, [key]: !settings[key] };
    interconnect.saveGlobalSettings(newSettings);
    toast.success(`${key} ${newSettings[key] ? 'enabled' : 'disabled'}`);
  };

  const features = [
    {
      id: 'syncAcrossTools',
      label: 'Cross-Tool Sync',
      description: 'Sync settings across all tools',
      icon: RefreshCw,
      color: 'text-emerald-400'
    },
    {
      id: 'enableMessageBus',
      label: 'Message Bus',
      description: 'Real-time tool communication',
      icon: MessageSquare,
      color: 'text-violet-400'
    },
    {
      id: 'enableContextSharing',
      label: 'Context Sharing',
      description: 'Share context between tools',
      icon: Share2,
      color: 'text-cyan-400'
    }
  ];

  if (compact) {
    return (
      <Card className="bg-slate-900/50 border-slate-800">
        <CardHeader className="pb-3">
          <CardTitle className="text-lg flex items-center gap-2">
            <Zap className="w-5 h-5 text-violet-400" />
            Interconnection Hub
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {features.map((feature) => {
            const Icon = feature.icon;
            const isEnabled = settings[feature.id as keyof typeof settings];
            
            return (
              <div key={feature.id} className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className={`w-8 h-8 rounded-lg bg-slate-800 flex items-center justify-center`}>
                    <Icon className={`w-4 h-4 ${feature.color}`} />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-slate-200">{feature.label}</p>
                    <p className="text-xs text-slate-500">{feature.description}</p>
                  </div>
                </div>
                <Switch 
                  checked={isEnabled as boolean}
                  onCheckedChange={() => handleToggle(feature.id as keyof typeof settings)}
                />
              </div>
            );
          })}
          
          <div className="pt-3 border-t border-slate-800">
            <div className="flex items-center justify-between text-sm">
              <span className="text-slate-500">Active Connections</span>
              <Badge variant="outline" className="border-violet-500/30 text-violet-400">
                {activeConnections}
              </Badge>
            </div>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-white">Tool Interconnection</h2>
          <p className="text-slate-400 mt-1">
            Configure how your AI tools communicate and share data
          </p>
        </div>
        <Button 
          variant="outline" 
          className="border-violet-500/30 text-violet-400"
          onClick={() => {
            interconnect.syncSettingsToAllTools(settings);
            toast.success('Settings synced to all tools');
          }}
        >
          <RefreshCw className="w-4 h-4 mr-2" />
          Sync All
        </Button>
      </div>

      {/* Features Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {features.map((feature) => {
          const Icon = feature.icon;
          const isEnabled = settings[feature.id as keyof typeof settings];
          
          return (
            <Card 
              key={feature.id}
              className={`bg-slate-900/50 border-slate-800 transition-all duration-300 ${
                isEnabled ? 'border-violet-500/30 shadow-lg shadow-violet-500/5' : ''
              }`}
            >
              <CardContent className="p-5">
                <div className="flex items-start justify-between mb-4">
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${
                    isEnabled ? 'bg-violet-500/20' : 'bg-slate-800'
                  }`}>
                    <Icon className={`w-6 h-6 ${isEnabled ? feature.color : 'text-slate-500'}`} />
                  </div>
                  <Switch 
                    checked={isEnabled as boolean}
                    onCheckedChange={() => handleToggle(feature.id as keyof typeof settings)}
                  />
                </div>
                <h3 className="font-semibold text-white mb-1">{feature.label}</h3>
                <p className="text-sm text-slate-400">{feature.description}</p>
                
                <div className="mt-4 flex items-center gap-2">
                  {isEnabled ? (
                    <Badge className="bg-emerald-500/20 text-emerald-400">
                      <Check className="w-3 h-3 mr-1" />
                      Active
                    </Badge>
                  ) : (
                    <Badge variant="outline" className="text-slate-500">
                      <X className="w-3 h-3 mr-1" />
                      Disabled
                    </Badge>
                  )}
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Security & Privacy */}
      <Card className="bg-slate-900/50 border-slate-800">
        <CardHeader>
          <CardTitle className="text-lg flex items-center gap-2">
            <Shield className="w-5 h-5 text-emerald-400" />
            Security & Privacy
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between p-3 rounded-lg bg-slate-800/50">
            <div className="flex items-center gap-3">
              <Globe className="w-5 h-5 text-cyan-400" />
              <div>
                <p className="text-sm font-medium text-slate-200">Local-First Architecture</p>
                <p className="text-xs text-slate-500">All data stays on your device</p>
              </div>
            </div>
            <Badge className="bg-emerald-500/20 text-emerald-400">Enabled</Badge>
          </div>
          
          <div className="flex items-center justify-between p-3 rounded-lg bg-slate-800/50">
            <div className="flex items-center gap-3">
              <Settings className="w-5 h-5 text-violet-400" />
              <div>
                <p className="text-sm font-medium text-slate-200">Encrypted Storage</p>
                <p className="text-xs text-slate-500">LocalStorage with browser encryption</p>
              </div>
            </div>
            <Badge className="bg-emerald-500/20 text-emerald-400">Active</Badge>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
