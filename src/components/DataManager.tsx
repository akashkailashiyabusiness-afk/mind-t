import { useState, useEffect } from 'react';
import { 
  Database, 
  Download, 
  Upload, 
  Trash2, 
  Share2, 
  FileJson,
  AlertCircle,
  RefreshCw,
  FolderOpen
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { interconnect } from '@/lib/interconnect';
import { tools } from '@/data/tools';
import { toast } from 'sonner';

export function DataManager() {
  const [, setExportData] = useState<any>(null);
  const [importText, setImportText] = useState('');
  const [sharedDataCount, setSharedDataCount] = useState(0);
  const [storageUsage, setStorageUsage] = useState(0);

  useEffect(() => {
    updateStats();
  }, []);

  const updateStats = () => {
    // Count shared data
    const connections = Object.keys(localStorage).filter(k => 
      k.startsWith('ai_shared_data_')
    ).length;
    setSharedDataCount(connections);

    // Calculate storage usage (approximate)
    let total = 0;
    for (let i = 0; i < localStorage.length; i++) {
      const key = localStorage.key(i);
      if (key) {
        total += localStorage.getItem(key)?.length || 0;
      }
    }
    setStorageUsage(Math.round(total / 1024)); // KB
  };

  const handleExport = () => {
    const data = interconnect.exportAllData();
    setExportData(data);
    
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `ai-tools-nexus-backup-${new Date().toISOString().split('T')[0]}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    
    toast.success('Data exported successfully');
  };

  const handleImport = () => {
    try {
      const data = JSON.parse(importText);
      const success = interconnect.importAllData(data);
      
      if (success) {
        toast.success('Data imported successfully');
        setImportText('');
        updateStats();
      } else {
        toast.error('Import failed');
      }
    } catch (e) {
      toast.error('Invalid JSON format');
    }
  };

  const handleClearAll = () => {
    if (confirm('Are you sure you want to clear all data? This cannot be undone.')) {
      // Clear all AI-related data
      const keysToRemove: string[] = [];
      for (let i = 0; i < localStorage.length; i++) {
        const key = localStorage.key(i);
        if (key?.startsWith('ai_') || key?.startsWith('ai_tool_') || key?.startsWith('ai_hub_')) {
          keysToRemove.push(key);
        }
      }
      keysToRemove.forEach(key => localStorage.removeItem(key));
      
      toast.success('All data cleared');
      updateStats();
    }
  };

  const getToolDataStatus = () => {
    return tools.map(tool => {
      const hasData = localStorage.getItem(`ai_tool_data_${tool.id}`) !== null;
      const hasSettings = localStorage.getItem(`ai_tool_settings_${tool.id}`) !== null;
      return { ...tool, hasData, hasSettings };
    });
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-white">Data Manager</h2>
          <p className="text-slate-400 mt-1">
            Export, import, and manage your tool data
          </p>
        </div>
        <div className="flex gap-2">
          <Button 
            variant="outline" 
            onClick={updateStats}
            className="border-slate-700 text-slate-300"
          >
            <RefreshCw className="w-4 h-4 mr-2" />
            Refresh
          </Button>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <Card className="bg-slate-900/50 border-slate-800">
          <CardContent className="p-5">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-slate-500">Storage Used</p>
                <p className="text-2xl font-bold text-white">{storageUsage} KB</p>
              </div>
              <div className="w-10 h-10 rounded-lg bg-violet-500/10 flex items-center justify-center">
                <Database className="w-5 h-5 text-violet-400" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-slate-900/50 border-slate-800">
          <CardContent className="p-5">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-slate-500">Data Connections</p>
                <p className="text-2xl font-bold text-white">{sharedDataCount}</p>
              </div>
              <div className="w-10 h-10 rounded-lg bg-emerald-500/10 flex items-center justify-center">
                <Share2 className="w-5 h-5 text-emerald-400" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-slate-900/50 border-slate-800">
          <CardContent className="p-5">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-slate-500">Tools with Data</p>
                <p className="text-2xl font-bold text-white">
                  {getToolDataStatus().filter(t => t.hasData || t.hasSettings).length}
                </p>
              </div>
              <div className="w-10 h-10 rounded-lg bg-amber-500/10 flex items-center justify-center">
                <FolderOpen className="w-5 h-5 text-amber-400" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Export/Import */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Card className="bg-slate-900/50 border-slate-800">
          <CardHeader>
            <CardTitle className="text-lg flex items-center gap-2">
              <Download className="w-5 h-5 text-emerald-400" />
              Export Data
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <p className="text-sm text-slate-400">
              Download a backup of all your tool data, settings, and workflows.
            </p>
            <Button 
              onClick={handleExport}
              className="w-full bg-emerald-600 hover:bg-emerald-700"
            >
              <FileJson className="w-4 h-4 mr-2" />
              Export All Data
            </Button>
          </CardContent>
        </Card>

        <Card className="bg-slate-900/50 border-slate-800">
          <CardHeader>
            <CardTitle className="text-lg flex items-center gap-2">
              <Upload className="w-5 h-5 text-violet-400" />
              Import Data
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <p className="text-sm text-slate-400">
              Restore your data from a previous backup.
            </p>
            <Dialog>
              <DialogTrigger asChild>
                <Button 
                  variant="outline"
                  className="w-full border-violet-500/30 text-violet-400"
                >
                  <Upload className="w-4 h-4 mr-2" />
                  Import Data
                </Button>
              </DialogTrigger>
              <DialogContent className="bg-slate-900 border-slate-800 max-w-lg">
                <DialogHeader>
                  <DialogTitle className="text-white">Import Data</DialogTitle>
                  <DialogDescription className="text-slate-400">
                    Paste your backup JSON data below
                  </DialogDescription>
                </DialogHeader>
                <div className="space-y-4 mt-4">
                  <textarea
                    value={importText}
                    onChange={(e) => setImportText(e.target.value)}
                    placeholder="Paste JSON data here..."
                    className="w-full h-48 p-3 rounded-lg bg-slate-800 border-slate-700 text-white text-sm font-mono resize-none focus:outline-none focus:ring-2 focus:ring-violet-500"
                  />
                  <Button 
                    onClick={handleImport}
                    disabled={!importText}
                    className="w-full bg-violet-600 hover:bg-violet-700"
                  >
                    <Upload className="w-4 h-4 mr-2" />
                    Import
                  </Button>
                </div>
              </DialogContent>
            </Dialog>
          </CardContent>
        </Card>
      </div>

      {/* Tool Data Status */}
      <Card className="bg-slate-900/50 border-slate-800">
        <CardHeader>
          <CardTitle className="text-lg flex items-center gap-2">
            <FolderOpen className="w-5 h-5 text-cyan-400" />
            Tool Data Status
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {getToolDataStatus().map((tool) => (
              <div 
                key={tool.id}
                className="flex items-center justify-between p-3 rounded-lg bg-slate-800/50"
              >
                <span className="text-sm text-slate-300">{tool.name}</span>
                <div className="flex gap-1">
                  {tool.hasData && (
                    <Badge className="bg-violet-500/20 text-violet-400 text-xs">
                      Data
                    </Badge>
                  )}
                  {tool.hasSettings && (
                    <Badge className="bg-emerald-500/20 text-emerald-400 text-xs">
                      Settings
                    </Badge>
                  )}
                  {!tool.hasData && !tool.hasSettings && (
                    <Badge variant="outline" className="text-slate-600 text-xs">
                      Empty
                    </Badge>
                  )}
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Danger Zone */}
      <Card className="bg-slate-900/50 border-red-900/30">
        <CardHeader>
          <CardTitle className="text-lg flex items-center gap-2 text-red-400">
            <AlertCircle className="w-5 h-5" />
            Danger Zone
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex items-center justify-between p-4 rounded-lg bg-red-950/20 border border-red-900/30">
            <div>
              <p className="text-sm font-medium text-red-300">Clear All Data</p>
              <p className="text-xs text-red-400/70">
                Permanently delete all tool data and settings. This cannot be undone.
              </p>
            </div>
            <Button 
              variant="destructive"
              onClick={handleClearAll}
              className="bg-red-600 hover:bg-red-700"
            >
              <Trash2 className="w-4 h-4 mr-2" />
              Clear All
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

