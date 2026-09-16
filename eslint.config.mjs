import js from "@eslint/js";
import json from "@eslint/json";
import markdown from "@eslint/markdown";
import prettier from "eslint-config-prettier/flat";
import yml from "eslint-plugin-yml";
import { defineConfig } from "eslint/config";
import ts, { parser as tsParser } from "typescript-eslint";

export default defineConfig([
	{
		extends: ["js/recommended", "ts/strictTypeChecked", "ts/stylisticTypeChecked"],
		files: ["**/*.{js,mjs,ts}"],
		languageOptions: {
			ecmaVersion: 2022,
			parser: tsParser,
			parserOptions: {
				projectService: true,
				tsconfigRootDir: import.meta.dirname,
			},
			sourceType: "module",
		},
		plugins: { js, ts },
		rules: {
			"@typescript-eslint/explicit-function-return-type": "off",
			complexity: ["error", 10],
			eqeqeq: "error",
			"no-console": "error",
			"no-lonely-if": "error",
			"no-var": "error",
			"no-warning-comments": "warn",
			yoda: "error",
		},
	},
	{
		files: ["**/*.ts"],
		rules: {
			"@typescript-eslint/explicit-function-return-type": "error",
		},
	},
	{
		extends: ["json/recommended"],
		files: ["**/*.json"],
		language: "json/json",
		plugins: { json },
	},
	{
		extends: ["json/recommended"],
		files: ["**/*.jsonc", ".vscode/**/*.json", "config/{vscode,wt}/**/*.json"],
		language: "json/jsonc",
		plugins: { json },
	},
	{
		extends: ["yml/standard", "yml/prettier"],
		files: ["**/*.{yaml,yml}"],
		ignores: ["pnpm-lock.yaml"],
		language: "yml/yaml",
		plugins: { yml },
	},
	{
		extends: ["markdown/recommended"],
		files: ["**/*.md"],
		language: "markdown/gfm",
		plugins: { markdown },
		rules: {
			"markdown/no-duplicate-headings": "error",
			"markdown/no-html": "error",
		},
	},
	prettier,
]);
