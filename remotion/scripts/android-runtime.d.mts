export function isAndroidRuntime(): boolean;
export function getAndroidEngineDir(): string | null;
export function getAndroidPreloadPath(): string | null;
export function getAndroidBrowserCandidates(): string[];
export function bootstrapAndroidRuntime(): boolean;
export function loadStudioPackage(pkgName: string, remotionRoot: string): any;
export function resolveStudioToolScript(toolName: 'remotion' | 'tsc' | 'esbuild', remotionRoot: string): string;
export function getStudioWebpackOverride(): ((config: any) => any) | undefined;
export function getStudioChromiumOptions(): Record<string, unknown>;
export function getDefaultRenderConcurrency(): number;
export function getDefaultExportConcurrency(): number;
export function bundleStudioProject(opts: {
  remotionRoot: string;
  entryPoint: string;
  publicDir?: string;
}): Promise<string>;
export function scanAndroidMediaFile(filePath: string): void;
export function notifyAndroidLocal(opts: {
  title: string;
  message?: string;
  tag?: string;
}): void;
