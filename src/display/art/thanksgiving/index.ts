/*
 * Thanksgiving's artwork: autumn leaves falling along the top of the TV, a turkey and a lattice
 * pie beside the title, the pie from above in the countdown ring, eaten a slice at a time as the
 * ring fills, and beside each champion's name the turkey for the Winners Bracket's and the pie for
 * the Losers Bracket's. Drawn in the style every TV Theme shares (docs/tv-themes.md). The leaves
 * drift and the champions' sparkles twinkle, gently, when allowed to move.
 */
import type { TvThemeArtwork } from '../artwork';
import { ChampionPie } from './ChampionPie';
import { ChampionTurkey } from './ChampionTurkey';
import { FallingLeaves } from './FallingLeaves';
import { RingPie } from './RingPie';
import { TitleMotifs } from './TitleMotifs';

export const thanksgivingArtwork: TvThemeArtwork = {
	Border: FallingLeaves,
	TitleMotifs,
	RingMotif: RingPie,
	ChampionMotifs: { winners: ChampionTurkey, losers: ChampionPie },
};
