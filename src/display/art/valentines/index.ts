/*
 * Valentine's artwork: a garland of hearts along the top of the TV, a red heart and the five of
 * hearts beside the title, a heart in the countdown ring, and beside each champion's name a large
 * heart for the Winners Bracket's and the five of hearts for the Losers Bracket's. Drawn in the
 * style every TV Theme shares (docs/tv-themes.md). The garland's hearts and the champions'
 * sparkles twinkle gently when allowed to move.
 */
import type { TvThemeArtwork } from '../artwork';
import { ChampionFiveOfHearts } from './ChampionFiveOfHearts';
import { ChampionHeart } from './ChampionHeart';
import { GarlandOfHearts } from './GarlandOfHearts';
import { RingHeart } from './RingHeart';
import { TitleMotifs } from './TitleMotifs';

export const valentinesArtwork: TvThemeArtwork = {
	Border: GarlandOfHearts,
	TitleMotifs,
	RingMotif: RingHeart,
	ChampionMotifs: { winners: ChampionHeart, losers: ChampionFiveOfHearts },
};
