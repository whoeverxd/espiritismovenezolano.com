export type AdSlotPlacement =
	| 'leaderboard'
	| 'in-article'
	| 'end-article'
	| 'sidebar-sticky'
	| 'in-feed';

export type AdsMode = 'live' | 'preview' | 'off';

/**
 * ID público del editor de Google AdSense (visible en <head> y public/ads.txt).
 * Puede sobrescribirse mediante PUBLIC_ADSENSE_CLIENT en variables de entorno.
 */
export const ADSENSE_CLIENT = (
	import.meta.env.PUBLIC_ADSENSE_CLIENT ?? 'ca-pub-1564620315765437'
).trim();

const rawMode = (import.meta.env.PUBLIC_ADS_MODE ?? '').trim().toLowerCase();

/**
 * Modo de espacios publicitarios:
 * - 'live': inyecta script oficial de Google AdSense, meta de verificación y bloques <ins> con ID configurado.
 * - 'preview': muestra contenedores visuales con dimensiones IAB/AdSense para maquetación local.
 * - 'off': desactiva script y bloques publicitarios.
 */
export const ADS_MODE: AdsMode =
	rawMode === 'live' || rawMode === 'preview' || rawMode === 'off'
		? rawMode
		: ADSENSE_CLIENT
			? 'live'
			: 'preview';

/**
 * IDs numéricos (10 dígitos) de cada bloque creado en Google AdSense > Anuncios > Por bloque de anuncios.
 * Mientras estén vacíos en modo 'live', Google verifica el sitio y puede mostrar Anuncios automáticos
 * sin exhibir cajas vacías que perjudiquen la aprobación.
 */
export const AD_SLOT_IDS: Record<AdSlotPlacement, string> = {
	leaderboard: (import.meta.env.PUBLIC_AD_SLOT_LEADERBOARD ?? '').trim(),
	'in-article': (import.meta.env.PUBLIC_AD_SLOT_IN_ARTICLE ?? '').trim(),
	'end-article': (import.meta.env.PUBLIC_AD_SLOT_END_ARTICLE ?? '').trim(),
	'sidebar-sticky': (import.meta.env.PUBLIC_AD_SLOT_SIDEBAR ?? '').trim(),
	'in-feed': (import.meta.env.PUBLIC_AD_SLOT_IN_FEED ?? '').trim(),
};

export interface AdSlotSpec {
	dimensionsLabel: string;
	adFormat: 'auto' | 'fluid' | 'autorelaxed' | 'vertical' | 'horizontal';
	adLayout?: string;
	minHeightClass: string;
	maxWidthClass: string;
}

export const AD_SLOT_SPECS: Record<AdSlotPlacement, AdSlotSpec> = {
	leaderboard: {
		dimensionsLabel: 'Banner horizontal · 970×90 / 728×90 (móvil 320×100)',
		adFormat: 'horizontal',
		minHeightClass: 'min-h-[100px]',
		maxWidthClass: 'max-w-[970px]',
	},
	'in-article': {
		dimensionsLabel: 'Anuncio In-Article adaptable · 336×280 / fluido',
		adFormat: 'fluid',
		adLayout: 'in-article',
		minHeightClass: 'min-h-[250px]',
		maxWidthClass: 'max-w-full',
	},
	'end-article': {
		dimensionsLabel: 'Cierre de artículo / Multiplex · 728×250 o adaptable',
		adFormat: 'autorelaxed',
		minHeightClass: 'min-h-[250px]',
		maxWidthClass: 'max-w-full',
	},
	'sidebar-sticky': {
		dimensionsLabel: 'Lateral fijo (Sticky) · 300×600 / 300×250',
		adFormat: 'vertical',
		minHeightClass: 'min-h-[600px]',
		maxWidthClass: 'max-w-[300px]',
	},
	'in-feed': {
		dimensionsLabel: 'Banner entre secciones · adaptable',
		adFormat: 'auto',
		minHeightClass: 'min-h-[120px]',
		maxWidthClass: 'max-w-full',
	},
};
