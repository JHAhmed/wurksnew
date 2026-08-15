/** @type {import("prettier").Config} */
const config = {
	useTabs: true,
	singleQuote: true,
	bracketSameLine: true,
	trailingComma: 'none',
	printWidth: 100,
	plugins: ['prettier-plugin-svelte', 'prettier-plugin-tailwindcss'],
	overrides: [{ files: '*.svelte', options: { parser: 'svelte' } }],
	// Points at the app's Tailwind entry so class sorting knows the theme tokens.
	tailwindStylesheet: './src/app.css'
};

export default config;
