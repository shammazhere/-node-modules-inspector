import type { PackageJson } from 'pkg-types'
import { describe, expect, it } from 'vitest'
import { analyzePackageModuleType } from './analyze-esm'

describe('proofshift issue 209', () => {
  it('should not crash when main is false', () => {
    const pkgJson = { 
      name: 'math-intrinsics', 
      main: false, 
      exports: { './abs': './abs.js' } 
    }
    
    // This should not throw
    const result = analyzePackageModuleType(pkgJson as unknown as PackageJson)
    
    // Assert something reasonable to ensure it returns a valid type if it doesn't crash
    // Based on the code, if exports exists but no clear conditions, it falls through to legacy detection.
    // If no main and no clear exports, it might return 'cjs'.
    // The actual return value is less important than not crashing.
    expect(result).toBeDefined()
  })
})
