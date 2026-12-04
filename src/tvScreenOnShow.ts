/*
 * The screen the TV has on show and the countdown over it, which both routes need: the TV draws
 * them, and the Organizer's TV Display pictures them.
 */
import { useEffect, useState, type CSSProperties } from 'react';
import { findTvScreenOnShow, type Tournament, type TvScreenOnShow } from './tournament';

/*
 * Returns the screen the TV has on show, worked out from the Tournament and the clock. On Auto it
 * looks at the clock again the moment the screen's time is up, so the next screen shows. When a
 * clock sync has set the clock back a little, as a laptop's does over a day, the timer wakes
 * before the clock reaches the screen's end: the same screen comes back with the same end, so a
 * timer set again only when the end changed would never be set. Every look at the clock sets it
 * again, for what is left, rather than the screen staying on show for good.
 */
export const useTvScreenOnShow = (tournament: Tournament): TvScreenOnShow => {
	/*
	 * The time the screen on show was last worked out at, a fresh object each look, so a look at
	 * the clock that reads the same time as the last still sets the timer again.
	 */
	const [lookedAt, setLookedAt] = useState(() => ({ time: Date.now() }));
	const now = lookedAt.time;
	const screenOnShow = findTvScreenOnShow(tournament, now);
	const { secondsLeft } = screenOnShow;
	const screenEnd = secondsLeft === undefined ? undefined : now + secondsLeft * 1000;
	useEffect(() => {
		if (screenEnd === undefined) {
			return;
		}
		const timer = setTimeout(() => setLookedAt({ time: Date.now() }), screenEnd - Date.now());
		return () => clearTimeout(timer);
	}, [screenEnd, lookedAt]);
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
