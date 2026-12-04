import { expect, type Page } from '@playwright/test';
import {
	confirmDrawFromHouseRules,
	openTv,
	parkCycleOn,
	playFirstMatchesWithLosersStaying,
	playToFinal,
	showHouseRules,
	startTournament,
	test,
	tvSizes,
} from './setUpTournament';
import { expectInsideTvSafeArea } from './tvSafeArea';
import {
	chooseTvTheme,
	countMovingArtwork,
	expectArtworkClearOfText,
	expectTvTextReadable,
	findArtwork,
	tvThemeMenuNames,
} from './tvTheme';

/*
 * The TV Theme in a real browser: picking one in the Organizer's palette menu changes the TV in its
 * own window at once; every TV screen's text reads well in every TV Theme; and every TV Theme's
 * artwork moves only on the TV, and not there when the TV asks for reduced motion.
 */

// The field the walk through every TV screen plays: enough for a Losers Bracket, quick to play out.
const playerCount = 8;
const firstMatchCount = playerCount / 2;

const narrowerTv = tvSizes[1];

// The TV's screen, which carries the TV Theme it is drawn in.
const findTvScreen = (tv: Page) => tv.getByRole('main');

test('changes the TV at once when the Organizer picks a TV Theme', async ({ page: organizer }) => {
	await organizer.goto(`/?players=${playerCount}&boards=${firstMatchCount}`);
	const tv = await openTv(organizer, tvSizes[0]);

	await chooseTvTheme(organizer, 'Christmas');
	await expect(findTvScreen(tv)).toHaveAttribute('data-tv-theme', 'christmas');

	await chooseTvTheme(organizer, 'Classic');
	await expect(findTvScreen(tv)).toHaveAttribute('data-tv-theme', 'classic');
	await expect(findTvScreen(tv)).toHaveCSS('background-color', 'rgb(0, 0, 0)');
});

/*
 * Checks a TV screen in the TV Theme given reads well: its text at 7:1 or 4.5:1, everything
 * inside the safe area, and the TV Theme's artwork, if it has any, clear of every line of
 * text and the countdown ring.
 */
const expectScreenDrawnWell = async (tv: Page, tvThemeName: string, moment: string) => {
	await expectTvTextReadable(tv, moment);
	await expectInsideTvSafeArea(tv);
	if (tvThemeName !== 'Classic') {
		await expectArtworkClearOfText(tv);
	}
};

/*
 * Every TV Theme, on every TV screen: each draws its own colours and artwork, so each is
 * walked. On the narrower TV, where the artwork has least room beside the text. The layout
 * that every TV Theme with a border shares is measured at its fullest fields in
 * tv-safe-area.spec.ts and bracket-layout.spec.ts.
 */
for (const tvThemeName of tvThemeMenuNames) {
	test(`draws every TV screen well in ${tvThemeName}: text at 7:1 or 4.5:1, artwork clear of it, all inside the safe area`, async ({
		page: organizer,
	}) => {
		/*
		 * Playing to the champions and parking the cycle on each screen takes longer than
		 * a test's usual 30 seconds.
		 */
		test.setTimeout(120_000);
		await organizer.goto(`/?players=${playerCount}&boards=${firstMatchCount}`);
		await chooseTvTheme(organizer, tvThemeName);
		const tv = await openTv(organizer, narrowerTv);
		/*
		 * The Fun Fact fades in at the start of its time, so the screen is measured
		 * once it is fully shown.
		 */
		await expect(tv.getByText(/^Fun fact: /)).toHaveCSS('opacity', '1');
		await expectScreenDrawnWell(tv, tvThemeName, 'Tonight’s Players');

		await showHouseRules(organizer);
		await organizer.getByRole('button', { name: 'Show all' }).click();
		await tv.getByRole('heading', { name: 'House Rules' }).waitFor();
		await expectScreenDrawnWell(tv, tvThemeName, 'House Rules, every one shown');

		await confirmDrawFromHouseRules(organizer);
		await tv.getByRole('heading', { name: 'Tonight’s Draw' }).waitFor();
		await expectScreenDrawnWell(tv, tvThemeName, 'Tonight’s Draw');

		await organizer.getByRole('button', { name: 'Start', exact: true }).click();
		await tv.getByRole('heading', { name: 'Winners Bracket' }).waitFor();
		await expectScreenDrawnWell(tv, tvThemeName, 'Winners Bracket');

		await playFirstMatchesWithLosersStaying(organizer, { firstMatchCount });
		await parkCycleOn(organizer, tv, 'Losers Bracket');
		await expectScreenDrawnWell(tv, tvThemeName, 'Losers Bracket');

		await playToFinal(organizer);
		await parkCycleOn(organizer, tv, 'Tonight’s Champions');
		await expectScreenDrawnWell(tv, tvThemeName, 'Tonight’s Champions');
		await parkCycleOn(organizer, tv, 'Winners Bracket');
		await expectScreenDrawnWell(tv, tvThemeName, 'Winners Bracket, its champion found');
	});
}

