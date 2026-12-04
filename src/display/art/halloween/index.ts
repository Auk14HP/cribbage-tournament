/*
 * Halloween's artwork: orange and violet bats flying along the top of the TV, a jack-o'-lantern
 * and a ghost with a bat beside the title, a jack-o'-lantern in the countdown ring, and beside
 * each champion's name the jack-o'-lantern for the Winners Bracket's and the ghost for the Losers
 * Bracket's. Drawn in the style every TV Theme shares (docs/tv-themes.md). The bats flap and bob,
 * the jack-o'-lantern's candlelight flickers and the champions' sparkles twinkle, gently, when
 * allowed to move.
 */
import type { TvThemeArtwork } from '../artwork';
import { ChampionGhost } from './ChampionGhost';
import { ChampionJackOLantern } from './ChampionJackOLantern';
import { FlyingBats } from './FlyingBats';
import { RingPumpkin } from './RingPumpkin';
import { TitleMotifs } from './TitleMotifs';

export const halloweenArtwork: TvThemeArtwork = {
	Border: FlyingBats,
	TitleMotifs,
	RingMotif: RingPumpkin,
	ChampionMotifs: { winners: ChampionJackOLantern, losers: ChampionGhost },
};
