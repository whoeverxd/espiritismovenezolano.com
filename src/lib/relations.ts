import { getCollection } from 'astro:content';
import type { TradicionSlug, TipoFuente } from './taxonomy';

export interface UnifiedEntry {
	id: string;
	href: string;
	titulo: string;
	resumen: string;
	seccion:
		| 'Enciclopedia'
		| 'Biblioteca práctica'
		| 'Herbolario'
		| 'Historia'
		| 'Aprendizaje'
		| 'Oraciones'
		| 'Conjuros'
		| 'Relatos y milagros'
		| 'Fundamentos';
	seccionSlug:
		| 'enciclopedia'
		| 'biblioteca'
		| 'herbolario'
		| 'historia'
		| 'aprendizaje'
		| 'oraciones'
		| 'conjuros'
		| 'relatos'
		| 'fundamentos';
	tradicion: TradicionSlug;
	fuenteTipo: TipoFuente;
	fechaPublicacion: Date;
	fechaRevision: Date;
	destacado: boolean;
	badge?: string;
	imagen?: string;
	imagenAlt?: string;
}

export async function getAllEditorialEntries(): Promise<UnifiedEntry[]> {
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
	]);

	const items: UnifiedEntry[] = [
		...entidades.map((e) => ({
			id: e.id,
			href: `/enciclopedia/${e.id}/`,
			titulo: e.data.nombre,
			resumen: e.data.resumen,
			seccion: 'Enciclopedia' as const,
			seccionSlug: 'enciclopedia' as const,
			tradicion: e.data.tradicion,
			fuenteTipo: e.data.fuenteTipo,
			fechaPublicacion: e.data.fechaPublicacion,
			fechaRevision: e.data.fechaRevision,
			destacado: e.data.destacado,
			imagen: e.data.imagen,
			imagenAlt: e.data.imagenAlt,
		})),
		...practicas.map((e) => ({
			id: e.id,
			href: `/biblioteca/${e.id}/`,
			titulo: e.data.titulo,
			resumen: e.data.resumen,
			seccion: 'Biblioteca práctica' as const,
			seccionSlug: 'biblioteca' as const,
			tradicion: e.data.tradicion,
			fuenteTipo: e.data.fuenteTipo,
			fechaPublicacion: e.data.fechaPublicacion,
			fechaRevision: e.data.fechaRevision,
			destacado: e.data.destacado,
		})),
		...herbolario.map((e) => ({
			id: e.id,
			href: `/herbolario/${e.id}/`,
			titulo: e.data.nombreComun,
			resumen: e.data.resumen,
			seccion: 'Herbolario' as const,
			seccionSlug: 'herbolario' as const,
			tradicion: e.data.tradicion,
			fuenteTipo: e.data.fuenteTipo,
			fechaPublicacion: e.data.fechaPublicacion,
			fechaRevision: e.data.fechaRevision,
			destacado: e.data.destacado,
			imagen: e.data.imagen,
			imagenAlt: e.data.imagenAlt,
		})),
		...historia.map((e) => ({
			id: e.id,
			href: `/historia/${e.id}/`,
			titulo: e.data.titulo,
			resumen: e.data.resumen,
			seccion: 'Historia' as const,
			seccionSlug: 'historia' as const,
			tradicion: e.data.tradicion,
			fuenteTipo: e.data.fuenteTipo,
			fechaPublicacion: e.data.fechaPublicacion,
			fechaRevision: e.data.fechaRevision,
			destacado: e.data.destacado,
		})),
		...aprendizaje.map((e) => ({
			id: e.id,
			href: `/aprendizaje/${e.id}/`,
			titulo: e.data.titulo,
			resumen: e.data.resumen,
			seccion: 'Aprendizaje' as const,
			seccionSlug: 'aprendizaje' as const,
			tradicion: e.data.tradicion,
			fuenteTipo: e.data.fuenteTipo,
			fechaPublicacion: e.data.fechaPublicacion,
			fechaRevision: e.data.fechaRevision,
			destacado: e.data.destacado,
			imagen: e.data.imagen,
			imagenAlt: e.data.imagenAlt,
		})),
		...oraciones.map((e) => ({
			id: e.id,
			href: `/oraciones/${e.id}/`,
			titulo: e.data.titulo,
			resumen: e.data.resumen,
			seccion: 'Oraciones' as const,
			seccionSlug: 'oraciones' as const,
			tradicion: e.data.tradicion,
			fuenteTipo: e.data.fuenteTipo,
			fechaPublicacion: e.data.fechaPublicacion,
			fechaRevision: e.data.fechaRevision,
			destacado: e.data.destacado,
			imagen: e.data.imagen,
			imagenAlt: e.data.imagenAlt,
		})),
		...conjuros.map((e) => ({
			id: e.id,
			href: `/conjuros/${e.id}/`,
			titulo: e.data.titulo,
			resumen: e.data.resumen,
			seccion: 'Conjuros' as const,
			seccionSlug: 'conjuros' as const,
			tradicion: e.data.tradicion,
			fuenteTipo: e.data.fuenteTipo,
			fechaPublicacion: e.data.fechaPublicacion,
			fechaRevision: e.data.fechaRevision,
			destacado: e.data.destacado,
		})),
		...relatos.map((e) => ({
			id: e.id,
			href: `/relatos/${e.id}/`,
			titulo: e.data.titulo,
			resumen: e.data.resumen,
			seccion: 'Relatos y milagros' as const,
			seccionSlug: 'relatos' as const,
			tradicion: e.data.tradicion,
			fuenteTipo: e.data.fuenteTipo,
			fechaPublicacion: e.data.fechaPublicacion,
			fechaRevision: e.data.fechaRevision,
			destacado: e.data.destacado,
		})),
		...fundamentos.map((e) => ({
			id: e.id,
			href: `/fundamentos/${e.id}/`,
			titulo: e.data.titulo,
			resumen: e.data.resumen,
			seccion: 'Fundamentos' as const,
			seccionSlug: 'fundamentos' as const,
			tradicion: e.data.tradicion,
			fuenteTipo: e.data.fuenteTipo,
			fechaPublicacion: e.data.fechaPublicacion,
			fechaRevision: e.data.fechaRevision,
			destacado: e.data.destacado,
		})),
	];

	return items.sort((a, b) => b.fechaRevision.getTime() - a.fechaRevision.getTime());
}
