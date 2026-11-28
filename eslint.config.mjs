import { FlatCompat } from '@eslint/eslintrc';
import { dirname } from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const compat = new FlatCompat({
	baseDirectory: __dirname,
});

const eslintConfig = [
	{
		ignores: ['.next/**', 'node_modules/**'],
	},
	...compat.extends('next/core-web-vitals', 'next/typescript'),
	{
		// Complexity rules: set to "warn" so they flag problems
		// without blocking your build while you refactor
		rules: {
			complexity: ['warn', 10],
			'max-depth': ['warn', 3],
			'max-params': ['warn', 4],
			'max-lines': [
				'warn',
				{ max: 300, skipBlankLines: true, skipComments: true },
			],
			'max-lines-per-function': [
				'warn',
				{ max: 60, skipBlankLines: true, skipComments: true },
			],
			'no-nested-ternary': 'warn',
			'no-console': ['warn', { allow: ['warn', 'error'] }],
		},
	},
	{
		// React components are mostly JSX, so they get a more generous limit
		files: ['**/*.tsx'],
		rules: {
			'max-lines-per-function': [
				'warn',
				{ max: 150, skipBlankLines: true, skipComments: true },
			],
		},
	},
];

export default eslintConfig;
