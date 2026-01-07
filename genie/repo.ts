/**
 * Shared constants for genie configuration files
 * This is the source of truth for dependency versions across repos
 */

export const catalog = {
  effect: '3.19.14',
  '@effect/platform': '0.94.1',
  '@effect/platform-node': '0.104.0',
  '@effect/cli': '0.73.0',
  '@effect/vitest': '0.27.0',
  typescript: '5.9.3',
  vitest: '4.0.16',
  '@types/node': '25.0.3',
} as const

export const catalogRef = 'catalog:' as const

export const baseTsconfigCompilerOptions = {
  target: 'ES2023' as const,
  lib: ['ES2023'],
  module: 'ESNext' as const,
  moduleResolution: 'Bundler' as const,
  allowImportingTsExtensions: true,
  rewriteRelativeImportExtensions: true,
  declaration: true,
  declarationMap: true,
  sourceMap: true,
  strict: true,
  noUncheckedIndexedAccess: true,
  skipLibCheck: true,
  verbatimModuleSyntax: true,
  isolatedModules: true,
} as const
