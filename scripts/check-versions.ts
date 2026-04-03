#!/usr/bin/env bun
/**
 * Check that all workspace packages use catalog: for TypeScript
 * This ensures version consistency across the monorepo
 */

import { readdir, readFile } from 'fs/promises';
import { resolve, join, dirname } from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
const ROOT = resolve(__dirname, '..');
const CATALOG_KEY = 'typescript';

interface PackageJson {
  name?: string;
  workspaces?: string[];
  dependencies?: Record<string, string>;
  devDependencies?: Record<string, string>;
}

interface CheckResult {
  path: string;
  name: string;
  hasCatalog: boolean;
  version?: string;
}

async function getPackageJson(path: string): Promise<PackageJson | null> {
  try {
    const content = await readFile(join(path, 'package.json'), 'utf-8');
    return JSON.parse(content);
  } catch {
    return null;
  }
}

async function findWorkspacePackages(): Promise<string[]> {
  const rootPkg = await getPackageJson(ROOT);
  if (!rootPkg) {
    throw new Error('Could not read root package.json');
  }

  const workspaces: string[] = [];
  const workspaceGlobs = rootPkg.workspaces || [];

  for (const glob of workspaceGlobs) {
    const basePath = glob.replace('/*', '');
    const fullPath = join(ROOT, basePath);
    
    try {
      const entries = await readdir(fullPath, { withFileTypes: true });
      for (const entry of entries) {
        if (entry.isDirectory()) {
          const pkgPath = join(fullPath, entry.name);
          const pkg = await getPackageJson(pkgPath);
          if (pkg) {
            workspaces.push(pkgPath);
          }
        }
      }
    } catch {
      // Directory doesn't exist
    }
  }

  return workspaces;
}

async function checkPackage(pkgPath: string): Promise<CheckResult | null> {
  const pkg = await getPackageJson(pkgPath);
  if (!pkg) return null;

  const allDeps = {
    ...pkg.dependencies,
    ...pkg.devDependencies,
  };

  if (!(CATALOG_KEY in allDeps)) {
    return null; // Package doesn't depend on TypeScript
  }

  const version = allDeps[CATALOG_KEY];
  const hasCatalog = version === 'catalog:' || version.startsWith('catalog:');

  return {
    path: pkgPath.replace(ROOT, '.'),
    name: pkg.name || 'unknown',
    hasCatalog,
    version,
  };
}

async function main() {
  console.log('🔍 Checking TypeScript version synchronization...\n');

  const workspaces = await findWorkspacePackages();
  const results: CheckResult[] = [];

  for (const pkgPath of workspaces) {
    const result = await checkPackage(pkgPath);
    if (result) {
      results.push(result);
    }
  }

  let hasErrors = false;

  for (const result of results) {
    if (result.hasCatalog) {
      console.log(`✅ ${result.name.padEnd(30)} ${result.path}`);
    } else {
      console.log(`❌ ${result.name.padEnd(30)} ${result.path} (version: ${result.version})`);
      hasErrors = true;
    }
  }

  console.log();

  if (hasErrors) {
    console.error('❌ Some packages are not using catalog: for TypeScript');
    console.error('   Run: bun add -d typescript@catalog:');
    console.error('   Or:  bun install typescript@catalog:');
    process.exit(1);
  } else {
    console.log(`✅ All ${results.length} package(s) are using catalog: for TypeScript`);
    console.log(`   Version defined in root: catalog.${CATALOG_KEY}`);
    process.exit(0);
  }
}

main().catch((error) => {
  console.error('Error:', error);
  process.exit(1);
});
