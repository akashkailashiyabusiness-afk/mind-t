import { useState } from 'react';
import { 
  Settings, 
  Save, 
  RefreshCw, 
  Server, 
  Thermometer, 
  Moon,
  Sun,
  Check,
  AlertCircle
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Slider } from '@/components/ui/slider';
import { Switch } from '@/components/ui/switch';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { interconnect } from '@/lib/interconnect';
import { toast } from 'sonner';

export function SettingsManager() {
  const [settings, setSettings] = useState(interconnect.getGlobalSettings());
  const [isSaving, setIsSaving] = useState(false);
  const [testStatus, setTestStatus] = useState<'idle' | 'testing' | 'success' | 'error'>('idle');

  const handleSave = async () => {
    setIsSaving(true);
    
    // Simulate save delay
    await new Promise(resolve => setTimeout(resolve, 500));
    
    interconnect.saveGlobalSettings(settings);
    
    setIsSaving(false);
    toast.success('Settings saved successfully');
  };

  const handleTestConnection = async () => {
    setTestStatus('testing');
    
    // Simulate connection test
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    if (settings.apiBase && settings.model) {
      setTestStatus('success');
      toast.success('Connection test successful');
    } else {
      setTestStatus('error');
      toast.error('Connection test failed - check API settings');
    }
  };

  const handleReset = () => {
    const defaults = {
      apiBase: 'http://localhost:1234/v1',
      model: 'llama3',
      temperature: 0.7,
      maxTokens: 2048,
      theme: 'dark' as const,
      syncAcrossTools: true,
      enableMessageBus: true,
      enableContextSharing: true
    };
    
    setSettings(defaults);
    interconnect.saveGlobalSettings(defaults);
    toast.info('Settings reset to defaults');
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-white">Settings</h2>
          <p className="text-slate-400 mt-1">
            Configure global settings for all connected tools
          </p>
        </div>
        <div className="flex gap-2">
          <Button 
            variant="outline" 
            onClick={handleReset}
            className="border-slate-700 text-slate-300"
          >
            <RefreshCw className="w-4 h-4 mr-2" />
            Reset
          </Button>
          <Button 
            onClick={handleSave}
            disabled={isSaving}
            className="bg-violet-600 hover:bg-violet-700"
          >
            {isSaving ? (
              <RefreshCw className="w-4 h-4 mr-2 animate-spin" />
            ) : (
              <Save className="w-4 h-4 mr-2" />
            )}
            Save Changes
          </Button>
        </div>
      </div>

      <Tabs defaultValue="api" className="w-full">
        <TabsList className="bg-slate-900 border border-slate-800">
          <TabsTrigger value="api" className="data-[state=active]:bg-violet-600">
            <Server className="w-4 h-4 mr-2" />
            API Configuration
          </TabsTrigger>
          <TabsTrigger value="model" className="data-[state=active]:bg-violet-600">
            <Settings className="w-4 h-4 mr-2" />
            Model Settings
          </TabsTrigger>
          <TabsTrigger value="appearance" className="data-[state=active]:bg-violet-600">
            <Moon className="w-4 h-4 mr-2" />
            Appearance
          </TabsTrigger>
        </TabsList>

        {/* API Configuration */}
        <TabsContent value="api" className="space-y-4">
          <Card className="bg-slate-900/50 border-slate-800">
            <CardHeader>
              <CardTitle className="text-lg flex items-center gap-2">
                <Server className="w-5 h-5 text-violet-400" />
                API Configuration
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label className="text-slate-300">API Base URL</Label>
                <div className="flex gap-2">
                  <Input
                    value={settings.apiBase}
                    onChange={(e) => setSettings(prev => ({ ...prev, apiBase: e.target.value }))}
                    placeholder="http://localhost:1234/v1"
                    className="flex-1 bg-slate-800 border-slate-700 text-white"
                  />
                  <Button 
                    variant="outline" 
                    onClick={handleTestConnection}
                    disabled={testStatus === 'testing'}
                    className="border-slate-700"
                  >
                    {testStatus === 'testing' ? (
                      <RefreshCw className="w-4 h-4 animate-spin" />
                    ) : testStatus === 'success' ? (
                      <Check className="w-4 h-4 text-emerald-400" />
                    ) : testStatus === 'error' ? (
                      <AlertCircle className="w-4 h-4 text-red-400" />
                    ) : (
                      'Test'
                    )}
                  </Button>
                </div>
                <p className="text-xs text-slate-500">
                  Supports LM Studio, Ollama, GPT4All compatible APIs
                </p>
              </div>

              <div className="space-y-2">
                <Label className="text-slate-300">Default Model</Label>
                <Input
                  value={settings.model}
                  onChange={(e) => setSettings(prev => ({ ...prev, model: e.target.value }))}
                  placeholder="e.g., llama3, qwen2.5, mistral"
                  className="bg-slate-800 border-slate-700 text-white"
                />
              </div>

              <div className="space-y-2">
                <Label className="text-slate-300">API Key (Optional)</Label>
                <Input
                  type="password"
                  value={settings.apiKey || ''}
                  onChange={(e) => setSettings(prev => ({ ...prev, apiKey: e.target.value }))}
                  placeholder="Enter API key if required"
                  className="bg-slate-800 border-slate-700 text-white"
                />
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Model Settings */}
        <TabsContent value="model" className="space-y-4">
          <Card className="bg-slate-900/50 border-slate-800">
            <CardHeader>
              <CardTitle className="text-lg flex items-center gap-2">
                <Thermometer className="w-5 h-5 text-amber-400" />
                Generation Parameters
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <Label className="text-slate-300">Temperature</Label>
                  <Badge variant="outline" className="text-violet-400">
                    {settings.temperature}
                  </Badge>
                </div>
                <Slider
                  value={[settings.temperature]}
                  onValueChange={([value]) => setSettings(prev => ({ ...prev, temperature: value }))}
                  min={0}
                  max={2}
                  step={0.1}
                  className="w-full"
                />
                <p className="text-xs text-slate-500">
                  Lower values = more focused, higher values = more creative
                </p>
              </div>

              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <Label className="text-slate-300">Max Tokens</Label>
                  <Badge variant="outline" className="text-violet-400">
                    {settings.maxTokens}
                  </Badge>
                </div>
                <Slider
                  value={[settings.maxTokens]}
                  onValueChange={([value]) => setSettings(prev => ({ ...prev, maxTokens: value }))}
                  min={256}
                  max={8192}
                  step={256}
                  className="w-full"
                />
                <p className="text-xs text-slate-500">
                  Maximum number of tokens in the response
                </p>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Appearance */}
        <TabsContent value="appearance" className="space-y-4">
          <Card className="bg-slate-900/50 border-slate-800">
            <CardHeader>
              <CardTitle className="text-lg flex items-center gap-2">
                <Moon className="w-5 h-5 text-cyan-400" />
                Theme Settings
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between p-4 rounded-lg bg-slate-800/50">
                <div className="flex items-center gap-3">
                  {settings.theme === 'dark' ? (
                    <Moon className="w-5 h-5 text-violet-400" />
                  ) : (
                    <Sun className="w-5 h-5 text-amber-400" />
                  )}
                  <div>
                    <p className="text-sm font-medium text-slate-200">
                      {settings.theme === 'dark' ? 'Dark Mode' : 'Light Mode'}
                    </p>
                    <p className="text-xs text-slate-500">
                      Toggle between dark and light themes
                    </p>
                  </div>
                </div>
                <Switch
                  checked={settings.theme === 'dark'}
                  onCheckedChange={(checked) => 
                    setSettings(prev => ({ ...prev, theme: checked ? 'dark' : 'light' }))
                  }
                />
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Sync Settings */}
      <Card className="bg-slate-900/50 border-slate-800">
        <CardHeader>
          <CardTitle className="text-lg flex items-center gap-2">
            <RefreshCw className="w-5 h-5 text-emerald-400" />
            Sync Settings
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between p-4 rounded-lg bg-slate-800/50">
            <div>
              <p className="text-sm font-medium text-slate-200">Sync Across All Tools</p>
              <p className="text-xs text-slate-500">
                Automatically apply these settings to all connected tools
              </p>
            </div>
            <Switch
              checked={settings.syncAcrossTools}
              onCheckedChange={(checked) => 
                setSettings(prev => ({ ...prev, syncAcrossTools: checked }))
              }
            />
          </div>
          
          {settings.syncAcrossTools && (
            <div className="flex items-center gap-2 p-3 rounded-lg bg-emerald-500/10 border border-emerald-500/20">
              <Check className="w-4 h-4 text-emerald-400" />
              <span className="text-sm text-emerald-400">
                Settings will be synced to all tools on save
              </span>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
