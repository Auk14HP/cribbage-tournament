import { describe, expect, it } from 'vitest';
import {
	createTournament,
	findTvTheme,
	listTvThemes,
	pickTvTheme,
	registerPlayer,
	tvThemeNames,
	type Tournament,
} from './index';
import { expectOk } from './testSetup';

const novemberNight = new Date(2026, 10, 9, 19, 30);
const decemberNight = new Date(2026, 11, 17, 19, 30);

// A Tournament whose first Player registered on the night given.
const registerOn = (night: Date) => {
	const blank = createTournament();
	return expectOk(registerPlayer(blank, 'Ron', night));
};

describe('the TV Theme', () => {
	it('is the Tournament’s month’s, from its date, whatever today is', () => {
		const december = registerOn(decemberNight);
		const november = registerOn(novemberNight);

		expect(findTvTheme(december, novemberNight)).toBe('christmas');
		expect(findTvTheme(november, decemberNight)).toBe('thanksgiving');
	});

	it('is New Year in January, Valentine’s in February, St. Patrick’s in March and Spring in April', () => {
		const tvThemesByMonth = [0, 1, 2, 3].map((month) => {
			const tournament = registerOn(new Date(2027, month, 12, 19, 30));
			return findTvTheme(tournament, novemberNight);
		});

		expect(tvThemesByMonth).toEqual(['newYear', 'valentines', 'stPatricks', 'spring']);
	});

	it('is Garden in May, Summer in June, Fourth of July in July and Late Summer in August', () => {
		const tvThemesByMonth = [4, 5, 6, 7].map((month) => {
			const tournament = registerOn(new Date(2027, month, 12, 19, 30));
			return findTvTheme(tournament, novemberNight);
		});

		expect(tvThemesByMonth).toEqual(['garden', 'summer', 'fourthOfJuly', 'lateSummer']);
	});

	it('is Oktoberfest in September, Halloween in October and Thanksgiving in November', () => {
		const tvThemesByMonth = [8, 9, 10].map((month) => {
			const tournament = registerOn(new Date(2027, month, 12, 19, 30));
			return findTvTheme(tournament, decemberNight);
		});

		expect(tvThemesByMonth).toEqual(['oktoberfest', 'halloween', 'thanksgiving']);
	});

	it('lists Classic first, then each month’s in calendar order, for the palette menu', () => {
		expect(listTvThemes().map((tvTheme) => tvThemeNames[tvTheme])).toEqual([
			'Classic',
			'New Year',
			'Valentine’s',
			'St. Patrick’s',
			'Spring',
			'Garden',
			'Summer',
			'Fourth of July',
			'Late Summer',
			'Oktoberfest',
			'Halloween',
			'Thanksgiving',
			'Christmas',
		]);
	});

	it('is today’s month’s before the first Player registers', () => {
		const blank = createTournament();

		expect(findTvTheme(blank, decemberNight)).toBe('christmas');
		expect(findTvTheme(blank, novemberNight)).toBe('thanksgiving');
	});

	it('is the Organizer’s pick once there is one, and the month’s again after Start a new Tournament', () => {
		const december = registerOn(decemberNight);

		const picked = expectOk(pickTvTheme(december, 'classic'));
		expect(findTvTheme(picked, decemberNight)).toBe('classic');
		const pickedBack = expectOk(pickTvTheme(picked, 'christmas'));
		expect(findTvTheme(pickedBack, decemberNight)).toBe('christmas');

		const newTournament = createTournament();
		expect(findTvTheme(newTournament, decemberNight)).toBe('christmas');
	});

	it('is the month’s when the saved pick names a TV Theme this version doesn’t have', () => {
		const december = registerOn(decemberNight);
		const savedByLaterVersion = { ...december, tvTheme: 'easter' } as unknown as Tournament;

		expect(findTvTheme(savedByLaterVersion, decemberNight)).toBe('christmas');
	});

	it('refuses a pick naming no TV Theme', () => {
		const december = registerOn(decemberNight);

		expect(pickTvTheme(december, 'easter')).toEqual({
			ok: false,
			reason: 'There is no TV Theme called easter.',
		});
	});
});
