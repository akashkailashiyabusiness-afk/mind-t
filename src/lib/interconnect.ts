import type { ToolSettings, GlobalSettings, SharedData, Workflow } from '@/types/tools';

const HUB_KEY = 'ai_hub_cfg';
const DATA_PREFIX = 'ai_tool_data_';
const SETTINGS_PREFIX = 'ai_tool_settings_';
const WORKFLOWS_KEY = 'ai_workflows';
const SHARED_DATA_KEY = 'ai_shared_data';
const MESSAGE_QUEUE_KEY = 'ai_message_queue';

class InterconnectManager {
  private static instance: InterconnectManager;
  private messageListeners: Map<string, ((data: any) => void)[]> = new Map();
  private syncInterval: number | null = null;

  static getInstance(): InterconnectManager {
    if (!InterconnectManager.instance) {
      InterconnectManager.instance = new InterconnectManager();
    }
    return InterconnectManager.instance;
  }

  // Global Settings Management
  getGlobalSettings(): GlobalSettings {
    try {
      const stored = localStorage.getItem(HUB_KEY);
      if (stored) {
        return { ...this.getDefaultSettings(), ...JSON.parse(stored) };
      }
    } catch (e) {
      console.error('Error loading global settings:', e);
    }
    return this.getDefaultSettings();
  }

  private getDefaultSettings(): GlobalSettings {
    return {
      apiBase: 'http://localhost:1234/v1',
      model: 'llama3',
      temperature: 0.7,
      maxTokens: 2048,
      theme: 'dark',
      syncAcrossTools: true,
      enableMessageBus: true,
      enableContextSharing: true
    };
  }

  saveGlobalSettings(settings: Partial<GlobalSettings>): void {
    const current = this.getGlobalSettings();
    const updated = { ...current, ...settings };
    localStorage.setItem(HUB_KEY, JSON.stringify(updated));
    
    if (updated.syncAcrossTools) {
      this.syncSettingsToAllTools(updated);
    }
    
    this.notifyListeners('settingsChanged', updated);
  }

  // Tool-Specific Settings
  getToolSettings(toolId: string): ToolSettings | null {
    try {
      const stored = localStorage.getItem(`${SETTINGS_PREFIX}${toolId}`);
      return stored ? JSON.parse(stored) : null;
    } catch (e) {
      return null;
    }
  }

  saveToolSettings(toolId: string, settings: ToolSettings): void {
    localStorage.setItem(`${SETTINGS_PREFIX}${toolId}`, JSON.stringify(settings));
    this.notifyListeners('toolSettingsChanged', { toolId, settings });
  }

  syncSettingsToAllTools(settings: GlobalSettings): void {
    const toolIds = this.getAllToolIds();
    toolIds.forEach(toolId => {
      this.saveToolSettings(toolId, {
        ...this.getToolSettings(toolId),
        apiBase: settings.apiBase,
        model: settings.model,
        apiKey: settings.apiKey,
        temperature: settings.temperature,
        maxTokens: settings.maxTokens,
        theme: settings.theme
      });
    });
  }

  // Data Sharing
  shareData(fromTool: string, toTool: string, data: any, dataType: string = 'general'): string {
    const sharedData: SharedData = {
      id: this.generateId(),
      fromTool,
      toTool,
      type: dataType,
      data,
      timestamp: Date.now()
    };

    const existingData = this.getSharedDataForTool(toTool);
    existingData.push(sharedData);
    localStorage.setItem(`${SHARED_DATA_KEY}_${toTool}`, JSON.stringify(existingData));

    this.notifyListeners('dataShared', sharedData);
    this.broadcastMessage('dataReceived', { toTool, sharedData });

    return sharedData.id;
  }

  getSharedDataForTool(toolId: string): SharedData[] {
    try {
      const stored = localStorage.getItem(`${SHARED_DATA_KEY}_${toolId}`);
      return stored ? JSON.parse(stored) : [];
    } catch (e) {
      return [];
    }
  }

  clearSharedData(toolId: string): void {
    localStorage.removeItem(`${SHARED_DATA_KEY}_${toolId}`);
  }

