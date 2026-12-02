// A flower's petal colours, lit and in shade.
export interface PetalColours {
	readonly lit: string;
	readonly shade: string;
}

// The garden's flowers, in turn along the vine: violet, coral and buttercup.
export const flowerColours: readonly PetalColours[] = [
	{ lit: '#b98cf2', shade: '#8d5fd1' },
	{ lit: '#ff8a6b', shade: '#de6247' },
	{ lit: '#ffd84d', shade: '#e0b42a' },
];
