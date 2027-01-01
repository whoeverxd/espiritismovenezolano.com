export const TRADICIONES = {
	marialioncera: {
		label: 'Tradición Marialioncera',
		short: 'Marialioncera',
		description:
			'Culto a María Lionza, las Tres Potencias, las cortes espirituales, la Montaña de Sorte y la religiosidad popular venezolana.',
	},
	kardeciana: {
		label: 'Espiritismo Kardeciano',
		short: 'Kardeciana',
		description:
			'Doctrina codificada por Allan Kardec en el siglo XIX y su recepción histórica en Venezuela y América Latina.',
	},
	yoruba: {
		label: 'Tradición Yoruba / Regla de Osha',
		short: 'Yoruba',
		description:
			'Corrientes afrocubanas y yorubas con presencia e intercambio cultural en la religiosidad venezolana contemporánea.',
	},
	afrocaribena: {
		label: 'Tradiciones Afrocaribeñas',
		short: 'Afrocaribeña',
		description:
			'Prácticas y memorias espirituales afrodescendientes presentes en el Caribe y la costa venezolana.',
	},
	'devocion-popular': {
		label: 'Devoción Popular',
		short: 'Devoción popular',
		description:
			'Ánimas, santos populares, personajes históricos venerados y expresiones de fe local en Venezuela.',
	},
	mitologia: {
		label: 'Mitología y Oralidad',
		short: 'Mitología',
		description:
			'Relatos fundacionales, seres míticos, leyendas indígenas y memoria oral del territorio venezolano.',
	},
	transversal: {
		label: 'Enfoque Comparado / Transversal',
		short: 'Transversal',
		description:
			'Contenidos que abarcan varias corrientes, comparativas históricas o glosarios generales.',
	},
} as const;

export type TradicionSlug = keyof typeof TRADICIONES;

export const TIPOS_FIGURA = {
	'personaje-historico': 'Personaje histórico',
	'entidad-tradicion-oral': 'Entidad de tradición oral',
	'figura-religiosa': 'Figura religiosa / devocional',
	deidad: 'Deidad',
	'ser-mitologico': 'Ser mitológico',
} as const;

export type TipoFigura = keyof typeof TIPOS_FIGURA;

export const CATEGORIAS_PRACTICA = {
	ritual: 'Ritual',
	conjuro: 'Conjuro',
	tabaco: 'Tabaco',
	bano: 'Baño espiritual',
	despojo: 'Despojo',
	velacion: 'Velación',
	altar: 'Altar',
	preparacion: 'Preparación tradicional',
} as const;

export type CategoriaPractica = keyof typeof CATEGORIAS_PRACTICA;

export const TIPOS_FUENTE = {
	'investigacion-academica': 'Investigación académica',
	libro: 'Libro / Bibliografía',
	archivo: 'Archivo histórico',
	testimonio: 'Testimonio documentado',
	'tradicion-oral': 'Tradición oral',
	colaborador: 'Aporte editorial revisado',
} as const;

export type TipoFuente = keyof typeof TIPOS_FUENTE;

export const NIVELES = {
	introductorio: 'Introductorio',
	intermedio: 'Intermedio',
	avanzado: 'Avanzado',
} as const;

export type Nivel = keyof typeof NIVELES;

export const TEMAS_HISTORIA = {
	historia: 'Historia del culto',
	lugar: 'Lugar sagrado y geografía',
	celebracion: 'Celebración y fecha',
	personaje: 'Personaje histórico',
	sincretismo: 'Sincretismo cultural',
	'estudio-cultural': 'Estudio cultural',
} as const;

export type TemaHistoria = keyof typeof TEMAS_HISTORIA;

export const FORMATOS_APRENDIZAJE = {
	guia: 'Guía introductoria',
	comparativa: 'Comparativa',
	faq: 'Preguntas frecuentes',
	concepto: 'Concepto clave',
} as const;

export type FormatoAprendizaje = keyof typeof FORMATOS_APRENDIZAJE;

