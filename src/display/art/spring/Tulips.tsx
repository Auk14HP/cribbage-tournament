import { outlineColour } from '../drawing';

// Each tulip: where its flower sits, how it leans, and its colours, lit and in shade.
const tulips = [
	{ x: 30, y: 34, lean: -14, lit: '#ff7a8a', shade: '#d9536a' },
	{ x: 70, y: 32, lean: 12, lit: '#ffe36e', shade: '#e0b830' },
	{ x: 50, y: 20, lean: 0, lit: '#ff9fd0', shade: '#e070ab' },
];

// A tulip's cup: two outer petals and a pointed middle one, its right side in shade.
const cup = 'M-12 -4 C -14 10, -8 18, 0 18 C 8 18, 14 10, 12 -4 L 6 2 L 0 -10 L -6 2 Z';
const cupShade = 'M0 18 C 8 18, 14 10, 12 -4 L 6 2 L 0 -10 L 2 4 C 4 10, 3 15, 0 18 Z';

/*
 * Three tulips, coral, yellow and pink, on green stems with a broad leaf either side, standing on
 * the ground. Drawn in a picture 100 wide and 110 high.
 */
export const TulipsDrawing = () => (
	<>
		<ellipse cx="50" cy="106" rx="30" ry="3.5" fill="#000000" opacity="0.3" />
		{tulips.map(({ x, y, lean }) => (
			<path
				key={x}
				d={`M50 104 Q ${50 + (x - 50) * 0.3} 70 ${x} ${y + 16}`}
				fill="none"
				stroke={outlineColour}
				strokeWidth="5.4"
				strokeLinecap="round"
				transform={`rotate(${lean * 0.2} 50 104)`}
			/>
		))}
		{tulips.map(({ x, y, lean }) => (
			<path
				key={x}
				d={`M50 104 Q ${50 + (x - 50) * 0.3} 70 ${x} ${y + 16}`}
				fill="none"
				stroke="#3f9a4f"
				strokeWidth="3"
				strokeLinecap="round"
				transform={`rotate(${lean * 0.2} 50 104)`}
			/>
		))}
		<path
			d="M50 104 C 30 96, 22 80, 24 66 C 34 76, 44 88, 50 104 Z M50 104 C 70 96, 78 80, 76 66 C 66 76, 56 88, 50 104 Z"
			fill="#52b864"
			stroke={outlineColour}
			strokeWidth="1.6"
			strokeLinejoin="round"
		/>
		<path d="M50 104 C 70 96, 78 80, 76 66 C 70 80, 60 92, 50 104 Z" fill="#3f9a4f" />
		{tulips.map(({ x, y, lean, lit, shade }) => (
			<g key={x} transform={`translate(${x} ${y}) rotate(${lean})`}>
				<path d={cup} fill={lit} />
				<path d={cupShade} fill={shade} />
				<path
					d={cup}
					fill="none"
					stroke={outlineColour}
					strokeWidth="1.6"
					strokeLinejoin="round"
				/>
			</g>
		))}
	</>
);

// The tulips beside a title, the box's full height.
export const Tulips = () => (
	<svg viewBox="0 0 100 110" className="h-full overflow-visible">
		<TulipsDrawing />
	</svg>
);
