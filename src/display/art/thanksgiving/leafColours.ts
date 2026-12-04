// An autumn leaf's colours: its face, the shaded half and the veins.
export interface LeafColours {
	readonly face: string;
	readonly shade: string;
	readonly vein: string;
}

// The colours autumn leaves turn, in the order they hang along the border.
export const autumnLeafColours: readonly LeafColours[] = [
	{ face: '#e0441f', shade: '#a82c14', vein: '#7a1e0c' },
	{ face: '#f2b632', shade: '#c98a14', vein: '#8a5a0c' },
	{ face: '#f07a1c', shade: '#b85410', vein: '#7a380a' },
];
