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

// Source of truth: emberfallkeep/src/content/characters. Campaign: "A Veil of Secrecy".
export const roster: Character[] = [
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
        name: "Clover",
        player: "Dee",
        race: "Tabaxi",
        characterClass: "Bard",
        level: 3,
        status: "inactive",
        portrait: "/images/fellowship/clover.webp",
    },
];

export const activeRoster = roster.filter((c) => c.status === "active");
export const inactiveRoster = roster.filter((c) => c.status !== "active");
