// Helpers shared by the routes' tests.
import { act, screen, within } from '@testing-library/react';
import { vi } from 'vitest';
import type { OrganizerSession } from './organizer/organizerSession';
import type { Tournament } from './tournament';

/*
 * An element's text as a screen reader reads it: without the parts hidden from it,
 * such as a bracket's badge.
 */
export const readTextAloud = (element: HTMLElement) => {
	const copy = element.cloneNode(true) as HTMLElement;
	copy.querySelectorAll('[aria-hidden="true"]').forEach((hidden) => hidden.remove());
	return copy.textContent;
};

const listWaitingRows = () => {
	const list = within(screen.getByRole('list', { name: 'Waiting for a Board' }));
	return list.getAllByRole('listitem');
};

// Each Match in the Waiting for a Board list, as a screen reader reads it.
export const listWaitingText = () => listWaitingRows().map(readTextAloud);

// The letter on each Waiting for a Board row's bracket badge, in turn.
export const listWaitingBadges = () =>
	listWaitingRows().map((row) => within(row).getByTestId('bracket badge').textContent);

/*
 * Saves the Tournament through the Organizer's session, as the Organizer's window does: Auto's
 * cycle starts again now if the change from the Tournament saved before calls for it.
 */
export const saveTournament = (session: OrganizerSession, tournament: Tournament) => {
	act(() => {
		session.apply({ ok: true, value: tournament });
	});
};

// Moves the fake clock on, as the TV waits between screens.
export const waitSeconds = (seconds: number) => {
	act(() => {
		vi.advanceTimersByTime(seconds * 1000);
	});
};
