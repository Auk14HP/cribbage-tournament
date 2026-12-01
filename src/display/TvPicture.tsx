/*
 * A picture of the TV, in one of three frames: the TV itself, filling the window; the Organizer's
 * thumbnail of the screen on show; or the Bracket peek, a bracket drawn full size on the laptop.
 * Each frame is the TV screen's frame, so the screen's sizes scale with it, and holds a page drawn
 * in the TV Theme. The TV and the thumbnail are given the screen on show; the peek, the bracket
 * to draw.
 */
import type { BracketName, Random, Tournament, TvScreenOnShow } from '../tournament';
import { tvScreenNames } from '../tournament';
import { describeCountdown, useCountdownTimes, type Countdown } from '../tvScreenOnShow';
import { Bracket } from './Bracket';
import { tvSafeArea } from './tvSafeArea';
import { TvThemeRingMotif } from './TvThemeArt';
import { TvThemePage } from './TvThemePage';
import { TvScreenView } from './TvScreenView';

/*
 * The TV on the display route: the page fills the window and is its main landmark, its artwork
 * moving. Fun Facts are chosen with the random source given, so tests can repeat them.
 */
interface OnTvProps {
	frame: 'tv';
	tournament: Tournament;
	screenOnShow: TvScreenOnShow;
	random: Random;
}

/*
 * The thumbnail on the TV Display panel. Its className sizes and places the frame in the
 * caller's layout.
 */
interface ThumbnailProps {
	frame: 'thumbnail';
	tournament: Tournament;
	screenOnShow: TvScreenOnShow;
	className: string;
}

/*
 * The Bracket peek's bracket. Its className sizes and places the frame in the caller's layout.
 */
interface PeekProps {
	frame: 'peek';
	tournament: Tournament;
	bracketName: BracketName;
	className: string;
}

/*
 * The TV draws the screen on show, with the countdown ring over its time on Auto; a Held screen,
 * or a phase's only screen, has none. The thumbnail draws the same screen, its artwork still, and
 * no ring: the TV Display's strip stands in for it. It is a picture named for the screen, so what
 * it holds isn't read out among the Organizer's own lists and headings, and its Fun Facts are
 * picked with Math.random, so they never use up the Draw's numbers. The peek draws the bracket
 * given, its artwork still, readable as it is. The TV and the thumbnail keep clear of the ring's
 * strip where the screen does (`TvScreenView`); the peek's bracket always does, so it is laid out
 * just as the TV lays it out.
 */
export const TvPicture = (props: OnTvProps | ThumbnailProps | PeekProps) => {
	const { tournament } = props;
	switch (props.frame) {
		case 'tv': {
			const { screenOnShow, random } = props;
			const countdown = describeCountdown(tournament, screenOnShow);
			return (
				<div className={`h-screen w-screen ${tvFrame}`}>
					<TvThemePage
						tournament={tournament}
						isMoving
						element="main"
						className="min-h-full"
					>
						<TvScreenView
							tournament={tournament}
							screenOnShow={screenOnShow}
							random={random}
							ringClearance={countdownRing.clearance}
						/>
						{countdown && <CountdownRing key={countdown.key} countdown={countdown} />}
					</TvThemePage>
				</div>
			);
		}
		case 'thumbnail': {
			const { screenOnShow, className } = props;
			return (
				<div
					role="img"
					aria-label={`The TV showing ${tvScreenNames[screenOnShow.screen]}`}
					className={`${laptopFrame} ${className}`}
				>
					<TvThemePage
						tournament={tournament}
						isMoving={false}
						className="h-full"
						isHidden
					>
						<TvScreenView
							tournament={tournament}
							screenOnShow={screenOnShow}
							random={Math.random}
							ringClearance={countdownRing.clearance}
						/>
					</TvThemePage>
				</div>
			);
		}
		case 'peek': {
			const { bracketName, className } = props;
			return (
				<div className={`${laptopFrame} ${className}`}>
					<TvThemePage tournament={tournament} isMoving={false} className="h-full">
						<div className={countdownRing.clearance}>
							<Bracket tournament={tournament} bracketName={bracketName} />
						</div>
					</TvThemePage>
				</div>
			);
		}
	}
};

/*
 * A ring in the safe area's bottom-right corner that fills over the screen's time, so the room sees
 * a change coming. It sits in the strip the screen keeps clear for it, clear of every Match card.
 * It starts filled as far as the time already gone when it appears, and fills on from there. The TV
 * Theme's motif sits in its hole. Decorative, so hidden from assistive technology. The times reach
 * the animation through inherited CSS variables.
 */
const CountdownRing = ({ countdown }: { countdown: Countdown }) => {
	const countdownTimes = useCountdownTimes(countdown);
	return (
		<svg
			data-testid="countdown ring"
			aria-hidden
			viewBox="0 0 36 36"
			style={countdownTimes}
			className={`fixed -rotate-90 ${tvSafeArea.bottomRightCorner} ${countdownRing.size}`}
		>
			{/* In the ring's hole, clear of the circles drawn round it. */}
			<TvThemeRingMotif />
			<circle {...ringCircle} className="stroke-tv-ring-track" />
			{/* Named for the browser tests, which read how far it has filled. */}
			<circle
				data-testid="countdown ring filling"
				{...ringCircle}
				pathLength={1}
				strokeDasharray={1}
				className="animate-countdown stroke-tv-ring"
			/>
		</svg>
	);
};

// The ring's track and its filling share one circle.
const ringCircle = { cx: 18, cy: 18, r: 15, fill: 'none', strokeWidth: 6 };

/*
 * The TV's countdown ring's size, and the strip down the safe area's right edge the screen keeps
 * clear for it, from Tonight's Draw on: the ring's width and a gap. Both in cqh, so the ring stays
 * round and its strip fits it on any TV.
 */
const countdownRing = { size: 'h-[3cqh] w-[3cqh]', clearance: 'pr-[4cqh]' };

/*
 * Makes a box the TV screen's frame: the screen's sizes are hundredths of its width and height. The
 * box needs a height of its own, since what it holds can't set it.
 */
const tvFrame = '[container-type:size]';

/*
 * A TV picture on the laptop: a 16:9 box, in the TV's own typeface rather than the Organizer
 * screen's, filled by the page it holds.
 */
const laptopFrame = `aspect-video overflow-hidden font-sans ${tvFrame}`;
