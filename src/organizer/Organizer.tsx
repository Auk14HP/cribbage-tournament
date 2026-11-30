/*
 * The organizer route: shown on the laptop. Forwards the Organizer's actions to the
 * Tournament core, saves accepted changes through the Organizer's session, and shows the core's
 * reason when a change is refused.
 */
import { useLayoutEffect, useRef, useState } from 'react';
import { makeDisplayPath } from '../routes';
import type { Store } from '../storage';
import { findTvThemeToday } from '../display/tvThemeContext';
import { pickTvTheme, type Phase } from '../tournament';
import { useIsTvOpen, type TvHeartbeat } from '../tvHeartbeat';
import { useTournament } from '../useTournament';
import { mainHeaderButton, mainHeaderButtonWeight, quietButtons } from './classes';
import { ConfirmDialog } from './controls';
import { Draw } from './Draw';
import { HouseRules } from './HouseRules';
import type { OrganizerSession } from './organizerSession';
import { Registration } from './Registration';
import { StepBar } from './StepBar';
import { ThemeMenu } from './ThemeMenu';
import { TvBadge } from './TvBadge';
import { useTheme, type ThemeChoice } from './themes';

const headings: Record<Phase, string> = {
	registration: 'Register Players',
	houseRules: 'House Rules',
	drawShown: 'Tonight’s Draw',
	inProgress: 'Now playing',
	finished: 'Tournament finished',
};

export const Organizer = ({
	session,
	themeStore,
	heartbeatStore,
}: {
	session: OrganizerSession;
	themeStore: Store<ThemeChoice>;
	heartbeatStore: Store<TvHeartbeat>;
}) => {
	const tournament = useTournament(session.store);
	const isTvOpen = useIsTvOpen(heartbeatStore);
	const { choice: themeChoice, theme, laptopTheme } = useTheme(themeStore);

	/*
	 * The theme goes on the page's root, not only this screen, so the window's own edges
	 * and scrollbar take its colours too. Before paint, so the screen never shows a
	 * frame in the wrong theme.
	 */
	useLayoutEffect(() => {
		document.documentElement.dataset.theme = theme;
		return () => {
			delete document.documentElement.dataset.theme;
		};
	}, [theme]);
	/*
	 * Bumped by a new Tournament, so registration starts afresh: empty
	 * boxes, nothing being renamed.
	 */
	const [newTournaments, setNewTournaments] = useState(0);

	const { apply } = session;

	const newTournamentDialog = useRef<HTMLDialogElement>(null);

	const startNewTournament = () => {
		session.startNewTournament();
		setNewTournaments((count) => count + 1);
	};

	return (
		/*
		 * Fills the window and never scrolls as a page: a long list scrolls on its own inside it,
		 * so the controls around the list stay on screen. A band of the theme's yellow along its
		 * top edge matches the TV's.
		 */
		<main className="border-fill bg-canvas font-organizer text-ink flex h-dvh flex-col border-t-4 px-8 py-6">
			{/*
			 * Named for the browser tests, which check it keeps its size: it
			 * is no landmark of its own.
			 */}
			<header
				data-testid="organizer header"
				className="flex items-center justify-between gap-4"
			>
				<h1 className="text-3xl font-bold">{headings[tournament.phase]}</h1>
				{/*
				 * Stretched to one height, so the palette button, holding an icon rather than a
				 * line of text, is as tall as the buttons beside it.
				 */}
				<nav className="flex items-stretch gap-2">
					{/*
					 * Outlined on the canvas, not filled like the buttons the night runs on, so it
					 * doesn't draw the Organizer's eye mid-Tournament. Once the Tournament is
					 * finished it is what comes next, so it becomes the main button. Its dialog
					 * still asks before anything is cleared.
					 */}
					<button
						type="button"
						className={
							tournament.phase === 'finished' ? mainHeaderButton : quietButtons.danger
						}
						onClick={() => newTournamentDialog.current?.showModal()}
					>
						Start a new Tournament
					</button>
					{/* Beside Open TV display, the button that brings a closed TV back. */}
					<TvBadge isTvOpen={isTvOpen} />
					{/*
					 * While the TV is closed, opening it is what the Organizer needs to do next, so
					 * it becomes the main button. Its label keeps the main button's bolder width in
					 * either look, so the buttons beside it stay put as the TV opens or closes.
					 */}
					<a
						href={makeDisplayPath(import.meta.env.BASE_URL)}
						target="cribbage-display"
						className={`grid text-center ${isTvOpen ? quietButtons.plain : mainHeaderButton}`}
					>
						<span className="col-start-1 row-start-1">Open TV display</span>
						<span
							aria-hidden
							className={`invisible col-start-1 row-start-1 ${mainHeaderButtonWeight}`}
						>
							Open TV display
						</span>
					</a>
					{/*
					 * The TV Theme is the Tournament's, so a pick is saved with the Tournament.
					 */}
					<ThemeMenu
						choice={themeChoice}
						laptopTheme={laptopTheme}
						onChoose={themeStore.save}
						tvTheme={findTvThemeToday(tournament)}
						onChooseTvTheme={(tvTheme) => apply(pickTvTheme(tournament, tvTheme))}
					/>
				</nav>
			</header>
			<StepBar phase={tournament.phase} />
			<ConfirmDialog
				ref={newTournamentDialog}
				message="Start a new Tournament? Every Player, Board and the Draw will be cleared."
				confirmLabel="Start a new Tournament"
				isDestructive
				onConfirm={startNewTournament}
			/>
			{tournament.phase === 'registration' && (
				<Registration key={newTournaments} tournament={tournament} apply={apply} />
			)}
			{tournament.phase === 'houseRules' && (
				<HouseRules tournament={tournament} apply={apply} random={session.random} />
			)}
			{tournament.phase !== 'registration' && tournament.phase !== 'houseRules' && (
				<Draw tournament={tournament} apply={apply} />
			)}
		</main>
	);
};
