import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const tradicionEnum = z.enum([
	'marialioncera',
	'kardeciana',
	'yoruba',
	'afrocaribena',
	'devocion-popular',
	'mitologia',
	'transversal',
]);

const fuenteTipoEnum = z.enum([
	'investigacion-academica',
	'libro',
	'archivo',
	'testimonio',
	'tradicion-oral',
	'colaborador',
]);

const nivelEnum = z.enum(['introductorio', 'intermedio', 'avanzado']);

const estadoEditorialEnum = z.enum(['revisado', 'borrador-revision', 'en-actualizacion']);

const fuenteItemSchema = z.object({
	titulo: z.string(),
	tipo: fuenteTipoEnum,
	autor: z.string().optional(),
	anio: z.string().optional(),
	url: z.url().optional(),
	notas: z.string().optional(),
});

const baseEditorialFields = {
	resumen: z.string().min(20).max(300),
	tradicion: tradicionEnum,
	region: z.string().default('Venezuela'),
	fuenteTipo: fuenteTipoEnum,
	fuentes: z.array(fuenteItemSchema).min(1, 'Cada ficha debe declarar al menos una fuente o procedencia'),
	autor: z.string().default('Equipo Editorial EspiritismoVenezolano.com'),
	revisor: z.string().optional(),
	estadoEditorial: estadoEditorialEnum.default('borrador-revision'),
	fechaPublicacion: z.coerce.date(),
	fechaRevision: z.coerce.date(),
	destacado: z.boolean().default(false),
	etiquetas: z.array(z.string()).default([]),
};

const entidades = defineCollection({
	loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/entidades' }),
	schema: z.object({
		nombre: z.string(),
		variantesNombre: z.array(z.string()).default([]),
		tipoFigura: z.enum([
			'personaje-historico',
			'entidad-tradicion-oral',
			'figura-religiosa',
			'deidad',
			'ser-mitologico',
		]),
		corte: z
			.enum([
				'tres-potencias',
				'corte-celestial',
				'corte-africana',
				'corte-chamarrera',
				'corte-medica',
				'corte-vikinga',
				'corte-india',
				'corte-cale',
				'corte-libertadora',
			])
			.optional(),
		nivel: nivelEnum.default('introductorio'),
		imagen: z.string().optional(),
		imagenAlt: z.string().optional(),
		atributosSimbolos: z.array(z.string()).default([]),
		entidadesRelacionadas: z.array(z.string()).default([]),
		practicasRelacionadas: z.array(z.string()).default([]),
		glosarioRelacionado: z.array(z.string()).default([]),
		...baseEditorialFields,
	}),
});

const practicas = defineCollection({
	loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/practicas' }),
	schema: z.object({
		titulo: z.string(),
		categoria: z.enum([
			'ritual',
			'conjuro',
			'tabaco',
			'bano',
			'despojo',
			'velacion',
			'altar',
			'preparacion',
		]),
		objetivoAtribuido: z.string(),
		nivel: nivelEnum.default('introductorio'),
		materiales: z.array(z.string()).default([]),
		notaVariantes: z.string(),
		precauciones: z.array(z.string()).min(1, 'Incluir al menos una precaución o nota de contexto'),
		entidadesRelacionadas: z.array(z.string()).default([]),
		plantasRelacionadas: z.array(z.string()).default([]),
		...baseEditorialFields,
	}),
});

const herbolario = defineCollection({
	loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/herbolario' }),
	schema: z.object({
		nombreComun: z.string(),
		nombresRegionales: z.array(z.string()).default([]),
		nombreBotanico: z.string().optional(),
		botanicaVerificada: z.boolean().default(false),
		tipoElemento: z.enum(['planta', 'elemento-ritual']).default('planta'),
		imagen: z.string().optional(),
		imagenAlt: z.string().optional(),
		usosTradicionalesResumen: z.string(),
		advertenciasSeguridad: z
			.array(z.string())
			.min(1, 'Toda ficha del herbolario debe incluir advertencias de seguridad'),
		practicasRelacionadas: z.array(z.string()).default([]),
		...baseEditorialFields,
	}),
});

const historia = defineCollection({
	loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/historia' }),
	schema: z.object({
		titulo: z.string(),
		tema: z.enum([
			'historia',
			'lugar',
			'celebracion',
			'personaje',
			'sincretismo',
			'estudio-cultural',
		]),
		periodo: z.string().optional(),
		entidadesRelacionadas: z.array(z.string()).default([]),
		...baseEditorialFields,
	}),
});

const aprendizaje = defineCollection({
	loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/aprendizaje' }),
	schema: z.object({
		titulo: z.string(),
		formato: z.enum(['guia', 'comparativa', 'faq', 'concepto']),
		nivel: nivelEnum.default('introductorio'),
		tiempoLectura: z.string().optional(),
		imagen: z.string().optional(),
		imagenAlt: z.string().optional(),
		...baseEditorialFields,
	}),
});

const oraciones = defineCollection({
	loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/oraciones' }),
	schema: z.object({
		titulo: z.string(),
		categoria: z
			.enum([
				'tradicion-venezolana',
				'proteccion-resguardo',
				'santos-arcangeles',
				'cruz-y-devocion',
				'hogar-y-bendiciones',
				'salud-y-alivio',
			])
			.default('tradicion-venezolana'),
		coleccionLibro: z.string().optional(),
		figuraRelacionada: z.string().optional(),
		contexto: z.string(),
		procedencia: z.string(),
		imagen: z.string().optional(),
		imagenAlt: z.string().optional(),
		notaMedica: z.boolean().default(false),
		...baseEditorialFields,
	}),
});

const conjuros = defineCollection({
	loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/conjuros' }),
	schema: z.object({
		titulo: z.string(),
		categoria: z.enum([
			'limpieza',
			'descruce-destrancamiento',
			'canalizacion-materia',
			'peticiones',
			'sanacion',
		]),
		figuraInvocada: z.string().optional(),
		elementos: z.array(z.string()).default([]),
		nivel: nivelEnum.default('introductorio'),
		contexto: z.string(),
		precauciones: z.array(z.string()).min(1, 'Incluir al menos una precaución práctica'),
		...baseEditorialFields,
	}),
});

const relatos = defineCollection({
	loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/relatos' }),
	schema: z.object({
		titulo: z.string(),
		citaDestacada: z.string().optional(),
		categoria: z.enum([
			'milagro',
			'testimonio',
			'promesa-cumplida',
			'sueno-senal',
			'portal-sorte',
		]),
		entidadInvocada: z.string(),
		narrador: z.string(),
		lugar: z.string(),
		epoca: z.string().optional(),
		...baseEditorialFields,
	}),
});

const fundamentos = defineCollection({
	loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/fundamentos' }),
	schema: z.object({
		orden: z.number().int().min(1),
		titulo: z.string(),
		bloque: z.enum(['contexto-y-planos', 'conciencia-y-canal', 'entidades-y-discernimiento']),
		ideaClave: z.string(),
		tiempoLectura: z.string().default('5 min'),
		...baseEditorialFields,
	}),
});

const glosario = defineCollection({
	loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/glosario' }),
	schema: z.object({
		termino: z.string(),
		definicionCorta: z.string(),
		tradicion: tradicionEnum,
		sinonimos: z.array(z.string()).default([]),
		relacionados: z.array(z.string()).default([]),
		fuenteTipo: fuenteTipoEnum.default('tradicion-oral'),
		fechaRevision: z.coerce.date(),
	}),
});

export const collections = {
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
};
