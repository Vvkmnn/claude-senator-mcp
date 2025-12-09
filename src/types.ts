export interface ClaudeMessage {
  parentUuid: string | null;
  isSidechain: boolean;
  userType: string;
  cwd: string;
  sessionId: string;
  version: string;
  type: 'user' | 'assistant' | 'tool_use' | 'tool_result';
  message?: {
    role: string;
    content: string | any[];
    id?: string;
    model?: string;
    usage?: {
      input_tokens: number;
      output_tokens: number;
      cache_creation_input_tokens?: number;
      cache_read_input_tokens?: number;
    };
  };
  uuid: string;
  timestamp: string;
  requestId?: string;
}

export interface CompactMessage {
  uuid: string;
  timestamp: string;
  type: 'user' | 'assistant' | 'tool_use' | 'tool_result';
  content: string;
  sessionId: string;
  projectPath?: string;
  relevanceScore?: number;
  context?: {
    filesReferenced?: string[];
    toolsUsed?: string[];
    errorPatterns?: string[];
  };
}

export interface SearchResult {
  messages: CompactMessage[];
  totalResults: number;
  searchQuery: string;
  executionTime: number;
}

export interface FileContext {
  filePath: string;
  lastModified: string;
  relatedMessages: CompactMessage[];
  operationType: 'read' | 'write' | 'edit' | 'delete';
}

export interface ErrorSolution {
  errorPattern: string;
  solution: CompactMessage[];
  context: string;
  frequency: number;
}

export interface ToolPattern {
  toolName: string;
  successfulUsages: CompactMessage[];
  commonPatterns: string[];
  bestPractices: string[];
}

export interface ConversationSession {
  sessionId: string;
  projectPath: string;
  startTime: string;
  endTime: string;
  messageCount: number;
  summary?: string;
}

// New types for inter-Claude communication
export interface ClaudeInstance {
  pid: number;
  cwd: string;
  socketPath: string;
  startTime: number;
  lastSeen: number;
  status: string;
  projectPath?: string;
  currentTask?: string;
}

export interface InterClaudeMessage {
  id: string;
  from: number; // sender PID
  to?: number | 'all';  // target PID (undefined for broadcast, 'all' for broadcast)
  type: 'message' | 'command' | 'handoff' | 'status' | 'ping' | 'shared_status' | 'broadcast' | 'direct' | 'query' | 'ultra_dense_message';
  content: string;
  options?: {
    choices?: string[];
    context?: any;
    urgent?: boolean;
    expectResponse?: boolean;
    claudeContext?: any; // Ultra-dense Claude context data
    senderProject?: string; // Human-readable project name
    senderWorkingDir?: string; // Full working directory path
  };
  timestamp: number;
  read?: boolean;
  _filePath?: string; // Internal: path to message file for cleanup
}

export interface CommandInjection {
  targetPid: number;
  command: string;
  method: 'socket' | 'terminal' | 'clipboard';
  platform: string;
  success?: boolean;
}

export interface SharedMemoryState {
  conversations: CompactMessage[];
  instances: ClaudeInstance[];
  lastUpdate: number;
  version: number;
}

export interface WorktreeInfo {
  path: string;
  branch: string;
  claudePid?: number;
  status: 'active' | 'idle' | 'conflicted';
  lastActivity: number;
}
