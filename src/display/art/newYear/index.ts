/*
 * New Year's artwork: streamers and confetti along the top of the TV, a clock at midnight and a
 * party blower beside the title, a clock face in the countdown ring, and beside each champion's
 * name a firework for the Winners Bracket's and the party blower for the Losers Bracket's. Drawn
 * in the style every TV Theme shares (docs/tv-themes.md). The confetti's sequins and the
 * champions' sparkles twinkle gently when allowed to move.
 */
import type { TvThemeArtwork } from '../artwork';
import { ChampionPartyBlower } from './ChampionPartyBlower';
import { Firework } from './Firework';
import { RingClock } from './RingClock';
import { Streamers } from './Streamers';
import { TitleMotifs } from './TitleMotifs';

export const newYearArtwork: TvThemeArtwork = {
	Border: Streamers,
	TitleMotifs,
	RingMotif: RingClock,
	ChampionMotifs: { winners: Firework, losers: ChampionPartyBlower },
};
