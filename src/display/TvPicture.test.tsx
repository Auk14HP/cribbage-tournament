// @vitest-environment jsdom
import '@testing-library/jest-dom/vitest';
import { cleanup, render, screen, within } from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';
import { createSeededRandom } from '../seededRandom';
import type { TvScreenOnShow } from '../tournament';
import { startTournament } from '../tournament/testSetup';
import { TvPicture } from './TvPicture';

afterEach(() => {
	cleanup();
});

// A started Tournament, its TV showing the Winners Bracket.
const started = startTournament({ players: 6, boards: 3 });

/*
 * Returns the class lists from a bracket's heading up to the page it is drawn on, outermost last:
 * how the bracket is laid out within the page.
 */
const listClassesUpToPage = (heading: HTMLElement): string[] => {
	const classes: string[] = [];
	let element = heading.parentElement;
	while (element && !element.hasAttribute('data-tv-theme')) {
		classes.push(element.className);
		element = element.parentElement;
	}
	return classes;
};

// Draws the TV picture on the TV, showing the screen given.
const showOnTv = (screenOnShow: TvScreenOnShow) => {
	render(
		<TvPicture
			frame="tv"
			tournament={started}
			screenOnShow={screenOnShow}
			random={createSeededRandom(1)}
		/>,
	);
};

describe('the TV picture', () => {
	it('on the TV, is the main landmark, showing the countdown ring over a screen on Auto', () => {
		showOnTv({ screen: 'winnersBracket', secondsLeft: 10 });

		const page = within(screen.getByRole('main'));
		expect(page.getByRole('heading', { name: 'Winners Bracket' })).toBeInTheDocument();
		expect(screen.getByTestId('countdown ring')).toBeInTheDocument();
	});

	it('as the thumbnail, is a picture named for the screen on show, with no countdown ring', () => {
		render(
			<TvPicture
				frame="thumbnail"
				tournament={started}
				screenOnShow={{ screen: 'winnersBracket', secondsLeft: 10 }}
				className="w-full"
			/>,
		);

		expect(
			screen.getByRole('img', { name: 'The TV showing Winners Bracket' }),
		).toBeInTheDocument();
		expect(screen.queryByRole('heading')).not.toBeInTheDocument();
		expect(screen.queryByRole('main')).not.toBeInTheDocument();
		expect(screen.queryByTestId('countdown ring')).not.toBeInTheDocument();
	});

	it('as the Bracket peek, lays the bracket out within the same clearance as the TV’s', () => {
		showOnTv({ screen: 'winnersBracket' });
		const headingOnTv = screen.getByRole('heading', { name: 'Winners Bracket' });
		const classesOnTv = listClassesUpToPage(headingOnTv);
		cleanup();

		render(
			<TvPicture
				frame="peek"
				tournament={started}
				bracketName="winners"
				className="w-full"
			/>,
		);
		const heading = screen.getByRole('heading', { name: 'Winners Bracket' });

		expect(listClassesUpToPage(heading)).toEqual(classesOnTv);
		expect(screen.queryByTestId('countdown ring')).not.toBeInTheDocument();
	});
});
