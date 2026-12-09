export type CharacterStatus = "active" | "inactive" | "fallen";

export interface Character {
    name: string;
    player: string;
    race: string;
    characterClass: string;
    level: number;
    status: CharacterStatus;
    portrait?: string;
}

// Alphabetize by last name when there is one, otherwise the single name.
function sortKey(name: string): string {
    const parts = name.trim().split(/\s+/);
    return (parts.length > 1 ? parts[parts.length - 1] : parts[0]).toLowerCase();
}

// Source of truth: emberfallkeep/src/content/characters. Campaign: "A Veil of Secrecy".
const rosterData: Character[] = [
    {
        name: "Harlan Stone",
        player: "John",
        race: "Human",
        characterClass: "Druid",
        level: 3,
        status: "active",
        portrait: "/images/fellowship/harlan-stone.webp",
    },
    {
        name: "Ricea Rhonie",
        player: "Blaine",
        race: "Human",
        characterClass: "Ranger",
        level: 3,
        status: "active",
        portrait: "/images/fellowship/ricea-rhonie.webp",
    },
    {
        name: "Jamrick Fizzlebang",
        player: "Josh",
        race: "Halfling",
        characterClass: "Artificer",
        level: 3,
        status: "active",
        portrait: "/images/fellowship/jamrick-fizzlebang.webp",
    },
    {
        name: "Mays",
        player: "Kim",
        race: "Tiefling",
        characterClass: "Rogue",
        level: 3,
        status: "active",
        portrait: "/images/fellowship/mays.webp",
    },
    {
        name: "Pierre Devereux",
        player: "Guy",
        race: "Human",
        characterClass: "Pugilist",
        level: 3,
        status: "active",
        portrait: "/images/fellowship/pierre-devereux.webp",
    },
    {
        name: "Cassian Brightward",
        player: "Tristan",
        race: "Half-Elf",
        characterClass: "Paladin",
        level: 3,
        status: "active",
        // No portrait art yet — card falls back to the placeholder icon.
    },
    {
        name: "Clover",
        player: "Dee",
        race: "Tabaxi",
        characterClass: "Bard",
        level: 3,
        status: "inactive",
        portrait: "/images/fellowship/clover.webp",
    },
];

export const roster: Character[] = [...rosterData].sort((a, b) =>
    sortKey(a.name).localeCompare(sortKey(b.name)),
);

export const activeRoster = roster.filter((c) => c.status === "active");
export const inactiveRoster = roster.filter((c) => c.status !== "active");