// Every TV Theme with artwork, by the name the menu shows.
const artworkTvThemeMenuNames = tvThemeMenuNames.filter((tvThemeName) => tvThemeName !== 'Classic');

test('moves the artwork gently on the TV', async ({ page: organizer }) => {
	await organizer.goto(`/?players=${playerCount}&boards=${firstMatchCount}`);
	await chooseTvTheme(organizer, 'Christmas');
	const tv = await openTv(organizer, tvSizes[0]);
	await expect(findArtwork(tv).first()).toBeVisible();

	expect(await countMovingArtwork(tv), 'artwork moving on the TV').toBeGreaterThan(0);
});

/*
 * Every TV Theme's artwork, whatever moves in it (a twinkle, a flicker, a bat's flap or a leaf's
 * drift), stills on a TV asking for reduced motion, and in the TV Display's thumbnail and the
 * Bracket peek. Each is looked at on the Winners Bracket, once the Tournament has started, where
 * its border, title motifs and ring are all drawn.
 */
for (const tvThemeName of artworkTvThemeMenuNames) {
	test(`stills ${tvThemeName}’s artwork under reduced motion, in the thumbnail and in the Bracket peek`, async ({
		page: organizer,
	}) => {
		await startTournament(organizer, { players: playerCount });
		await chooseTvTheme(organizer, tvThemeName);
		const tv = await openTv(organizer, tvSizes[0]);
		await tv.emulateMedia({ reducedMotion: 'reduce' });
		await expect(findArtwork(tv).first()).toBeVisible();
		expect(await countMovingArtwork(tv), 'artwork moving under reduced motion').toBe(0);

		const thumbnail = organizer.getByTestId('tv thumbnail');
		await expect(findArtwork(thumbnail).first()).toBeVisible();
		expect(await countMovingArtwork(thumbnail), 'artwork moving in the thumbnail').toBe(0);

		await organizer.getByRole('button', { name: 'Look at the brackets here' }).click();
		const peek = organizer.getByRole('dialog', { name: 'The brackets' });
		await expect(findArtwork(peek).first()).toBeVisible();
		expect(await countMovingArtwork(peek), 'artwork moving in the Bracket peek').toBe(0);
	});
}

/*
 * Opens the TV in the TV Theme given, on a screen of the seconds given that started the given
 * milliseconds ago, reloaded then, as a TV switched on mid-screen is: the Losers Bracket drawn, so
 * Auto cycles with its countdown ring, and a new time set, which starts the cycle again, so the
 * screen's time is known from there.
 */
