/*
 * Spring's artwork: a blossom branch along the top of the TV, tulips and a robin beside the title,
 * a blossom in the countdown ring, and beside each champion's name the tulips for the Winners
 * Bracket's and the robin for the Losers Bracket's. Drawn in the style every TV Theme shares
 * (docs/tv-themes.md). The champions' sparkles twinkle gently when allowed to move.
 */
import type { TvThemeArtwork } from '../artwork';
import { BlossomBranch } from './BlossomBranch';
import { ChampionRobin } from './ChampionRobin';
import { ChampionTulips } from './ChampionTulips';
import { RingBlossom } from './RingBlossom';
import { TitleMotifs } from './TitleMotifs';

export const springArtwork: TvThemeArtwork = {
	Border: BlossomBranch,
	TitleMotifs,
	RingMotif: RingBlossom,
	ChampionMotifs: { winners: ChampionTulips, losers: ChampionRobin },
};
