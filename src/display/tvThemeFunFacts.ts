/*
 * Each TV Theme's own Fun Facts, which join the general ones (`funFacts.ts`) while it is the TV
 * Theme. They keep the same ground rules: kind, no he, she, him, her, his or hers, nothing about
 * looks, age, money, relationships or how much anyone drinks, and nothing that reads aloud in a
 * busy bar as a joke at a Player's expense. Each names no Players, one in {A}, or two in {A} and
 * {B}. As many as fit the theme without feeling like a stretch.
 */
import type { TvTheme } from '../tournament';

export const christmasFunFacts: readonly string[] = [
	'Fifteen two, fifteen four, and a partridge in a pear tree.',
	'Santa plays cribbage too. Everyone on the nice list gets dealt a five.',
	'The reindeer tried cribbage once, but the one with the red nose kept lighting up the crib.',
	'Tonight’s Draw has been checked twice, just like a certain list.',
	'Every five in the deck is hoping to be unwrapped in the crib this year.',
	'Snowmen make terrible cribbage players. They melt under pressure.',
	'At the North Pole, a double run is known as a sleigh ride.',
	'Cribbage pegs are the only thing in the house nobody has tried hanging on the tree.',
	'Somewhere, a gingerbread cribbage board is losing a game to a hungry elf.',
	'A perfect 29 hand on Christmas Eve is said to make every tree light in the room twinkle.',
	'Cribbage boards make excellent gifts. They never need batteries.',
	'Tinsel has never once improved a cribbage hand, though it has been tried.',
	'The elves’ cribbage league counts its hands in jingles: fifteen jingle two, fifteen jingle four.',
	'{A} is on the nice list this year, mostly for counting every hand out loud so clearly.',
	'Santa asked {A} for cribbage tips this year. The reindeer are still practicing.',
	'{A} and {B} are leaving a cribbage board out for Santa tonight, just in case.',
];

export const newYearFunFacts: readonly string[] = [
	'This year’s resolution for every five in the deck: end up in somebody’s crib.',
	'Fifteen two, fifteen four, and a happy new year to the board.',
	'The countdown on the TV is practice. The real one is at midnight.',
	'A double run at midnight is said to bring a year of good cuts.',
	'Cribbage boards don’t make resolutions. They just keep going round.',
	'The most popular resolution among cribbage players is to finally count the crib first.',
	'The new year is like a fresh deck: shuffled, uncut and full of fifteens.',
	'At the stroke of midnight, every jack in the deck checks if it is nobs.',
	'Out with the old deck, in with the new. The old one has earned its rest.',
	'This year’s cards were shuffled on the first of January, and they still feel brand new.',
	'Party hats have not been shown to improve a cribbage hand, but they have been tried.',
	'{A} has resolved to count every hand out loud this year, slowly and with feeling.',
	'{A} rang in the year with a fifteen two, which is the correct way to do it.',
	'{A} and {B} have agreed this is the year of the 29 hand. The deck has not been consulted.',
];

export const valentinesFunFacts: readonly string[] = [
	'Roses are red, the board is wood, fifteen two, fifteen four, and the crib looks good.',
	'The hearts in every deck have been looking forward to tonight all year.',
	'The five of hearts is the most loved card in cribbage, and it knows it.',
	'A flush of hearts in the crib is the closest a cribbage player gets to a valentine.',
	'The queen of hearts has asked to be kept tonight. The crib has other plans.',
	'Every card in the hearts suit is wearing its best pips tonight.',
	'Cribbage players don’t send cards. They deal them.',
	'A pair is two points. A pair of hearts is two points with feeling.',
	'Cupid tried cribbage once, but kept aiming for the skunk line.',
	'Tonight, the cribbage boards are wearing a little extra polish.',
	'There are 13 hearts in every deck, and tonight each one is on its best behaviour.',
	'{A} sent the five of hearts a valentine this year. It was very well received.',
	'{A} loves a good fifteen two more than anyone in the room, and that’s saying something.',
	'{A} and {B} both say the five of hearts is their favourite card. The other fives are hurt.',
];

export const stPatricksFunFacts: readonly string[] = [
	'A four-leaf clover in the crib is worth exactly nothing, but it feels lucky.',
	'At the end of every rainbow is a pot of fives.',
	'Leprechauns play cribbage too. They always cut a jack.',
	'Clovers and clubs are cousins, so tonight the clubs are feeling especially lucky.',
	'A shamrock has three leaves, and a run of three is worth three. Coincidence, surely.',
	'Tonight every card is wearing a little green, even the red ones.',
	'Legend says a leprechaun once hid a 29 hand under a rainbow. Nobody has found it yet.',
	'A card table’s felt is green, so tonight every deck feels right at home.',
	'The jack of clubs is the closest thing in the deck to a shamrock, and it is very proud.',
	'Saint Patrick is said to have driven the snakes from Ireland, but never the muggins.',
	'Four of a kind is twelve points, and as lucky as four leaves on a clover.',
	'{A} found a four-leaf clover today. It has been saved for the cut.',
	'{A} has the luck of the draw tonight. The Draw has been told to stay fair.',
	'{A} and {B} are each sure the lucky shamrock is on their side of the board.',
];

export const springFunFacts: readonly string[] = [
	'Spring cleaning tip: the crib is not a place to tidy away your fives.',
	'The robins outside are counting too. Fifteen tweet, fifteen four.',
	'Every spring the cribbage boards are dusted, oiled and told how much they were missed.',
	'April showers bring May flowers, and a good cut brings a double run.',
	'A fresh deck in spring is like a new tulip: full of promise and very easy to bend.',
	'Tulips come in pairs, runs and flushes, which makes them excellent cribbage flowers.',
	'The pegs have been out in the garden all week, practicing their hops.',
	'Spring forward, peg forward. That’s the only clock that matters tonight.',
	'The blossom outside has five petals, which is why it is the cribbage player’s flower.',
	'A robin was seen counting the pips on a five of clubs. It got fifteen.',
	'Nothing says spring like a fresh hand, a sharp cut and a little hope.',
	'{A} planted a five in the crib last spring. It came up fifteen two.',
	'{A} brought spring into the room tonight, and possibly a double run.',
	'{A} and {B} both say the robins outside are rooting for them.',
];

// Each TV Theme's own Fun Facts: Classic adds none.
export const tvThemeFunFacts: Record<TvTheme, readonly string[]> = {
	classic: [],
	newYear: newYearFunFacts,
	valentines: valentinesFunFacts,
	stPatricks: stPatricksFunFacts,
	spring: springFunFacts,
	christmas: christmasFunFacts,
};
