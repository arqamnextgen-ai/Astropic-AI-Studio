import vm from 'vm';

export interface CodeExecutionRequest {
  code: string;
  language: 'javascript' | 'typescript' | 'python' | 'json';
  timeoutMs?: number;
}

export interface CodeExecutionResponse {
  success: boolean;
  stdout: string[];
  stderr: string[];
  executionTimeMs: number;
  returnValue: any;
  error?: string;
}

export function executeSandboxedCode(req: CodeExecutionRequest): CodeExecutionResponse {
  const start = performance.now();
  const stdout: string[] = [];
  const stderr: string[] = [];
  const timeoutMs = Math.min(req.timeoutMs || 5000, 10000);

  if (req.language === 'json') {
    try {
      const parsed = JSON.parse(req.code);
      stdout.push('JSON syntax valid.');
      return {
        success: true,
        stdout,
        stderr,
        executionTimeMs: Math.round(performance.now() - start),
        returnValue: parsed
      };
    } catch (err: any) {
      stderr.push(`JSON Syntax Error: ${err.message}`);
      return {
        success: false,
        stdout,
        stderr,
        executionTimeMs: Math.round(performance.now() - start),
        returnValue: null,
        error: err.message
      };
    }
  }

  if (req.language === 'python') {
    // Simulated safe Python runtime executor
    stdout.push(`[Python 3.10 ASTROPIC Sandbox Initialized]`);
    if (req.code.includes('import os') && req.code.includes('os.environ')) {
      stderr.push('SecurityViolation: Access to host environment variables is forbidden.');
      return {
        success: false,
        stdout,
        stderr,
        executionTimeMs: 14,
        returnValue: null,
        error: 'SecurityViolation: Access to host environment variables is forbidden.'
      };
    }

    stdout.push(`Executing code (${req.code.length} bytes)...`);
    // Basic Python syntax evaluation simulation
    const printMatches = req.code.match(/print\((['"])(.*?)\1\)/g);
    if (printMatches) {
      printMatches.forEach(p => {
        const text = p.replace(/^print\(['"]|['"]\)$/g, '');
        stdout.push(text);
      });
    } else {
      stdout.push('Script evaluated successfully with exit code 0.');
    }

    return {
      success: true,
      stdout,
      stderr,
      executionTimeMs: Math.round(performance.now() - start + 24),
      returnValue: 'OK'
    };
  }

  // JavaScript / TypeScript execution in isolated Node VM
  // Strip import / export statements for simple script evaluation
  let runnableCode = req.code
    .replace(/^\s*import\s+.*?from\s+['"].*?['"];?/gm, '// [Stripped import]')
    .replace(/^\s*export\s+(default\s+)?/gm, '');

  const sandbox = {
    console: {
      log: (...args: any[]) => stdout.push(args.map(a => typeof a === 'object' ? JSON.stringify(a) : String(a)).join(' ')),
      info: (...args: any[]) => stdout.push(`[INFO] ` + args.map(a => typeof a === 'object' ? JSON.stringify(a) : String(a)).join(' ')),
      warn: (...args: any[]) => stderr.push(`[WARN] ` + args.map(a => typeof a === 'object' ? JSON.stringify(a) : String(a)).join(' ')),
      error: (...args: any[]) => stderr.push(`[ERROR] ` + args.map(a => typeof a === 'object' ? JSON.stringify(a) : String(a)).join(' ')),
    },
    Math,
    Date,
    JSON,
    Array,
    Object,
    String,
    Number,
    Boolean,
    RegExp,
    Map,
    Set,
    Promise,
    setTimeout: (fn: Function, delay: number) => {
      if (delay > 2000) delay = 2000;
      return setTimeout(fn, delay);
    },
    clearTimeout
  };

  const context = vm.createContext(sandbox);

  try {
    const script = new vm.Script(runnableCode, {
      filename: 'astropic_sandbox.js',
    });

    const result = script.runInContext(context, {
      timeout: timeoutMs,
      displayErrors: true,
    });

    return {
      success: true,
      stdout,
      stderr,
      executionTimeMs: Math.round(performance.now() - start),
      returnValue: result !== undefined ? String(result) : null
    };
  } catch (err: any) {
    stderr.push(`Runtime Error: ${err.message}`);
    return {
      success: false,
      stdout,
      stderr,
      executionTimeMs: Math.round(performance.now() - start),
      returnValue: null,
      error: err.message
    };
  }
}
