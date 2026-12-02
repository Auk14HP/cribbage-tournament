import { describe, expect, it } from 'vitest';
import { funFacts } from './funFacts';
import { tvThemeFunFacts } from './tvThemeFunFacts';

// Every name slot a Fun Fact holds, such as "{A}", each counted once however often it appears.
const listSlots = (fact: string): string[] => [...new Set(fact.match(/\{[^}]*\}/g) ?? [])];

// Every Fun Fact written: the general ones and every TV Theme's own.
const everyFunFact = [...funFacts, ...Object.values(tvThemeFunFacts).flat()];

describe('the Fun Fact list', () => {
	it('holds at least 150, enough for 30 minutes of registration at one every 12 seconds, each written once', () => {
		expect(funFacts.length).toBeGreaterThanOrEqual(150);
		expect(new Set(everyFunFact).size).toBe(everyFunFact.length);
	});

	it('names no Players, one in {A}, or two in {A} and {B}', () => {
		const validSlots = [[], ['{A}'], ['{A}', '{B}']].map((slots) => slots.join(' '));
		const invalid = everyFunFact.filter((fact) => {
			const slots = listSlots(fact).sort().join(' ');
			return !validSlots.includes(slots);
		});

		expect(invalid).toEqual([]);
	});

	it('never guesses anyone’s gender', () => {
		const gendered = everyFunFact.filter((fact) => /\b(he|she|him|her|his|hers)\b/i.test(fact));

		expect(gendered).toEqual([]);
	});

	it('never says “pegged”', () => {
		expect(everyFunFact.filter((fact) => /pegged/i.test(fact))).toEqual([]);
	});

	it('fits in two lines on the narrower TV the browser tests use, even naming the test Tournament’s longest names', () => {
		const tooLong = everyFunFact.filter((fact) => {
			const line = `Fun fact: ${fact.replaceAll('{A}', 'Frank the Tank').replaceAll('{B}', 'Christopher')}`;
			return line.length > twoLineCharacterBudget;
		});

		expect(tooLong).toEqual([]);
	});
});

/*
 * The most characters a Fun Fact line holds in two lines on the 1258×955 TV the browser tests use.
 * Measured in Chrome on macOS, the shortest line that wraps to three is 152 characters; this leaves
 * room for a wider font on another system. A third line would take room from the names above.
 */
const twoLineCharacterBudget = 140;