export const CORTES = {
	'tres-potencias': {
		nombre: 'Las Tres Potencias',
		descripcion:
			'Núcleo simbólico rector del espiritismo venezolano que preside las 8 cortes: la Reina María Lionza, el Cacique Guaicaipuro y el Negro Felipe.',
	},
	'corte-celestial': {
		nombre: 'Corte Celestial',
		descripcion:
			'Devociones cristianas, arcángeles, santos y advocaciones que representan el plano de mayor elevación, oración y amparo en el altar venezolano.',
	},
	'corte-africana': {
		nombre: 'Corte Africana',
		descripcion:
			'Memoria ancestral africana y afrodescendiente ligada a la fortaleza, la resistencia espiritual, el resguardo y las raíces afrovenezolanas.',
	},
	'corte-chamarrera': {
		nombre: 'Corte Chamarrera',
		descripcion:
			'Curanderos, llaneros, yerbateros y sabios populares de la Venezuela rural, reconocidos por su trato sencillo y el conocimiento de las plantas.',
	},
	'corte-medica': {
		nombre: 'Corte Médica',
		descripcion:
			'Médicos históricos y figuras vinculadas en la devoción popular al consuelo en momentos de enfermedad y la claridad para quienes cuidan la salud.',
	},
	'corte-vikinga': {
		nombre: 'Corte Vikinga',
		descripcion:
			'Corte trabajada en portales venezolanos, asociada a la fuerza decidida, la templanza y el carácter firme frente a pruebas difíciles.',
	},
	'corte-india': {
		nombre: 'Corte Indígena (Corte India)',
		descripcion:
			'Caciques, guerreros y cacicas de la memoria originaria venezolana, vinculados a la defensa de la tierra, la naturaleza y la apertura de caminos.',
	},
	'corte-cale': {
		nombre: 'Corte Calé',
		descripcion:
			'Personajes urbanos del siglo XX en Venezuela, recordados en la práctica seria por su franqueza directa y sus consejos preventivos para los jóvenes.',
	},
	'corte-libertadora': {
		nombre: 'Corte Libertadora',
		descripcion:
			'Próceres y figuras históricas de la independencia venezolana asociados a la justicia, la rectitud moral y la resolución de causas difíciles.',
	},
} as const;

export const OCHO_CORTES_SLUGS = [
	'corte-celestial',
	'corte-africana',
	'corte-chamarrera',
	'corte-medica',
	'corte-vikinga',
	'corte-india',
	'corte-cale',
	'corte-libertadora',
] as const;

export type CorteSlug = keyof typeof CORTES;

export const ESTADOS_EDITORIALES = {
	revisado: {
		label: 'Revisado editorialmente',
		tone: 'forest',
	},
	'borrador-revision': {
		label: 'Ficha base · En revisión editorial',
		tone: 'warning',
	},
	'en-actualizacion': {
		label: 'En actualización de fuentes',
		tone: 'muted',
	},
} as const;

export type EstadoEditorial = keyof typeof ESTADOS_EDITORIALES;

export const CATEGORIAS_CONJURO = {
	limpieza: 'Limpieza y despojo',
	'descruce-destrancamiento': 'Descruce y destrancamiento',
	'canalizacion-materia': 'Canalización, materia y banco',
	peticiones: 'Peticiones con el tabaco',
	sanacion: 'Sanación y alivio espiritual',
} as const;

export type CategoriaConjuro = keyof typeof CATEGORIAS_CONJURO;

export const CATEGORIAS_ORACION = {
	'tradicion-venezolana': 'Tradición venezolana',
	'proteccion-resguardo': 'Protección y resguardo',
	'santos-arcangeles': 'Santos y arcángeles',
	'cruz-y-devocion': 'Cruz, Cristo y Virgen',
	'hogar-y-bendiciones': 'Hogar, camino y difuntos',
	'salud-y-alivio': 'Oraciones curativas',
} as const;

export type CategoriaOracion = keyof typeof CATEGORIAS_ORACION;

