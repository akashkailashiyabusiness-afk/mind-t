import { 
  Cpu, 
  Workflow, 
  Database, 
  Share2,
  TrendingUp,
  Activity
} from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { interconnect } from '@/lib/interconnect';

interface DashboardStatsProps {
  connectionStatus: {
    hasApiBase: boolean;
    hasModel: boolean;
    hasApiKey: boolean;
    toolsConfigured: number;
    workflowsActive: number;
  };
  totalTools: number;
}

export function DashboardStats({ connectionStatus, totalTools }: DashboardStatsProps) {
  const workflows = interconnect.getWorkflows();
  const sharedDataCount = Object.keys(localStorage).filter(k => 
    k.startsWith('ai_shared_data_')
  ).length;

  const stats = [
    {
      label: 'Total Tools',
      value: totalTools,
      icon: Cpu,
      color: 'from-violet-500 to-purple-600',
      bgColor: 'bg-violet-500/10',
      textColor: 'text-violet-400'
    },
    {
      label: 'Active Workflows',
      value: workflows.length,
      icon: Workflow,
      color: 'from-emerald-500 to-teal-600',
      bgColor: 'bg-emerald-500/10',
      textColor: 'text-emerald-400'
    },
    {
      label: 'Data Connections',
      value: sharedDataCount,
      icon: Share2,
      color: 'from-amber-500 to-orange-600',
      bgColor: 'bg-amber-500/10',
      textColor: 'text-amber-400'
    },
    {
      label: 'Tools Configured',
      value: connectionStatus.toolsConfigured,
      icon: Database,
      color: 'from-cyan-500 to-blue-600',
      bgColor: 'bg-cyan-500/10',
      textColor: 'text-cyan-400'
    }
  ];

  return (
    <div className="space-y-6">
      {/* Welcome Banner */}
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-violet-600/20 via-purple-600/20 to-cyan-600/20 border border-violet-500/20 p-6">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiM4YjVjZjYiIGZpbGwtb3BhY2l0eT0iMC4wNSI+PGNpcmNsZSBjeD0iMzAiIGN5PSIzMCIgcj0iMiIvPjwvZz48L2c+PC9zdmc+')] opacity-50" />
        <div className="relative">
          <div className="flex items-center gap-2 mb-2">
            <Activity className="w-5 h-5 text-violet-400" />
            <span className="text-sm font-medium text-violet-300">System Status</span>
          </div>
          <h1 className="text-2xl font-bold text-white mb-2">
            Welcome to AI Tools Nexus
          </h1>
          <p className="text-slate-400 max-w-2xl">
            Your unified command center for {totalTools}+ AI-powered tools. 
            Connect, automate, and supercharge your workflow with intelligent interconnections.
          </p>
          
          <div className="flex items-center gap-4 mt-4">
            <div className="flex items-center gap-2">
              <div className={`w-2 h-2 rounded-full ${connectionStatus.hasApiBase ? 'bg-emerald-500' : 'bg-amber-500'} animate-pulse`} />
              <span className="text-sm text-slate-400">
                API {connectionStatus.hasApiBase ? 'Connected' : 'Not Configured'}
              </span>
            </div>
            <div className="flex items-center gap-2">
              <div className={`w-2 h-2 rounded-full ${connectionStatus.hasModel ? 'bg-emerald-500' : 'bg-amber-500'} animate-pulse`} />
              <span className="text-sm text-slate-400">
                Model {connectionStatus.hasModel ? 'Set' : 'Not Set'}
              </span>
            </div>
            <div className="flex items-center gap-2">
              <TrendingUp className="w-4 h-4 text-cyan-400" />
              <span className="text-sm text-slate-400">
                {workflows.length} Workflow{workflows.length !== 1 ? 's' : ''}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <Card 
              key={index}
              className="bg-slate-900/50 border-slate-800 hover:border-slate-700 transition-all duration-300 group"
            >
              <CardContent className="p-5">
                <div className="flex items-start justify-between">
                  <div>
                    <p className="text-sm text-slate-500 mb-1">{stat.label}</p>
                    <p className="text-2xl font-bold text-white group-hover:text-violet-300 transition-colors">
                      {stat.value}
                    </p>
                  </div>
                  <div className={`w-10 h-10 rounded-lg ${stat.bgColor} flex items-center justify-center`}>
                    <Icon className={`w-5 h-5 ${stat.textColor}`} />
                  </div>
                </div>
                <div className="mt-3 h-1 w-full bg-slate-800 rounded-full overflow-hidden">
                  <div 
                    className={`h-full bg-gradient-to-r ${stat.color} rounded-full transition-all duration-500`}
                    style={{ width: `${Math.min((stat.value / (index === 0 ? 40 : 10)) * 100, 100)}%` }}
                  />
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
