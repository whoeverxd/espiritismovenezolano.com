import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { CORTES, CATEGORIAS_CONJURO, CATEGORIAS_ORACION, type CorteSlug } from '../../lib/taxonomy';

export interface SearchIndexItem {
	href: string;
	title: string;
	description: string;
	section: string;
	icon: string;
	image?: string;
	keywords: string;
	draft?: boolean;
}

function toThumb(img?: string): string | undefined {
	if (!img) return undefined;
	if (
		(img.startsWith('/images/entidades/') ||
			img.startsWith('/images/herbolario/') ||
			img.startsWith('/images/aprendizaje/') ||
			img.startsWith('/images/oraciones/')) &&
		img.endsWith('.webp') &&
		!img.endsWith('-768.webp')
	) {
		return img.replace(/\.webp$/, '-768.webp');
	}
	return img;
}

export const GET: APIRoute = async () => {
	const [
		entidades,
		practicas,
		herbolario,
		historia,
		aprendizaje,
		oraciones,
		conjuros,
		relatos,
		fundamentos,
		glosario,
	] = await Promise.all([
		getCollection('entidades'),
		getCollection('practicas'),
		getCollection('herbolario'),
		getCollection('historia'),
		getCollection('aprendizaje'),
		getCollection('oraciones'),
		getCollection('conjuros'),
		getCollection('relatos'),
		getCollection('fundamentos'),
		getCollection('glosario'),
	]);

	const items: SearchIndexItem[] = [
		...(Object.entries(CORTES) as [CorteSlug, (typeof CORTES)[CorteSlug]][]).map(([slug, info]) => ({
			href: `/cortes/${slug}/`,
			title: info.nombre,
			description: info.descripcion,
			section: 'Cortes',
			icon: 'crown',
			keywords: `corte cortes espirituales ${slug.replace(/-/g, ' ')}`,
		})),
		...entidades.map((e) => ({
			href: `/enciclopedia/${e.id}/`,
			title: e.data.nombre,
			description: e.data.resumen,
			section: 'Enciclopedia',
			icon: 'book',
			image: toThumb(e.data.imagen),
			keywords: [
				...e.data.variantesNombre,
				...e.data.etiquetas,
				e.data.corte ? CORTES[e.data.corte].nombre : '',
			]
				.filter(Boolean)
				.join(' '),
			draft: e.data.estadoEditorial === 'en-actualizacion',
		})),
		...oraciones.map((e) => ({
			href: `/oraciones/${e.id}/`,
			title: e.data.titulo,
			description: e.data.resumen,
			section: 'Oraciones',
			icon: 'hands',
			image: toThumb(e.data.imagen),
			keywords: [
				e.data.figuraRelacionada ?? '',
				e.data.coleccionLibro ?? '',
				e.data.contexto,
				CATEGORIAS_ORACION[e.data.categoria],
				...e.data.etiquetas,
			]
				.filter(Boolean)
				.join(' '),
		})),
		...conjuros.map((e) => ({
			href: `/conjuros/${e.id}/`,
			title: e.data.titulo,
			description: e.data.resumen,
			section: 'Conjuros',
			icon: 'flame',
			keywords: [
				e.data.figuraInvocada ?? '',
				CATEGORIAS_CONJURO[e.data.categoria],
				...e.data.elementos,
				...e.data.etiquetas,
			]
				.filter(Boolean)
				.join(' '),
		})),
		...herbolario.map((e) => ({
			href: `/herbolario/${e.id}/`,
			title: e.data.nombreComun,
			description: e.data.resumen,
			section: 'Herbolario',
			icon: 'herb',
			image: toThumb(e.data.imagen),
			keywords: [
				e.data.nombreBotanico ?? '',
				...e.data.nombresRegionales,
				...e.data.etiquetas,
			]
				.filter(Boolean)
				.join(' '),
		})),
		...practicas.map((e) => ({
			href: `/biblioteca/${e.id}/`,
			title: e.data.titulo,
			description: e.data.resumen,
			section: 'Biblioteca práctica',
			icon: 'books',
			keywords: [e.data.categoria, e.data.objetivoAtribuido, ...e.data.etiquetas]
				.filter(Boolean)
				.join(' '),
		})),
		...fundamentos.map((e) => ({
			href: `/fundamentos/${e.id}/`,
			title: e.data.titulo,
			description: e.data.resumen,
			section: 'Fundamentos',
			icon: 'temple',
			keywords: [e.data.ideaClave, ...e.data.etiquetas].filter(Boolean).join(' '),
		})),
		...aprendizaje.map((e) => ({
			href: `/aprendizaje/${e.id}/`,
			title: e.data.titulo,
			description: e.data.resumen,
			section: 'Aprendizaje',
			icon: 'compass',
			image: toThumb(e.data.imagen),
			keywords: [e.data.formato, ...e.data.etiquetas].filter(Boolean).join(' '),
		})),
		...historia.map((e) => ({
			href: `/historia/${e.id}/`,
			title: e.data.titulo,
			description: e.data.resumen,
			section: 'Historia',
			icon: 'scroll',
			keywords: [e.data.tema, e.data.periodo ?? '', ...e.data.etiquetas].filter(Boolean).join(' '),
		})),
		...relatos.map((e) => ({
			href: `/relatos/${e.id}/`,
			title: e.data.titulo,
			description: e.data.resumen,
			section: 'Relatos',
			icon: 'quill',
			keywords: [e.data.entidadInvocada, e.data.lugar, ...e.data.etiquetas]
				.filter(Boolean)
				.join(' '),
		})),
		...glosario.map((e) => ({
			href: `/glosario/#${e.id}`,
			title: e.data.termino,
			description: e.data.definicionCorta,
			section: 'Glosario',
			icon: 'glossary',
			keywords: ['glosario', ...e.data.sinonimos].filter(Boolean).join(' '),
		})),
	];

	return new Response(JSON.stringify(items), {
		headers: {
			'Content-Type': 'application/json; charset=utf-8',
			'Cache-Control': 'public, max-age=3600',
		},
	});
};
