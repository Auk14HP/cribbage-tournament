/*
 * Checks the style sheet gives every TV Theme the core lists a value for every TV colour, so a new
 * TV Theme whose colours are missing fails `npm run check`, not only the browser tests, and holds
 * each TV Theme's loser shades between 4.5:1 and 5:1 on what is behind them, so a loser stays
 * readable and well below the names. Read as text, since a test can't load the style sheet as
 * styles.
 */
import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { listTvThemes } from '../src/tournament';

const styleSheet = readFileSync(new URL('../src/style.css', import.meta.url), 'utf8');

// Every TV colour the TV's classes read, such as --tv-ground for bg-tv-ground.
const tvColours = [...styleSheet.matchAll(/--color-tv-[\w-]+: var\((--tv-[\w-]+)\)/g)].map(
	([, property]) => property,
);

// The text of a TV Theme's block in the style sheet, or nothing if it has none.
const readTvThemeBlock = (tvTheme: string): string => {
	const blockStart = styleSheet.indexOf(`[data-tv-theme='${tvTheme}'] {`);
	if (blockStart === -1) {
		return '';
	}
	return styleSheet.slice(blockStart, styleSheet.indexOf('}', blockStart));
};

// The custom properties a TV Theme's block in the style sheet sets, such as --tv-ground.
const listTvThemeProperties = (tvTheme: string): string[] =>
	[...readTvThemeBlock(tvTheme).matchAll(/(--tv-[\w-]+):/g)].map(([, property]) => property);

// Tailwind's own colours, such as --color-black, which Classic names.
const tailwindTheme = readFileSync(
	new URL('../node_modules/tailwindcss/theme.css', import.meta.url),
	'utf8',
);

/*
 * The relative luminance of a TV colour in a TV Theme, as WCAG measures it: a hex colour, or one of
 * Tailwind's, which are hex or oklch.
 */
const measureTvColourLuminance = (tvTheme: string, role: string): number => {
	const value = readTvThemeBlock(tvTheme).match(new RegExp(`--tv-${role}: ([^;]+);`))![1];
	const tailwindName = value.match(/^var\((--color-[\w-]+)\)$/)?.[1];
	const colour = tailwindName
		? tailwindTheme.match(new RegExp(`${tailwindName}: ([^;]+);`))![1]
		: value;
	return measureLuminance(readLinearRgb(colour));
};

// A hex or oklch colour's red, green and blue, each from 0 to 1 in linear light.
const readLinearRgb = (colour: string): number[] => {
	const oklch = colour.match(/^oklch\(([\d.]+)% ([\d.]+) ([\d.]+)\)$/);
	if (!oklch) {
		const digits =
			colour.length === 4 ? colour.slice(1).replace(/./g, '$&$&') : colour.slice(1);
		return [0, 2, 4]
			.map((at) => parseInt(digits.slice(at, at + 2), 16) / 255)
			.map((v) => (v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4));
	}
	// oklch to linear sRGB, by way of OKLab, as css-color-4 gives it.
	const lightness = Number(oklch[1]) / 100;
	const chroma = Number(oklch[2]);
	const hue = (Number(oklch[3]) * Math.PI) / 180;
	const [a, b] = [chroma * Math.cos(hue), chroma * Math.sin(hue)];
	const l = (lightness + 0.3963377774 * a + 0.2158037573 * b) ** 3;
	const m = (lightness - 0.1055613458 * a - 0.0638541728 * b) ** 3;
	const s = (lightness - 0.0894841775 * a - 1.291485548 * b) ** 3;
	return [
		4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s,
		-1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s,
		-0.0041960863 * l - 0.7034186147 * m + 1.707614701 * s,
	].map((v) => Math.min(1, Math.max(0, v)));
};

const measureLuminance = ([r, g, b]: number[]): number => 0.2126 * r + 0.7152 * g + 0.0722 * b;

// The contrast between two TV colours of a TV Theme, as WCAG measures it, such as 4.5 for 4.5:1.
const measureContrast = (tvTheme: string, textRole: string, behindRole: string): number => {
	const [lighter, darker] = [
		measureTvColourLuminance(tvTheme, textRole),
		measureTvColourLuminance(tvTheme, behindRole),
	].sort((x, y) => y - x);
	return (lighter + 0.05) / (darker + 0.05);
};

describe('the TV Themes’ colours', () => {
	it('give every TV colour a value in every TV Theme, so none draws a colour of nothing', () => {
		expect(tvColours.length).toBeGreaterThan(0);

		const missingColours = listTvThemes().flatMap((tvTheme) => {
			const properties = listTvThemeProperties(tvTheme);
			const missing = tvColours.filter((colour) => !properties.includes(colour));
			return missing.map((colour) => `${tvTheme} ${colour}`);
		});

		expect(missingColours).toEqual([]);
	});

	/*
	 * A loser reads at 4.5:1 on what is behind it, as all secondary text does, and no more than
	 * 5:1, so it sits as far below the names as reading allows: a TV that boosts its brightness
	 * squeezes light shades together. The champion's card is drawn in the highlight colour, so its
	 * loser is measured there.
	 */
	it('keep every loser between 4.5:1 and 5:1 on what is behind it, as far from the names as reading allows', () => {
		const outOfRange = listTvThemes().flatMap((tvTheme) =>
			[
				['lost', 'ground'],
				['on-champion-lost', 'highlight'],
			]
				.map(([loser, behind]) => [loser, measureContrast(tvTheme, loser, behind)] as const)
				.filter(([, contrast]) => contrast < 4.5 || contrast > 5)
				.map(([loser, contrast]) => `${tvTheme} --tv-${loser} at ${contrast.toFixed(2)}:1`),
		);

		expect(outOfRange).toEqual([]);
	});
});
