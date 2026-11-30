// @vitest-environment jsdom
import '@testing-library/jest-dom/vitest';
import { cleanup, screen, within } from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';
import { showHouseRules, type Tournament } from '../tournament';
import { expectOk, registerPlayers } from '../tournament/testSetup';
import { HouseRules } from './HouseRules';
import {
	answerDialog,
	clickButton,
	getRefusalIn,
	readHouseRulesShown,
	showPanel,
} from './organizerTestHelpers';

afterEach(() => {
	cleanup();
	localStorage.clear();
});

// A Tournament with the named Players registered, gone on to the House Rules step.
const setUpHouseRules = (...names: readonly string[]): Tournament => {
	const registered = registerPlayers(...names);
	return expectOk(showHouseRules(registered));
};

/*
 * Each House Rule card's tag, in order: "ON THE TV" for those shown, "NEXT" for
 * the next, '' for the rest.
 */
const listHouseRuleTags = () => {
	const houseRulesList = within(screen.getByRole('list', { name: 'House Rules' }));
	return houseRulesList
		.getAllByRole('listitem')
		.map((card) => /(ON THE TV|NEXT)$/.exec(card.textContent)?.[1] ?? '');
};

// The House Rules step's main button, which shows the next House Rule on the TV.
const findShowRuleButton = () =>
	screen.getByRole('button', { name: /^Show rule \d on the TV$|^Every rule is on the TV$/ });

describe('the House Rules panel', () => {
	it('shows why the Draw is refused, beside Make the Draw', async () => {
		const { user } = showPanel(HouseRules, setUpHouseRules('Dave K.', 'Big Dave'));

		await clickButton(user, 'Make the Draw');
		await answerDialog(user, 'Make the Draw');

		expect(getRefusalIn('Make the Draw')).toHaveTextContent(
			'The Draw needs at least one Board.',
		);
	});

	it('shows the House Rules one at a time with Show rule N, hides the latest with Back, and shows every one with Show all', async () => {
		const { user } = showPanel(HouseRules, setUpHouseRules());
		expect(screen.getByRole('button', { name: 'Back' })).toBeDisabled();

		await clickButton(user, 'Show rule 1 on the TV');
		await clickButton(user, 'Show rule 2 on the TV');
		expect(readHouseRulesShown()).toBe('2 of 4 on the TV');
		await clickButton(user, 'Back');
		expect(readHouseRulesShown()).toBe('1 of 4 on the TV');
		await clickButton(user, 'Back');
		expect(readHouseRulesShown()).toBe('0 of 4 on the TV');
		expect(screen.getByRole('button', { name: 'Back' })).toBeDisabled();

		await clickButton(user, 'Show all');
		expect(readHouseRulesShown()).toBe('4 of 4 on the TV');
		expect(findShowRuleButton()).toHaveAccessibleName('Every rule is on the TV');
		expect(findShowRuleButton()).toBeDisabled();
		expect(screen.getByRole('button', { name: 'Show all' })).toBeDisabled();
		expect(screen.getByRole('button', { name: 'Back' })).toBeEnabled();
		await clickButton(user, 'Back');
		expect(readHouseRulesShown()).toBe('3 of 4 on the TV');
		expect(findShowRuleButton()).toHaveAccessibleName('Show rule 4 on the TV');
		expect(findShowRuleButton()).toBeEnabled();
	});

	it('tags the House Rules on the TV and the next one, and leaves the rest untagged', async () => {
		const { user } = showPanel(HouseRules, setUpHouseRules());
		expect(listHouseRuleTags()).toEqual(['NEXT', '', '', '']);

		await clickButton(user, 'Show rule 1 on the TV');
		await clickButton(user, 'Show rule 2 on the TV');
		expect(listHouseRuleTags()).toEqual(['ON THE TV', 'ON THE TV', 'NEXT', '']);

		await clickButton(user, 'Show all');
		expect(listHouseRuleTags()).toEqual(['ON THE TV', 'ON THE TV', 'ON THE TV', 'ON THE TV']);
	});

	it('warns beside Make the Draw that registration closes once the Draw is made', () => {
		showPanel(HouseRules, setUpHouseRules());

		expect(screen.getByRole('region', { name: 'Make the Draw' })).toHaveTextContent(
			'Registration closes: no Player can be added, renamed or removed afterwards.',
		);
	});
});
