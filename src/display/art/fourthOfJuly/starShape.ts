// The shape of a five-pointed star, shared by the Fourth of July's stars, large and small.

// Where a star sits, its centre, and how far its points reach from it.
export interface StarPlace {
	readonly cx: number;
	readonly cy: number;
	readonly reach: number;
}

/*
 * Returns the ten corners of a five-pointed star centred on the place given, its points the reach
 * given from its centre and its waist two fifths of that, clockwise from the top point.
 */
export const listStarCorners = ({ cx, cy, reach }: StarPlace) =>
	Array.from({ length: 10 }, (_, corner) => {
		const angle = (corner * Math.PI) / 5;
		const radius = corner % 2 === 0 ? reach : reach * 0.4;
		return `${(cx + radius * Math.sin(angle)).toFixed(2)},${(cy - radius * Math.cos(angle)).toFixed(2)}`;
	});

// Returns the points of a five-pointed star, as an SVG polygon's points: see listStarCorners.
export const describeStarPoints = (star: StarPlace) => listStarCorners(star).join(' ');
