export type DetectedChromeMode = 'headless-shell' | 'chrome-for-testing';

export interface DetectedBrowser {
  browserExecutable: string | null;
  chromeMode: DetectedChromeMode;
  isAndroid: boolean;
}

export interface IsolatedPublicDirOptions {
  inputSlug?: string;
  silent?: boolean;
}

export interface IsolatedPublicDirResult {
  publicDir: string;
  resolvedSlug: string | null;
  isolated: boolean;
  cleanup: () => void;
}

export function getBrowserCandidates(): string[];
export function detectBrowser(): DetectedBrowser;
export function resolveInputSlug(
  remotionRoot: string,
  slug: string,
  explicitInputSlug?: string
): string | null;
export interface SingleProjectEntryResult {
  entryPoint: string;
  scoped: boolean;
  projectFolder?: string;
  cleanup: () => void;
}

export function createIsolatedPublicDir(
  remotionRoot: string,
  slug: string,
  options?: IsolatedPublicDirOptions
): IsolatedPublicDirResult;
export function createSingleProjectEntry(
  remotionRoot: string,
  slug: string
): SingleProjectEntryResult;
export function cleanupTempPath(targetPath: string, mustBeInsideTmp?: boolean): void;