  // Tool Data Export/Import
  exportToolData(toolId: string): any {
    const dataKey = `${DATA_PREFIX}${toolId}`;
    const settingsKey = `${SETTINGS_PREFIX}${toolId}`;
    
    return {
      toolId,
      data: localStorage.getItem(dataKey),
      settings: localStorage.getItem(settingsKey),
      exportedAt: Date.now()
    };
  }

  importToolData(toolData: any): boolean {
    try {
      if (toolData.data) {
        localStorage.setItem(`${DATA_PREFIX}${toolData.toolId}`, toolData.data);
      }
      if (toolData.settings) {
        localStorage.setItem(`${SETTINGS_PREFIX}${toolData.toolId}`, toolData.settings);
      }
      return true;
    } catch (e) {
      console.error('Import failed:', e);
      return false;
    }
  }

  exportAllData(): any {
    const toolIds = this.getAllToolIds();
    const exportData = {
      version: '2.0',
      exportedAt: Date.now(),
      globalSettings: this.getGlobalSettings(),
      workflows: this.getWorkflows(),
      tools: {} as Record<string, any>
    };

    toolIds.forEach(toolId => {
      const toolData = this.exportToolData(toolId);
      if (toolData.data || toolData.settings) {
        exportData.tools[toolId] = toolData;
      }
    });

    return exportData;
  }

  importAllData(importData: any): boolean {
    try {
      if (importData.globalSettings) {
        this.saveGlobalSettings(importData.globalSettings);
      }
      
      if (importData.workflows) {
        localStorage.setItem(WORKFLOWS_KEY, JSON.stringify(importData.workflows));
      }

      if (importData.tools) {
        Object.values(importData.tools).forEach((toolData: any) => {
          this.importToolData(toolData);
        });
      }

      return true;
    } catch (e) {
      console.error('Bulk import failed:', e);
      return false;
    }
  }

  // Workflow Management
  getWorkflows(): Workflow[] {
    try {
      const stored = localStorage.getItem(WORKFLOWS_KEY);
      return stored ? JSON.parse(stored) : [];
    } catch (e) {
      return [];
    }
  }

  saveWorkflow(workflow: Workflow): void {
    const workflows = this.getWorkflows();
    const existingIndex = workflows.findIndex(w => w.id === workflow.id);
    
    if (existingIndex >= 0) {
      workflows[existingIndex] = workflow;
    } else {
      workflows.push(workflow);
    }
    
    localStorage.setItem(WORKFLOWS_KEY, JSON.stringify(workflows));
    this.notifyListeners('workflowUpdated', workflow);
  }

  deleteWorkflow(workflowId: string): void {
    const workflows = this.getWorkflows().filter(w => w.id !== workflowId);
    localStorage.setItem(WORKFLOWS_KEY, JSON.stringify(workflows));
    this.notifyListeners('workflowDeleted', { workflowId });
  }

  async runWorkflow(workflowId: string): Promise<boolean> {
    const workflow = this.getWorkflows().find(w => w.id === workflowId);
    if (!workflow) return false;

    this.notifyListeners('workflowStarted', { workflowId });

    for (let i = 0; i < workflow.steps.length; i++) {
      const step = workflow.steps[i];
      await this.executeWorkflowStep(step);
      
      if (i < workflow.steps.length - 1) {
        await new Promise(resolve => setTimeout(resolve, 500));
      }
    }

    workflow.lastRun = Date.now();
    this.saveWorkflow(workflow);
    
    this.notifyListeners('workflowCompleted', { workflowId });
    return true;
  }

  private async executeWorkflowStep(step: any): Promise<void> {
    this.notifyListeners('workflowStepStarted', { step });
    
    switch (step.action) {
      case 'open':
        this.openTool(step.toolId, step.params);
        break;
      case 'share':
        if (step.params.from && step.params.to) {
          this.shareData(step.params.from, step.params.to, step.params.data, step.params.dataType);
        }
        break;
      case 'notify':
        this.notifyListeners('workflowNotification', { message: step.params.message });
        break;
    }
    
    this.notifyListeners('workflowStepCompleted', { step });
  }

