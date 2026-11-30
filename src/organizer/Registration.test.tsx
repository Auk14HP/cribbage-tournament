// @vitest-environment jsdom
import '@testing-library/jest-dom/vitest';
import { cleanup, screen, within } from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';
import { createSeededRandom } from '../seededRandom';
import { expectOk, makeDrawAfterHouseRules, registerPlayers } from '../tournament/testSetup';
import { Draw } from './Draw';
import {
	clickButton,
	getRefusalIn,
	listMatchTiles,
	listPlayerNames,
	readPlayerCount,
	register,
	setBoardCount,
	showPanel,
	typeNumber,
	type User,
} from './organizerTestHelpers';
import { Registration } from './Registration';

afterEach(() => {
	cleanup();
	localStorage.clear();
});

// A Player's cell in the Players grid, the one holding the Rename button that names them.
const findPlayerCell = (name: string) => {
	const playersGrid = within(screen.getByRole('list', { name: 'Players' }));
	const cells = playersGrid.getAllByRole('listitem');
	return cells.find((cell) => within(cell).queryByRole('button', { name: `Rename ${name}` }))!;
};

// Replaces what the renaming Player's name box holds with the keys typed.
const typeNewName = async (user: User, name: string, keys: string) => {
	const newNameBox = screen.getByLabelText(`New name for ${name}`);
	await user.clear(newNameBox);
	await user.type(newNameBox, keys);
};

describe('the Registration panel', () => {
	it('registers a Player, lists them with the running count, and clears the name box', async () => {
		const { user } = showPanel(Registration);

		await register(user, 'Dave K.');
		await register(user, 'Big Dave');

		expect(listPlayerNames()).toEqual(['Dave K.', 'Big Dave']);
		expect(readPlayerCount()).toBe('2 Players registered');
		expect(screen.getByLabelText('Player name')).toHaveValue('');
	});

	it('shows the reason when a name is refused, and keeps what was typed', async () => {
		const { user } = showPanel(Registration, registerPlayers('Big Dave'));

		await register(user, 'Big Dave');

		expect(getRefusalIn('Players')).toHaveTextContent(
			'There is already a Player called "Big Dave".',
		);
		expect(screen.getByLabelText('Player name')).toHaveValue('Big Dave');
		expect(listPlayerNames()).toEqual(['Big Dave']);
	});

	it('renames a Player in their own cell, saving on Enter', async () => {
		const { user } = showPanel(Registration, registerPlayers('Dave K', 'Sue'));

		await clickButton(user, 'Rename Dave K');
		await typeNewName(user, 'Dave K', 'Dave K.{Enter}');

		expect(listPlayerNames()).toEqual(['Dave K.', 'Sue']);
		expect(screen.queryByLabelText(/^New name for /)).not.toBeInTheDocument();
	});

	it('saves a new name with the Player’s Save button', async () => {
		const { user } = showPanel(Registration, registerPlayers('Dave K'));

		await clickButton(user, 'Rename Dave K');
		await typeNewName(user, 'Dave K', 'Dave K.');
		await clickButton(user, 'Save new name for Dave K');

		expect(listPlayerNames()).toEqual(['Dave K.']);
	});

	it('cancels a rename on Escape or the Player’s Cancel button, keeping the name', async () => {
		const { user } = showPanel(Registration, registerPlayers('Dave K'));

		await clickButton(user, 'Rename Dave K');
		await typeNewName(user, 'Dave K', 'Davey{Escape}');
		expect(screen.queryByLabelText('New name for Dave K')).not.toBeInTheDocument();
		expect(screen.getByRole('button', { name: 'Rename Dave K' })).toHaveFocus();

		await clickButton(user, 'Rename Dave K');
		await typeNewName(user, 'Dave K', 'Davey');
		await clickButton(user, 'Cancel renaming Dave K');

		expect(listPlayerNames()).toEqual(['Dave K']);
		expect(screen.queryByLabelText('New name for Dave K')).not.toBeInTheDocument();
	});

	it('shows why a rename is refused, keeping the new name to fix', async () => {
		const { user } = showPanel(Registration, registerPlayers('Dave K', 'Sue'));

		await clickButton(user, 'Rename Dave K');
		await typeNewName(user, 'Dave K', 'Sue{Enter}');

		expect(getRefusalIn('Players')).toHaveTextContent(
			'There is already a Player called "Sue".',
		);
		expect(screen.getByLabelText('New name for Dave K')).toHaveValue('Sue');
		await user.keyboard('{Escape}');
		expect(getRefusalIn('Players')).toBeEmptyDOMElement();
	});

	it('removes a Player with their own Remove button', async () => {
		const { user } = showPanel(Registration, registerPlayers('Dave K.', 'Big Dave'));

		await clickButton(user, 'Remove Dave K.');

		expect(listPlayerNames()).toEqual(['Big Dave']);
		expect(readPlayerCount()).toBe('1 Player registered');
	});
});

