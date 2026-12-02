// Where a four-pointed sparkle sits in its picture, and how far its points reach.
export interface SparklePlace {
	readonly x: number;
	readonly y: number;
	readonly reach: number;
}

// Where the sparkles round a champion's motif sit, in a picture 100 wide: one in each corner.
export const cornerSparkles: readonly SparklePlace[] = [
	{ x: 10, y: 12, reach: 7 },
	{ x: 90, y: 16, reach: 5 },
	{ x: 92, y: 80, reach: 6 },
	{ x: 6, y: 74, reach: 4.5 },
];
