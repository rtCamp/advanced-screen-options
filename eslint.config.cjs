const wpPlugin = require('@wordpress/eslint-plugin');

module.exports = [
	{
		ignores: [
			'**/*.min.js',
			'**/node_modules/**',
			'**/vendor/**',
			'**/build/**',
		],
	},
	...wpPlugin.configs.recommended,
	{
		languageOptions: {
			globals: {
				_: 'readonly',
				ScreenOptionsSettings: 'readonly',
			},
		},
		rules: {
			'@wordpress/no-unsafe-wp-apis': 'warn',
			'jsdoc/check-indentation': 'error',
			'no-shadow': 'warn',
			/* WordPress surfaces snake_case keys and globals; allow them */
			camelcase: 'off',
		},
	},
];
