/*
 * St. Patrick's artwork: a garland of shamrocks along the top of the TV, a shamrock and a pot of
 * gold beside the title, a shamrock in the countdown ring, and beside each champion's name the pot
 * of gold for the Winners Bracket's and a four-leaf clover for the Losers Bracket's. Drawn in the
 * style every TV Theme shares (docs/tv-themes.md). The champions' sparkles twinkle gently when
 * allowed to move.
 */
import type { TvThemeArtwork } from '../artwork';
import { ChampionClover } from './ChampionClover';
import { ChampionPotOfGold } from './ChampionPotOfGold';
import { RingShamrock } from './RingShamrock';
import { ShamrockGarland } from './ShamrockGarland';
import { TitleMotifs } from './TitleMotifs';

export const stPatricksArtwork: TvThemeArtwork = {
	Border: ShamrockGarland,
	TitleMotifs,
	RingMotif: RingShamrock,
	ChampionMotifs: { winners: ChampionPotOfGold, losers: ChampionClover },
};
