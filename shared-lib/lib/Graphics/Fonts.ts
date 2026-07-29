import type { ButtonGraphicsTextDrawElement } from '../Model/StyleLayersModel.js'

const DEFAULT_FONTS = [
	'Companion-sans',
	'Companion-symbols1',
	'Companion-symbols2',
	'Companion-symbols3',
	'Companion-symbols4',
	'Companion-symbols5',
	'Companion-symbols6',
	'Companion-gurmukhi',
	'Companion-simplified-chinese',
	'Companion-korean',
	'Companion-emoji',
]
const DEFAULT_FONTS_STR = DEFAULT_FONTS.join(',')

// Everything after 'Companion-sans', appended to custom fonts so symbols/CJK/emoji still render
const FALLBACK_FONTS_STR = DEFAULT_FONTS.slice(1).join(',')

/**
 * Extra fonts bundled by this build.
 * Each entry drives the renderer registration, the button editor dropdown and the webui preview loader,
 * so a font only needs adding here and to assets/Fonts.
 */
export const CUSTOM_FONTS = [
	{
		id: 'companion-montserrat',
		label: 'Montserrat',
		family: 'Companion-montserrat',
		filename: 'Montserrat-Regular.ttf',
	},
	{
		id: 'companion-cairo-play',
		label: 'Cairo Play',
		family: 'Companion-cairo-play',
		filename: 'CairoPlay-Regular.ttf',
	},
	{
		id: 'companion-smooch-sans',
		label: 'Smooch Sans',
		family: 'Companion-smooch-sans',
		filename: 'SmoochSans-Regular.ttf',
	},
	{
		id: 'companion-big-shoulders',
		label: 'Big Shoulders',
		family: 'Companion-big-shoulders',
		filename: 'BigShoulders-Regular.ttf',
	},
	{ id: 'companion-agdasima', label: 'Agdasima', family: 'Companion-agdasima', filename: 'Agdasima-Regular.ttf' },
	{
		id: 'companion-changa-one',
		label: 'Changa One',
		family: 'Companion-changa-one',
		filename: 'ChangaOne-Regular.ttf',
	},
] as const

export const ALL_FONTS: ReadonlySet<string> = new Set([
	...DEFAULT_FONTS,
	'Companion-mono',
	...CUSTOM_FONTS.map((font) => font.family),
])

const FONT_STRINGS: ReadonlyMap<ButtonGraphicsTextDrawElement['font'], string> = new Map([
	['companion-sans', DEFAULT_FONTS_STR],
	['companion-mono', 'Companion-mono'],
	...CUSTOM_FONTS.map((font) => [font.id, `${font.family},${FALLBACK_FONTS_STR}`] as const),
])

export function resolveFontName(fontName: ButtonGraphicsTextDrawElement['font'] | undefined): string {
	if (!fontName) return DEFAULT_FONTS_STR

	return FONT_STRINGS.get(fontName) ?? DEFAULT_FONTS_STR
}
