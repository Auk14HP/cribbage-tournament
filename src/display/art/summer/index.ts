/*
 * Summer's artwork: sun-ray bunting along the top of the TV, the sun in its sunglasses and a beach
 * ball beside the title, the beach ball in the countdown ring, and beside each champion's name the
 * sun for the Winners Bracket's and the beach ball for the Losers Bracket's. Drawn in the style
 * every TV Theme shares (docs/tv-themes.md). The champions' sparkles twinkle gently when allowed
 * to move.
 */
import type { TvThemeArtwork } from '../artwork';
import { ChampionBeachBall } from './ChampionBeachBall';
import { ChampionSun } from './ChampionSun';
import { RingBeachBall } from './RingBeachBall';
import { SunRayBunting } from './SunRayBunting';
import { TitleMotifs } from './TitleMotifs';

export const summerArtwork: TvThemeArtwork = {
	Border: SunRayBunting,
	TitleMotifs,
	RingMotif: RingBeachBall,
	ChampionMotifs: { winners: ChampionSun, losers: ChampionBeachBall },
};
