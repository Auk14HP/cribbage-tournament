/*
 * The screen the TV has on show and the countdown over it, which both routes need: the TV draws
 * them, and the Organizer's TV Display pictures them.
 */
import { useEffect, useState, type CSSProperties } from 'react';
import { findTvScreenOnShow, type Tournament, type TvScreenOnShow } from './tournament';

/*
 * Returns the screen the TV has on show, worked out from the Tournament and the clock. On Auto it
 * looks at the clock again the moment the screen's time is up, so the next screen shows. A timer
 * can wake a little before the clock reaches the screen's end, when the clock has been set back,
 * as a laptop's clock sync does over a day, or after the laptop sleeps: the screen and its end are
 * then the same, so the timer is set again for what is left, rather than the TV holding the
 * screen for good.
 */
export const useTvScreenOnShow = (tournament: Tournament): TvScreenOnShow => {
	// The time the screen on show was last worked out at.
	const [now, setNow] = useState(() => Date.now());
	const screenOnShow = findTvScreenOnShow(tournament, now);
	const { secondsLeft } = screenOnShow;
	const screenEnd = secondsLeft === undefined ? undefined : now + secondsLeft * 1000;
	useEffect(() => {
		if (screenEnd === undefined) {
			return;
		}
		const timer = setTimeout(() => setNow(Date.now()), screenEnd - Date.now());
		return () => clearTimeout(timer);
	}, [screenEnd, now]);
	return screenOnShow;
};

/*
 * The countdown over the screen on show holds how long the screen shows, the seconds left of it,
 * and the key that tells one screen's countdown from the next: the cycle's start and the screen. A
 * countdown keyed by it starts again exactly when the screen changes or the cycle starts again.
 */
export interface Countdown {
	readonly key: string;
	readonly seconds: number;
	readonly secondsLeft: number;
}

/*
 * Returns the countdown over the screen on show, or undefined when there is nothing to count down
 * to: before Start, on a Held screen, or on a phase's only screen.
 */
export const describeCountdown = (
	tournament: Tournament,
	screenOnShow: TvScreenOnShow,
): Countdown | undefined =>
	screenOnShow.secondsLeft === undefined
		? undefined
		: {
				key: `${tournament.tvCycleStart?.time} ${screenOnShow.screen}`,
				seconds: tournament.screenSeconds,
				secondsLeft: screenOnShow.secondsLeft,
			};

/*
 * Returns the CSS variables a countdown's animation reads: the screen's whole time, and the
 * part of it already gone when the countdown appears. The time gone is kept from then: the
 * animation counts on by itself.
 */
export const useCountdownTimes = ({ seconds, secondsLeft }: Countdown): CSSProperties => {
	const [elapsedSeconds] = useState(seconds - secondsLeft);
	return {
		'--countdown-duration': `${seconds}s`,
		'--countdown-elapsed': `${elapsedSeconds}s`,
	} as CSSProperties;
};
