// @ts-check
import fs from 'node:fs';
import path from 'node:path';
import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

const entidadesDir = path.resolve('./src/content/entidades');
const draftEntityPaths = new Set(
	fs.existsSync(entidadesDir)
		? fs
				.readdirSync(entidadesDir)
				.filter((file) => file.endsWith('.md') || file.endsWith('.mdx'))
				.filter((file) => {
					const raw = fs.readFileSync(path.join(entidadesDir, file), 'utf8');
					return /estadoEditorial:\s*["']en-actualizacion["']/.test(raw);
				})
				.map((file) => `/enciclopedia/${file.replace(/\.(md|mdx)$/, '')}/`)
		: []
);

// https://astro.build/config
export default defineConfig({
	site: 'https://espiritismovenezolano.com',
	integrations: [
		mdx(),
		sitemap({
			filter: (page) => {
				if (page.endsWith('/buscar/') || page.endsWith('/404/')) return false;
				const pathname = new URL(page).pathname;
				return !draftEntityPaths.has(pathname);
			},
			lastmod: new Date(),
		}),
	],
	vite: {
		plugins: [tailwindcss()],
	},
});
