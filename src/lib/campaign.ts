export interface Moment {
    src: string;
    alt: string;
    sessionNumber: number;
    sessionTitle: string;
}

export interface Session {
    number: number;
    title: string;
    date: string; // ISO
    summary: string;
    party: string[];
    moments: Moment[];
}

// Source of truth: emberfallkeep/src/content/campaigns + sessions.
export const campaign = {
    title: "A Veil of Secrecy",
    status: "Active" as const,
    tagline: "Woke up dead. Ended up in Sigil.",
    system: "D&D 5e",
    setting: "Sigil",
    dungeonMaster: "Keith Gaspard",
    partySize: 6,
    startDate: "2026-03-28",
    lastSession: "2026-07-25",
    cover: "/images/campaigns/a-veil-of-secrecy.webp",
};

interface SessionSeed {
    number: number;
    title: string;
    date: string;
    summary: string;
    party: string[];
    imageCount: number;
}

const seeds: SessionSeed[] = [
    {
        number: 1,
        title: "Terminate the Subjects",
        date: "2026-03-27",
        summary:
            "The fellowship experienced a chaotic and deadly session that ended in a dramatic mass resurrection.",
        party: ["Jamrick Fizzlebang", "Ricea Rhonie", "Harlan Stone", "Pierre Devereux", "Mays"],
        imageCount: 3,
    },
    {
        number: 2,
        title: "Out of the Wombs, Into the Cage",
        date: "2026-04-24",
        summary:
            "The party fought free of the corpse-lab, fled a sword-wielding fiend, and stumbled into the impossible city of Sigil.",
        party: ["Ricea Rhonie", "Harlan Stone", "Pierre Devereux", "Mays"],
        imageCount: 5,
    },
    {
        number: 3,
        title: "Concert Chaos at the Splintered Drum",
        date: "2026-05-29",
        summary:
            "Security work at a Hive concert spiraled into biker gangs, a live bomb, and a shocking reveal when Cinder's helmet came off.",
        party: ["Ricea Rhonie", "Harlan Stone", "Jamrick Fizzlebang", "Pierre Devereux", "Mays"],
        imageCount: 3,
    },
    {
        number: 4,
        title: "The Wrong Chord Home",
        date: "2026-06-26",
        summary:
            "A new bard named Clover joined the party, played a chord that made everyone glow, and the night ended in an ambush on the way home.",
        party: ["Ricea Rhonie", "Harlan Stone", "Jamrick Fizzlebang", "Pierre Devereux", "Mays", "Clover"],
        imageCount: 10,
    },
];

export const sessions: Session[] = seeds.map((s) => ({
    number: s.number,
    title: s.title,
    date: s.date,
    summary: s.summary,
    party: s.party,
    moments: Array.from({ length: s.imageCount }, (_, i) => ({
        src: `/images/moments/session-${s.number}/image${i + 1}.webp`,
        alt: `${s.title} — moment ${i + 1}`,
        sessionNumber: s.number,
        sessionTitle: s.title,
    })),
}));

// Newest sessions first, flattened — handy for a "recent moments" strip.
export const allMoments: Moment[] = [...sessions]
    .reverse()
    .flatMap((s) => s.moments);
