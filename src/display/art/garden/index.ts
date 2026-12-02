/*
 * Garden's artwork: a flowering vine along the top of the TV, a watering can and a bee beside the
 * title, a flower in the countdown ring, and beside each champion's name a flower in bloom for the
 * Winners Bracket's and the bee for the Losers Bracket's. Drawn in the style every TV Theme shares
 * (docs/tv-themes.md). The champions' sparkles twinkle gently when allowed to move.
 */
import type { TvThemeArtwork } from '../artwork';
import { ChampionBee } from './ChampionBee';
import { ChampionFlower } from './ChampionFlower';
import { FloweringVine } from './FloweringVine';
import { RingFlower } from './RingFlower';
import { TitleMotifs } from './TitleMotifs';

export const gardenArtwork: TvThemeArtwork = {
	Border: FloweringVine,
	TitleMotifs,
	RingMotif: RingFlower,
	ChampionMotifs: { winners: ChampionFlower, losers: ChampionBee },
};
