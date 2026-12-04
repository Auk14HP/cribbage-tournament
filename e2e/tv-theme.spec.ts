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
 * own window at once; every TV screen's text reads well in every TV Theme; and the artwork moves
 * only on the TV, and not there when the TV asks for reduced motion.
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

test('moves the artwork gently on the TV, and stills it when the TV asks for reduced motion', async ({
	page: organizer,
}) => {
	await organizer.goto(`/?players=${playerCount}&boards=${firstMatchCount}`);
	await chooseTvTheme(organizer, 'Christmas');
	const tv = await openTv(organizer, tvSizes[0]);
	await expect(findArtwork(tv).first()).toBeVisible();
	expect(await countMovingArtwork(tv), 'artwork moving on the TV').toBeGreaterThan(0);

	await tv.emulateMedia({ reducedMotion: 'reduce' });

	expect(await countMovingArtwork(tv), 'artwork moving under reduced motion').toBe(0);
});

test('shows the artwork still in the TV Display’s thumbnail and the Bracket peek', async ({
	page: organizer,
}) => {
	await startTournament(organizer, { players: playerCount });
	await chooseTvTheme(organizer, 'Christmas');
	const thumbnail = organizer.getByTestId('tv thumbnail');
	await expect(findArtwork(thumbnail).first()).toBeVisible();
	expect(await countMovingArtwork(thumbnail), 'artwork moving in the thumbnail').toBe(0);

	await organizer.getByRole('button', { name: 'Look at the brackets here' }).click();
	const peek = organizer.getByRole('dialog', { name: 'The brackets' });
	await expect(findArtwork(peek).first()).toBeVisible();

	expect(await countMovingArtwork(peek), 'artwork moving in the Bracket peek').toBe(0);
});

/*
 * How far the countdown ring has filled and Oktoberfest's stein has drained, each from 0 to 1, read
 * in one look so neither runs on between them: from the browser's own animations, since jsdom
 * plays none. Undefined for one that isn't animating.
 */
const readRingAndStein = (tv: Page) =>
	tv.evaluate(() => {
		const readProgress = (testId: string) => {
			const element = document.querySelector(`[data-testid="${testId}"]`)!;
			const [animation] = element.getAnimations();
			return animation ? Number(animation.effect!.getComputedTiming().progress) : undefined;
		};
		return {
			ringFill: readProgress('countdown ring filling'),
			steinDrained: readProgress('ring stein beer'),
		};
	});

test('drains Oktoberfest’s stein as the ring fills, from the ring’s own start, and keeps it full under reduced motion', async ({
	page: organizer,
}) => {
	await startTournament(organizer, { players: 6 });
	// 6 Players open 3 first Matches; the Losers Bracket is drawn once all are played.
	await playFirstMatchesWithLosersStaying(organizer, { firstMatchCount: 3 });
	await chooseTvTheme(organizer, 'Oktoberfest');
	const tv = await openTv(organizer, tvSizes[0]);
	// A new time starts the cycle again, so the screen's time is known from here.
	const secondsInput = organizer.getByLabel('Seconds per TV screen');
	await secondsInput.fill('10');
	await secondsInput.press('Enter');
	const halfAScreenMs = 5000;
	await tv.waitForTimeout(halfAScreenMs);

	await tv.reload();
	await expect(tv.getByTestId('ring stein beer')).toBeAttached();

	const { ringFill, steinDrained } = await readRingAndStein(tv);
	// Half drained, give or take the reload's time, and as drained as the ring is full.
	expect(steinDrained).toBeGreaterThan(0.3);
	expect(steinDrained).toBeLessThan(0.7);
	expect(Math.abs(steinDrained! - ringFill!)).toBeLessThan(0.05);

	await tv.emulateMedia({ reducedMotion: 'reduce' });

	expect(
		(await readRingAndStein(tv)).steinDrained,
		'the stein draining under reduced motion',
	).toBeUndefined();
});

// How many slices of a pie the ring motif cuts, one eaten at each sixth of the screen's time.
const pieSliceCount = 6;

/*
 * How far the countdown ring has filled, from 0 to 1, and how many of Thanksgiving's pie slices are
 * still on the plate, and still animating, read in one look so the ring doesn't run on between
 * them.
 */
const readRingAndPie = (tv: Page) =>
	tv.evaluate(() => {
		const ring = document.querySelector('[data-testid="countdown ring filling"]')!;
		const [ringAnimation] = ring.getAnimations();
		const eatenSlices = [...document.querySelectorAll('[data-testid="ring pie slice eaten"]')];
		return {
			ringFill: Number(ringAnimation.effect!.getComputedTiming().progress),
			slicesLeft: eatenSlices.filter((slice) => getComputedStyle(slice).opacity === '0')
				.length,
			slicesEating: eatenSlices.filter((slice) => slice.getAnimations().length > 0).length,
		};
	});

test('eats Thanksgiving’s pie a slice at each sixth of the ring, from the ring’s own start, and leaves it whole under reduced motion', async ({
	page: organizer,
}) => {
	await startTournament(organizer, { players: 6 });
	// 6 Players open 3 first Matches; the Losers Bracket is drawn once all are played.
	await playFirstMatchesWithLosersStaying(organizer, { firstMatchCount: 3 });
	await chooseTvTheme(organizer, 'Thanksgiving');
	const tv = await openTv(organizer, tvSizes[0]);
	// A new time starts the cycle again, so the screen's time is known from here.
	const secondsInput = organizer.getByLabel('Seconds per TV screen');
	await secondsInput.fill('12');
	await secondsInput.press('Enter');
	// Halfway between the second and third slices' times, at 4 and 6 seconds.
	await tv.waitForTimeout(5000);

	await tv.reload();
	await expect(tv.getByTestId('ring pie slice eaten')).toHaveCount(pieSliceCount);

	const { ringFill, slicesLeft } = await readRingAndPie(tv);
	expect(ringFill).toBeGreaterThan(2 / pieSliceCount);
	expect(ringFill).toBeLessThan(3 / pieSliceCount);
	expect(slicesLeft, `slices left with the ring ${ringFill.toFixed(2)} full`).toBe(4);

	await tv.emulateMedia({ reducedMotion: 'reduce' });

	expect(await readRingAndPie(tv)).toMatchObject({
		slicesLeft: pieSliceCount,
		slicesEating: 0,
	});
});
