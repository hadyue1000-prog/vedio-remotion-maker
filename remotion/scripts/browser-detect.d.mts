export type DetectedChromeMode = 'headless-shell' | 'chrome-for-testing';

export interface DetectedBrowser {
  browserExecutable: string | null;
  chromeMode: DetectedChromeMode;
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
export function createIsolatedPublicDir(
  remotionRoot: string,
  slug: string,
  options?: IsolatedPublicDirOptions
): IsolatedPublicDirResult;
