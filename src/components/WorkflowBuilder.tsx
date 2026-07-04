import { useState, useEffect } from 'react';
import { 
  Workflow, 
  Plus, 
  Play, 
  Trash2, 
  Save,
  ArrowRight,
  Clock,
  MoreVertical
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { interconnect } from '@/lib/interconnect';
import { predefinedWorkflows, tools, getToolById } from '@/data/tools';
import type { Workflow as WorkflowType } from '@/types/tools';
import { toast } from 'sonner';
import { cn } from '@/lib/utils';

export function WorkflowBuilder() {
  const [workflows, setWorkflows] = useState<WorkflowType[]>([]);
  const [isCreating, setIsCreating] = useState(false);
  const [newWorkflow, setNewWorkflow] = useState<Partial<WorkflowType>>({
    name: '',
    description: '',
    steps: []
  });
  const [runningWorkflow, setRunningWorkflow] = useState<string | null>(null);

  useEffect(() => {
    // Load workflows
    const savedWorkflows = interconnect.getWorkflows();
    if (savedWorkflows.length === 0) {
      // Initialize with predefined workflows
      predefinedWorkflows.forEach(w => interconnect.saveWorkflow(w));
      setWorkflows(predefinedWorkflows);
    } else {
      setWorkflows(savedWorkflows);
    }

    // Subscribe to workflow updates
    const unsubscribe = interconnect.subscribe('workflowUpdated', () => {
      setWorkflows(interconnect.getWorkflows());
    });

    return () => unsubscribe();
  }, []);

  const handleCreateWorkflow = () => {
    if (!newWorkflow.name || !newWorkflow.description) {
      toast.error('Please fill in all fields');
      return;
    }

    const workflow: WorkflowType = {
      id: `workflow-${Date.now()}`,
      name: newWorkflow.name,
      description: newWorkflow.description,
      steps: newWorkflow.steps || [],
      createdAt: Date.now()
    };

    interconnect.saveWorkflow(workflow);
    setWorkflows([...workflows, workflow]);
    setIsCreating(false);
    setNewWorkflow({ name: '', description: '', steps: [] });
    toast.success('Workflow created successfully');
  };

  const handleDeleteWorkflow = (id: string) => {
    interconnect.deleteWorkflow(id);
    setWorkflows(workflows.filter(w => w.id !== id));
    toast.success('Workflow deleted');
  };

  const handleRunWorkflow = async (id: string) => {
    setRunningWorkflow(id);
    toast.info('Running workflow...');
    
    const success = await interconnect.runWorkflow(id);
    
    if (success) {
      toast.success('Workflow completed successfully');
    } else {
      toast.error('Workflow failed');
    }
    
    setRunningWorkflow(null);
  };

  const addStepToWorkflow = (toolId: string) => {
    const tool = getToolById(toolId);
    if (!tool) return;

    setNewWorkflow(prev => ({
      ...prev,
      steps: [
        ...(prev.steps || []),
        {
          id: `step-${Date.now()}`,
          toolId,
          action: 'open',
          params: {}
        }
      ]
    }));
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-white">Workflow Builder</h2>
          <p className="text-slate-400 mt-1">
            Create automated workflows that chain multiple tools together
          </p>
        </div>
        <Dialog open={isCreating} onOpenChange={setIsCreating}>
          <DialogTrigger asChild>
            <Button className="bg-violet-600 hover:bg-violet-700">
              <Plus className="w-4 h-4 mr-2" />
              New Workflow
            </Button>
          </DialogTrigger>
          <DialogContent className="bg-slate-900 border-slate-800 max-w-2xl max-h-[80vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle className="text-white">Create New Workflow</DialogTitle>
            </DialogHeader>
            
            <div className="space-y-4 mt-4">
              <div>
                <label className="text-sm text-slate-400 mb-2 block">Workflow Name</label>
                <Input
                  value={newWorkflow.name}
                  onChange={(e) => setNewWorkflow(prev => ({ ...prev, name: e.target.value }))}
                  placeholder="e.g., Research to Report"
                  className="bg-slate-800 border-slate-700 text-white"
                />
              </div>
              
              <div>
                <label className="text-sm text-slate-400 mb-2 block">Description</label>
                <Input
                  value={newWorkflow.description}
                  onChange={(e) => setNewWorkflow(prev => ({ ...prev, description: e.target.value }))}
                  placeholder="What does this workflow do?"
                  className="bg-slate-800 border-slate-700 text-white"
                />
              </div>

              <div>
                <label className="text-sm text-slate-400 mb-2 block">Add Tools</label>
                <div className="grid grid-cols-2 gap-2 max-h-48 overflow-y-auto">
                  {tools.map(tool => (
                    <button
                      key={tool.id}
                      onClick={() => addStepToWorkflow(tool.id)}
                      className="flex items-center gap-2 p-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-left text-sm text-slate-300 transition-colors"
                    >
                      <Plus className="w-4 h-4 text-violet-400" />
                      {tool.name}
                    </button>
                  ))}
                </div>
              </div>

              {newWorkflow.steps && newWorkflow.steps.length > 0 && (
                <div>
                  <label className="text-sm text-slate-400 mb-2 block">Workflow Steps</label>
                  <div className="space-y-2">
                    {newWorkflow.steps.map((step, index) => {
                      const tool = getToolById(step.toolId);
                      return (
                        <div key={step.id} className="flex items-center gap-2 p-2 rounded-lg bg-slate-800">
                          <span className="w-6 h-6 rounded-full bg-violet-500/20 text-violet-400 text-xs flex items-center justify-center">
                            {index + 1}
                          </span>
                          <span className="text-sm text-slate-300">{tool?.name}</span>
                          <ArrowRight className="w-4 h-4 text-slate-500 ml-auto" />
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

              <div className="flex gap-2 pt-4">
                <Button 
                  onClick={handleCreateWorkflow}
                  className="flex-1 bg-violet-600 hover:bg-violet-700"
                >
                  <Save className="w-4 h-4 mr-2" />
                  Create Workflow
                </Button>
                <Button 
                  variant="outline" 
                  onClick={() => setIsCreating(false)}
                  className="border-slate-700 text-slate-300"
                >
                  Cancel
                </Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      {/* Workflows Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {workflows.map((workflow) => (
          <Card 
            key={workflow.id}
            className={cn(
              "bg-slate-900/50 border-slate-800 hover:border-slate-700 transition-all duration-300",
              runningWorkflow === workflow.id && "border-violet-500/50 animate-pulse"
            )}
          >
            <CardHeader className="pb-3">
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-violet-500/20 flex items-center justify-center">
                    <Workflow className="w-5 h-5 text-violet-400" />
                  </div>
                  <div>
                    <CardTitle className="text-base text-white">{workflow.name}</CardTitle>
                    <p className="text-xs text-slate-500">
                      {workflow.steps.length} step{workflow.steps.length !== 1 ? 's' : ''}
                    </p>
                  </div>
                </div>
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" size="icon" className="h-8 w-8">
                      <MoreVertical className="w-4 h-4 text-slate-400" />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end" className="bg-slate-900 border-slate-700">
                    <DropdownMenuItem 
                      onClick={() => handleRunWorkflow(workflow.id)}
                      className="text-emerald-400"
                    >
                      <Play className="w-4 h-4 mr-2" />
                      Run
                    </DropdownMenuItem>
                    <DropdownMenuItem 
                      onClick={() => handleDeleteWorkflow(workflow.id)}
                      className="text-red-400"
                    >
                      <Trash2 className="w-4 h-4 mr-2" />
                      Delete
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>
            </CardHeader>
            
            <CardContent className="pt-0">
              <p className="text-sm text-slate-400 mb-4 line-clamp-2">
                {workflow.description}
              </p>
              
              {/* Steps Preview */}
              <div className="flex items-center gap-1 mb-4 overflow-x-auto pb-2">
                {workflow.steps.map((step, index) => {
                  const tool = getToolById(step.toolId);
                  return (
                    <div key={step.id} className="flex items-center shrink-0">
                      <Badge 
                        variant="outline" 
                        className="text-xs border-slate-700 text-slate-400"
                      >
                        {tool?.name}
                      </Badge>
                      {index < workflow.steps.length - 1 && (
                        <ArrowRight className="w-3 h-3 text-slate-600 mx-1" />
                      )}
                    </div>
                  );
                })}
              </div>
              
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-xs text-slate-500">
                  <Clock className="w-3 h-3" />
                  {workflow.lastRun 
                    ? `Last run: ${new Date(workflow.lastRun).toLocaleDateString()}`
                    : 'Never run'
                  }
                </div>
                <Button 
                  size="sm"
                  onClick={() => handleRunWorkflow(workflow.id)}
                  disabled={runningWorkflow === workflow.id}
                  className="bg-violet-600 hover:bg-violet-700"
                >
                  {runningWorkflow === workflow.id ? (
                    <>
                      <Clock className="w-4 h-4 mr-1 animate-spin" />
                      Running...
                    </>
                  ) : (
                    <>
                      <Play className="w-4 h-4 mr-1" />
                      Run
                    </>
                  )}
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {workflows.length === 0 && (
        <div className="text-center py-12">
          <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-slate-800 flex items-center justify-center">
            <Workflow className="w-8 h-8 text-slate-500" />
          </div>
          <h3 className="text-lg font-medium text-slate-300">No workflows yet</h3>
          <p className="text-slate-500 mt-1">Create your first workflow to automate tool chains</p>
        </div>
      )}
    </div>
  );
}