describe('the Boards', () => {
	it('tags the Player with a Home Board with its number', async () => {
		const { user } = showPanel(Registration, registerPlayers('Dave K.', 'Big Dave'));
		await setBoardCount(user, '4');

		await user.selectOptions(screen.getByLabelText('Board'), '3');
		await user.selectOptions(screen.getByLabelText('Home Board for'), 'Big Dave');

		expect(findPlayerCell('Big Dave')).toHaveTextContent('Home Board 3');
		expect(findPlayerCell('Dave K.')).not.toHaveTextContent('Home Board');
	});

	it('numbers the Boards from 1 up to how many there are, and resumes with them', async () => {
		const { user } = showPanel(Registration);

		await setBoardCount(user, '12');

		expect(screen.getByText('Placards 1 to 12')).toBeInTheDocument();
		cleanup();
		showPanel(Registration);
		expect(screen.getByLabelText('Number of Boards')).toHaveValue('12');
	});

	it('saves the number of Boards only once the Organizer leaves the box or presses Enter', async () => {
		const { user } = showPanel(Registration);

		await user.type(screen.getByLabelText('Number of Boards'), '12');
		expect(screen.queryByText(/^Placards/)).not.toBeInTheDocument();
		await user.tab();
		expect(screen.getByText('Placards 1 to 12')).toBeInTheDocument();

		await typeNumber(user, 'Number of Boards', '15');
		expect(screen.getByText('Placards 1 to 12')).toBeInTheDocument();
		await user.keyboard('{Enter}');
		expect(screen.getByText('Placards 1 to 15')).toBeInTheDocument();
	});

	it('shows why a number of Boards is refused, beside the Boards, once the Organizer is done typing', async () => {
		const { user } = showPanel(Registration);
		await setBoardCount(user, '12');

		await typeNumber(user, 'Number of Boards', '0');
		expect(getRefusalIn('Boards')).toBeEmptyDOMElement();
		await user.tab();

		expect(getRefusalIn('Boards')).toHaveTextContent(
			'The number of Boards is a whole number above zero, like 12.',
		);
		expect(getRefusalIn('Players')).toBeEmptyDOMElement();
		cleanup();
		showPanel(Registration);
		expect(screen.getByText('Placards 1 to 12')).toBeInTheDocument();
	});

	it('gives one Player a Home Board, picked from the Boards, moving it when another Player is picked', async () => {
		const registered = registerPlayers('Dave K.', 'Big Dave', 'Sue', 'Lou');
		const { user } = showPanel(Registration, registered);
		await setBoardCount(user, '4');

		await user.selectOptions(screen.getByLabelText('Board'), '3');
		await user.selectOptions(screen.getByLabelText('Home Board for'), 'Big Dave');
		await user.selectOptions(screen.getByLabelText('Home Board for'), 'Sue');
		cleanup();
		const { session } = showPanel(Registration);
		expect(screen.getByLabelText('Home Board for')).toHaveDisplayValue('Sue');
		expect(screen.getByLabelText('Board')).toHaveDisplayValue('3');

		cleanup();
		const saved = session.store.load()!;
		const random = createSeededRandom(1);
		const drawn = expectOk(makeDrawAfterHouseRules(saved, random));
		showPanel(Draw, drawn);
		const sueTile = listMatchTiles().find((tile) => tile.textContent!.includes('Sue'))!;
		expect(sueTile).toHaveTextContent(/^Board 3/);
	});

	it('shows why a Home Board is refused, beside the Boards, and takes it away on Nobody', async () => {
		const { user } = showPanel(Registration, registerPlayers('Dave K.'));
		await setBoardCount(user, '1');

		await user.selectOptions(screen.getByLabelText('Home Board for'), 'Dave K.');

		expect(getRefusalIn('Boards')).toHaveTextContent(
			'A Player can’t have a Home Board when there is only one Board.',
		);
		await setBoardCount(user, '2');
		await user.selectOptions(screen.getByLabelText('Home Board for'), 'Dave K.');
		expect(getRefusalIn('Boards')).toBeEmptyDOMElement();
		await user.selectOptions(screen.getByLabelText('Home Board for'), 'Nobody');
		cleanup();
		showPanel(Registration);
		expect(screen.getByLabelText('Home Board for')).toHaveDisplayValue('Nobody');
	});
});