const openTvReloadedMidScreen = async (
	organizer: Page,
	{ tvThemeName, seconds, msIn }: { tvThemeName: string; seconds: number; msIn: number },
) => {
	await startTournament(organizer, { players: 6 });
	// 6 Players open 3 first Matches; the Losers Bracket is drawn once all are played.
	await playFirstMatchesWithLosersStaying(organizer, { firstMatchCount: 3 });
	await chooseTvTheme(organizer, tvThemeName);
	const tv = await openTv(organizer, tvSizes[0]);
	const secondsInput = organizer.getByLabel('Seconds per TV screen');
	await secondsInput.fill(String(seconds));
	await secondsInput.press('Enter');
	await tv.waitForTimeout(msIn);
	await tv.reload();
	return tv;
};

/*
 * Reads, in one look so the ring doesn't run on between them, how far the countdown ring has
 * filled, from 0 to 1, and the ring's motif: how far Oktoberfest's stein has drained, from 0 to 1,
 * or undefined while it isn't draining; and how many of Thanksgiving's pie slices are still on the
 * plate, and how many are timed to be eaten. Each is read from the browser's own animations and
 * styles, since jsdom plays none.
 */
const readRingAndMotif = (tv: Page) =>
	tv.evaluate(() => {
		const readProgress = (element: Element | null) => {
			const [animation] = element?.getAnimations() ?? [];
			return animation ? Number(animation.effect!.getComputedTiming().progress) : undefined;
		};
		const eatenSlices = [...document.querySelectorAll('[data-testid="ring pie slice eaten"]')];
		return {
			ringFill: readProgress(
				document.querySelector('[data-testid="countdown ring filling"]'),
			)!,
			steinDrained: readProgress(document.querySelector('[data-testid="ring stein beer"]')),
			slicesLeft: eatenSlices.filter((slice) => getComputedStyle(slice).opacity === '0')
				.length,
			slicesEating: eatenSlices.filter((slice) => slice.getAnimations().length > 0).length,
		};
	});

test('drains Oktoberfest’s stein as the ring fills, from the ring’s own start, and keeps it full under reduced motion', async ({
	page: organizer,
}) => {
	const tv = await openTvReloadedMidScreen(organizer, {
		tvThemeName: 'Oktoberfest',
		seconds: 10,
		msIn: 5000,
	});
	await expect(tv.getByTestId('ring stein beer')).toBeAttached();

	const { ringFill, steinDrained } = await readRingAndMotif(tv);
	// Half drained, give or take the reload's time, and as drained as the ring is full.
	expect(steinDrained).toBeGreaterThan(0.3);
	expect(steinDrained).toBeLessThan(0.7);
	expect(Math.abs(steinDrained! - ringFill)).toBeLessThan(0.05);

	await tv.emulateMedia({ reducedMotion: 'reduce' });

	expect(
		(await readRingAndMotif(tv)).steinDrained,
		'the stein draining under reduced motion',
	).toBeUndefined();
});

// How many slices of a pie the ring motif cuts, one eaten at each sixth of the screen's time.
const pieSliceCount = 6;

test('eats Thanksgiving’s pie a slice at each sixth of the ring, from the ring’s own start, and leaves it whole under reduced motion', async ({
	page: organizer,
}) => {
	// Halfway between the second and third slices' times, at 4 and 6 seconds of 12.
	const tv = await openTvReloadedMidScreen(organizer, {
		tvThemeName: 'Thanksgiving',
		seconds: 12,
		msIn: 5000,
	});
	await expect(tv.getByTestId('ring pie slice eaten')).toHaveCount(pieSliceCount);

	const { ringFill, slicesLeft } = await readRingAndMotif(tv);
	expect(ringFill).toBeGreaterThan(2 / pieSliceCount);
	expect(ringFill).toBeLessThan(3 / pieSliceCount);
	expect(slicesLeft, `slices left with the ring ${ringFill.toFixed(2)} full`).toBe(4);

	await tv.emulateMedia({ reducedMotion: 'reduce' });

	expect(await readRingAndMotif(tv)).toMatchObject({
		slicesLeft: pieSliceCount,
		slicesEating: 0,
	});
});
