import { useId } from 'react';
import { outlineColour } from '../drawing';
import { OutlinedLines } from '../OutlinedLines';
import { oktoberfestColours } from './colours';

/*
 * Oktoberfest's ring motif: a stein of beer that drains as the ring fills, like someone
 * drinking it, drawn in the countdown ring's own units, centred in the ring's hole. The beer and
 * its foam sink below the glass over the screen's time, timed from the ring's own start by the
 * times the ring sets (--countdown-duration and --countdown-elapsed), so a TV reloaded mid-screen
 * shows it as drained as the ring is full. Under reduced motion it stays full. Turned a quarter
 * back, since the ring is turned a quarter so it fills from the top, so its foot is down.
 */
export const RingStein = () => {
	const insideId = useId();
	return (
		<g transform="rotate(90 18 18)">
			<clipPath id={insideId}>
				<rect x="11.6" y="11.5" width="8.8" height="12.9" />
			</clipPath>
			<OutlinedLines
				lines={[
					{
						d: 'M21 15 h1.4 a2 2 0 0 1 2 2 v3 a2 2 0 0 1 -2 2 h-1.4',
						colour: oktoberfestColours.glass,
					},
				]}
				width={1.1}
				outlineWidth={1.8}
			/>
			<rect
				x="11"
				y="11.5"
				width="10"
				height="13.5"
				rx="1.2"
				fill={oktoberfestColours.glass}
				opacity="0.35"
			/>
			<g clipPath={`url(#${insideId})`}>
				{/* Named for the browser tests, which read how far it has drained. */}
				<g
					data-testid="ring stein beer"
					className="motion-safe:animate-drain [transform-box:fill-box]"
				>
					<rect x="11" y="13.4" width="10" height="11.6" fill={oktoberfestColours.beer} />
					<rect
						x="17.6"
						y="13.4"
						width="3.4"
						height="11.6"
						fill={oktoberfestColours.beerShade}
					/>
					{[12.6, 15, 17.4, 19.8].map((cx) => (
						<circle key={cx} cx={cx} cy="13.2" r="1.3" fill={oktoberfestColours.foam} />
					))}
				</g>
			</g>
			<rect
				x="11"
				y="11.5"
				width="10"
				height="13.5"
				rx="1.2"
				fill="none"
				stroke={outlineColour}
				strokeWidth="0.5"
			/>
			<rect
				x="12.4"
				y="14"
				width="0.9"
				height="8.5"
				rx="0.45"
				fill="#ffffff"
				opacity="0.55"
			/>
		</g>
	);
};
