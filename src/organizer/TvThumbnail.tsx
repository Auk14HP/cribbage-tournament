import { TvPicture } from '../display/TvPicture';
import type { BracketName, Tournament, TvScreenOnShow } from '../tournament';
import { bracketTitles } from '../wording';

/*
 * The TV screen on show, drawn as the TV draws it (a TV picture's thumbnail), scaled down to a 16:9
 * box the panel's width. Once there are brackets to look at, a button covers the picture: pressing
 * it opens them full size, starting from the bracket given, and under the pointer or the
 * keyboard's focus it says so, naming that bracket.
 */
export const TvThumbnail = ({
	tournament,
	screenOnShow,
	bracketToLookAt,
	onLook,
}: {
	tournament: Tournament;
	screenOnShow: TvScreenOnShow;
	bracketToLookAt: BracketName;
	onLook: (() => void) | undefined;
}) => {
	const lookLabel = `Look at the ${bracketTitles[bracketToLookAt]} full size`;
	return (
		<div data-testid="tv thumbnail" className="relative">
			<TvPicture
				frame="thumbnail"
				tournament={tournament}
				screenOnShow={screenOnShow}
				className="border-line w-full rounded-lg border"
			/>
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