  // Message Bus
  subscribe(event: string, callback: (data: any) => void): () => void {
    if (!this.messageListeners.has(event)) {
      this.messageListeners.set(event, []);
    }
    this.messageListeners.get(event)!.push(callback);

    return () => {
      const listeners = this.messageListeners.get(event);
      if (listeners) {
        const index = listeners.indexOf(callback);
        if (index > -1) listeners.splice(index, 1);
      }
    };
  }

  broadcastMessage(type: string, data: any): void {
    const message = {
      type,
      data,
      timestamp: Date.now(),
      id: this.generateId()
    };

    // Store in queue for cross-tab communication
    const queue = this.getMessageQueue();
    queue.push(message);
    localStorage.setItem(MESSAGE_QUEUE_KEY, JSON.stringify(queue.slice(-50)));

    this.notifyListeners(type, data);
  }

  private getMessageQueue(): any[] {
    try {
      const stored = localStorage.getItem(MESSAGE_QUEUE_KEY);
      return stored ? JSON.parse(stored) : [];
    } catch (e) {
      return [];
    }
  }

  private notifyListeners(event: string, data: any): void {
    const listeners = this.messageListeners.get(event);
    if (listeners) {
      listeners.forEach(callback => {
        try {
          callback(data);
        } catch (e) {
          console.error('Error in message listener:', e);
        }
      });
    }
  }

  // Context Sharing
  shareContext(context: any, contextType: string = 'general'): void {
    const contextData = {
      context,
      type: contextType,
      timestamp: Date.now()
    };
    
    localStorage.setItem(`ai_context_${contextType}`, JSON.stringify(contextData));
    this.broadcastMessage('contextShared', contextData);
  }

  getSharedContext(contextType: string = 'general'): any {
    try {
      const stored = localStorage.getItem(`ai_context_${contextType}`);
      return stored ? JSON.parse(stored) : null;
    } catch (e) {
      return null;
    }
  }

  // Live Sync
  startLiveSync(intervalMs: number = 5000): void {
    if (this.syncInterval) {
      clearInterval(this.syncInterval);
    }
    
    this.syncInterval = window.setInterval(() => {
      this.performLiveSync();
    }, intervalMs);
  }

  stopLiveSync(): void {
    if (this.syncInterval) {
      clearInterval(this.syncInterval);
      this.syncInterval = null;
    }
  }

  private performLiveSync(): void {
    const settings = this.getGlobalSettings();
    if (settings.syncAcrossTools) {
      this.syncSettingsToAllTools(settings);
    }
  }

  // Utility Methods
  private getAllToolIds(): string[] {
    const toolIds: string[] = [];
    for (let i = 0; i < localStorage.length; i++) {
      const key = localStorage.key(i);
      if (key?.startsWith(DATA_PREFIX)) {
        toolIds.push(key.replace(DATA_PREFIX, ''));
      }
    }
    return toolIds;
  }

  private generateId(): string {
    return `${Date.now().toString(36)}-${Math.random().toString(36).substr(2, 9)}`;
  }

  openTool(toolId: string, params: Record<string, any> = {}): void {
    const tool = this.getToolById(toolId);
    if (tool?.externalUrl) {
      const url = new URL(tool.externalUrl, window.location.origin);
      Object.entries(params).forEach(([key, value]) => {
        url.searchParams.set(key, String(value));
      });
      window.open(url.toString(), '_blank');
    }
  }

  private getToolById(_toolId: string): any {
    // This will be populated at runtime
    return null;
  }

  // Connection Status
  getConnectionStatus(): {
    hasApiBase: boolean;
    hasModel: boolean;
    hasApiKey: boolean;
    toolsConfigured: number;
    workflowsActive: number;
    lastSync: number | null;
  } {
    const settings = this.getGlobalSettings();
    const workflows = this.getWorkflows();
    
    return {
      hasApiBase: !!settings.apiBase,
      hasModel: !!settings.model,
      hasApiKey: !!settings.apiKey,
      toolsConfigured: this.getAllToolIds().length,
      workflowsActive: workflows.length,
      lastSync: null
    };
  }
}

export const interconnect = InterconnectManager.getInstance();

// React Hook for using interconnection
export function useInterconnect() {
  return interconnect;
}
