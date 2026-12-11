import js from '@eslint/js';
import tseslint from 'typescript-eslint';

/**
 * Shared ESLint flat-config base for TypeScript packages.
 * App-specific rules (React hooks, import boundaries, no raw hex colors)
 * extend this preset in each app's eslint.config.js.
 */
export function createBaseConfig(extraConfigs = []) {
  return tseslint.config(
    { ignores: ['dist/**', 'build/**', 'coverage/**', 'node_modules/**'] },
    js.configs.recommended,
    ...tseslint.configs.recommended,
    ...extraConfigs,
  );
}

export default createBaseConfig();