export const BLOQUES_FUNDAMENTOS = {
	'contexto-y-planos': {
		titulo: 'Historia, planos y vías de contacto',
		descripcion:
			'Recorrido por los antecedentes históricos de la mediumnidad, la noción de planos de conciencia, el plano astral y las distintas formas de conexión espiritual.',
	},
	'conciencia-y-canal': {
		titulo: 'Canalización, ruido interno y conciencia',
		descripcion:
			'Qué implica abrir un canal consciente, cómo limpiar el ruido mental y emocional, y la relación entre registros akáshicos, sombra, yo supraconsciente y maestro interior.',
	},
	'entidades-y-discernimiento': {
		titulo: 'Entidades, preparación y discernimiento',
		descripcion:
			'Clasificación de entidades espirituales, preparación previa del espacio y la mente, criterios para verificar un mensaje y práctica serena de relajación y meditación.',
	},
} as const;

export type BloqueFundamento = keyof typeof BLOQUES_FUNDAMENTOS;

export const CATEGORIAS_RELATO = {
	milagro: 'Milagro atribuido',
	testimonio: 'Testimonio familiar',
	'promesa-cumplida': 'Promesa cumplida',
	'sueno-senal': 'Sueño o señal',
	'portal-sorte': 'Crónica de Sorte',
} as const;

export type CategoriaRelato = keyof typeof CATEGORIAS_RELATO;

export const SECCIONES_PORTAL = [
	{
		slug: 'enciclopedia',
		href: '/enciclopedia',
		title: 'Enciclopedia espiritual',
		short: 'Enciclopedia',
		description:
			'Fichas estructuradas de entidades, cortes, figuras históricas, devociones y seres mitológicos.',
	},
	{
		slug: 'biblioteca',
		href: '/biblioteca',
		title: 'Biblioteca práctica',
		short: 'Biblioteca',
		description:
			'Tabacos, altares, velaciones, baños, despojos y rituales documentados con contexto, variantes y precauciones.',
	},
	{
		slug: 'herbolario',
		href: '/herbolario',
		title: 'Herbolario y elementos',
		short: 'Herbolario',
		description:
			'Plantas, nombres regionales, usos tradicionales atribuidos, elementos rituales y advertencias de seguridad.',
	},
	{
		slug: 'historia',
		href: '/historia',
		title: 'Historia y tradiciones',
		short: 'Historia',
		description:
			'Historia del culto, Montaña de Sorte, oralidad, sincretismo, celebraciones y estudios culturales.',
	},
	{
		slug: 'aprendizaje',
		href: '/aprendizaje',
		title: 'Aprendizaje y glosario',
		short: 'Aprendizaje',
		description:
			'Guías ordenadas para principiantes, comparativas entre corrientes, preguntas frecuentes y glosario.',
	},
	{
		slug: 'oraciones',
		href: '/oraciones',
		title: 'Biblioteca de oraciones',
		short: 'Oraciones',
		description:
			'Oraciones y plegarias clasificadas por tradición, figura o contexto, con su procedencia documentada.',
	},
	{
		slug: 'conjuros',
		href: '/conjuros',
		title: 'Biblioteca de conjuros',
		short: 'Conjuros',
		description:
			'Conjuros tradicionales clasificados por propósito: limpieza con tabaco, descruce, destrancamiento, reventamiento, canalización, materia, banco y sanación.',
	},
	{
		slug: 'relatos',
		href: '/relatos',
		title: 'Relatos y milagros',
		short: 'Relatos',
		description:
			'Anécdotas, promesas cumplidas, sueños y testimonios de tradición oral sobre los espíritus en Venezuela.',
	},
	{
		slug: 'fundamentos',
		href: '/fundamentos',
		title: 'Fundamentos y canalización',
		short: 'Fundamentos',
		description:
			'Ruta de 14 lecturas encadenadas sobre planos, canalización, ruido interno, entidades, discernimiento y meditación consciente.',
	},
] as const;

export function formatDateES(date: Date): string {
	return new Intl.DateTimeFormat('es-VE', {
		day: 'numeric',
		month: 'long',
		year: 'numeric',
		timeZone: 'UTC',
	}).format(date);
}
