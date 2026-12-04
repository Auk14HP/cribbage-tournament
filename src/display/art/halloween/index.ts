/*
 * Halloween's artwork: bunting with bats along the top of the TV, a jack-o'-lantern and a ghost
 * with a bat beside the title, a jack-o'-lantern in the countdown ring, and beside each
 * champion's name the jack-o'-lantern for the Winners Bracket's and the ghost for the Losers
 * Bracket's. Drawn in the style every TV Theme shares (docs/tv-themes.md). The jack-o'-lantern's
 * candlelight flickers and the champions' sparkles twinkle, gently, when allowed to move.
 */
import type { TvThemeArtwork } from '../artwork';
import { BatBunting } from './BatBunting';
import { ChampionGhost } from './ChampionGhost';
import { ChampionJackOLantern } from './ChampionJackOLantern';
import { RingPumpkin } from './RingPumpkin';
import { TitleMotifs } from './TitleMotifs';

export const halloweenArtwork: TvThemeArtwork = {
	Border: BatBunting,
	TitleMotifs,
	RingMotif: RingPumpkin,
	ChampionMotifs: { winners: ChampionJackOLantern, losers: ChampionGhost },
};
