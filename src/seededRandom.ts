/*
 * A repeatable stand-in for Math.random (mulberry32): the same seed gives the same numbers. The
 * app shuffles with one when the browser tests set a seed, and the tests build their own.
 */
export const createSeededRandom = (seed: number) => () => {
	seed = (seed + 0x6d2b79f5) | 0;
	let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
	t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
	return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
};
