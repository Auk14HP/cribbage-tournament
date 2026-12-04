import { outlineColour } from '../drawing';
import { oktoberfestColours } from './colours';

/*
 * How many diamonds the border lays side by side: more than the widest TV needs, the last
 * cropped where the band ends, so each stays square whatever the TV's shape.
 */
const diamondCount = 110;

/*
 * One square of Bavaria's pattern: a blue diamond on white, its lower right in shade, so
 * neighbouring squares leave white diamonds between the blue.
 */
const Diamond = () => (
	<svg viewBox="0 0 20 20" className="aspect-square h-full shrink-0">
		<rect width="20" height="20" fill={oktoberfestColours.white} />
		<polygon points="10,0 20,10 10,20 0,10" fill={oktoberfestColours.blue} />
		<polygon points="10,10 20,10 10,20" fill={oktoberfestColours.blueShade} />
		<polygon
			points="10,0 20,10 10,20 0,10"
			fill="none"
			stroke={outlineColour}
			strokeWidth="0.8"
			strokeLinejoin="round"
		/>
	</svg>
);

// Oktoberfest's border: a band of blue-and-white diamonds along the top of the TV, on a gold rule.
export const DiamondBorder = () => (
	<div className="flex h-[2.6cqh] flex-col">
		<div className="flex h-[2.2cqh] overflow-hidden">
			{Array.from({ length: diamondCount }, (_, place) => (
				<Diamond key={place} />
			))}
		</div>
		<div
			className="h-[0.4cqh] border-b-[0.1cqh]"
			style={{ background: oktoberfestColours.gold, borderColor: outlineColour }}
		/>
	</div>
);
