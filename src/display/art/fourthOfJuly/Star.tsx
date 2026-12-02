import { outlineColour } from '../drawing';
import { listStarCorners } from './starShape';

/*
 * A five-pointed star, its right half in shade, centred on the place given, its points the reach
 * given from its centre. Flat, so no glint.
 */
export const StarDrawing = ({
	cx,
	cy,
	reach,
	lit,
	shade,
}: {
	cx: number;
	cy: number;
	reach: number;
	lit: string;
	shade: string;
}) => {
	const corners = listStarCorners({ cx, cy, reach });
	const rightHalf = [...corners.slice(0, 6), `${cx},${cy}`].join(' ');
	return (
		<g>
			<polygon points={corners.join(' ')} fill={lit} />
			<polygon points={rightHalf} fill={shade} />
			<polygon
				points={corners.join(' ')}
				fill="none"
				stroke={outlineColour}
				strokeWidth={reach * 0.07}
				strokeLinejoin="round"
			/>
		</g>
	);
};
