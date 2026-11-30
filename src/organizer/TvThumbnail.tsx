import { TvScreenView } from '../display/TvScreenView';
import { TvThemePage } from '../display/TvThemePage';
import {
	tvScreenNames,
	type BracketName,
	type Tournament,
	type TvScreenOnShow,
} from '../tournament';
import { bracketTitles } from '../wording';
import { tvPicture } from './classes';

/*
 * The TV screen on show, drawn as the TV draws it, scaled down to a 16:9 box the panel's width:
 * the box is the screen's frame, so every size on the screen shrinks with it. It is drawn in the
 * TV Theme, its artwork still. Its Fun Facts are picked with Math.random, not the Organizer
 * session's random source, so they never use up the Draw's numbers. A picture, named for the
 * screen, so what it holds isn't read out among the Organizer's own lists and headings. The
 * countdown ring is left off: the strip beneath stands in for it. Once there are brackets to look
 * at, a button covers the picture: pressing it opens them full size, starting from the bracket
 * given, and under the pointer or the keyboard's focus it says so, naming that bracket.
 */
export const TvThumbnail = ({
	tournament,
	onShow,
	bracketToLookAt,
	onLook,
}: {
	tournament: Tournament;
	onShow: TvScreenOnShow;
	bracketToLookAt: BracketName;
	onLook: (() => void) | undefined;
}) => {
	const lookLabel = `Look at the ${bracketTitles[bracketToLookAt]} full size`;
	return (
		<div data-testid="tv thumbnail" className="relative">
			<div
				role="img"
				aria-label={`The TV showing ${tvScreenNames[onShow.screen]}`}
				className={`border-line w-full rounded-lg border ${tvPicture.frame}`}
			>
				<TvThemePage tournament={tournament} isMoving={false} className="h-full" isHidden>
					<TvScreenView tournament={tournament} onShow={onShow} random={Math.random} />
				</TvThemePage>
			</div>
			{onLook && (
				<button
					type="button"
					onClick={onLook}
					aria-label={lookLabel}
					className="group absolute inset-0 cursor-zoom-in rounded-lg"
				>
					{/*
					 * The hint darkens the TV picture beneath it and is written in white on it,
					 * as the TV's own colours are, the same in every theme.
					 */}
					<span
						aria-hidden
						className="grid h-full place-items-center rounded-lg bg-black/60 font-sans font-bold text-white opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100"
					>
						{lookLabel}
					</span>
				</button>
			)}
		</div>
	);
};
