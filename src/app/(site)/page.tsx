import Link from "next/link";
import Hero from "@/components/hero";
import CampaignCard from "@/components/campaigncard";
import FellowshipCard from "@/components/fellowshipcard";
import SessionEntry from "@/components/session-entry";
import MomentsGallery from "@/components/moments-gallery";
import { activeRoster } from "@/lib/fellowship";
import { campaign, sessions, allMoments } from "@/lib/campaign";

const recentSessions = [...sessions].reverse().slice(0, 3);
const recentMoments = allMoments.slice(0, 9);

const lastPlayed = new Date(campaign.lastSession).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
});

export default function Home() {
    return (
        <div className="flex flex-col flex-1">
            {/* Hero Header */}
            <Hero />

            {/* Main Content Area */}
            <main className="max-w-[1100px] mx-auto px-6 sm:px-10 py-16 w-full space-y-16">
                {/* Campaign Spotlight */}
                <section>
                    <div className="flex items-center justify-between mb-6">
                        <h2 className="font-['Cinzel_Decorative',serif] text-2xl sm:text-3xl font-bold text-[#ddd4b0] tracking-wide m-0">
                            Active Campaign
                        </h2>
                        <Link
                            href="/campaigns"
                            className="font-['Cinzel'] text-[10px] tracking-[0.15em] uppercase text-[#6898a8] hover:text-[#a0c0c8] transition-colors"
                        >
                            All Campaigns &rarr;
                        </Link>
                    </div>
                    <CampaignCard
                        title={campaign.title}
                        status={campaign.status}
                        tagline={campaign.tagline}
                        sessionCount={sessions.length}
                        system={campaign.system}
                        coverImage={campaign.cover}
                        href="/campaigns"
                    />
                </section>

                {/* The Fellowship */}
                <section>
                    <div className="flex items-center justify-between mb-6">
                        <h2 className="font-['Cinzel_Decorative',serif] text-2xl sm:text-3xl font-bold text-[#ddd4b0] tracking-wide m-0">
                            The Fellowship
                        </h2>
                        <Link
                            href="/fellowship"
                            className="font-['Cinzel'] text-[10px] tracking-[0.15em] uppercase text-[#6898a8] hover:text-[#a0c0c8] transition-colors"
                        >
                            View Roster &rarr;
                        </Link>
                    </div>
                    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
                        {activeRoster.map((char) => (
                            <FellowshipCard
                                key={char.name}
                                name={char.name}
                                player={char.player}
                                characterClass={char.characterClass}
                                level={char.level}
                                race={char.race}
                                status={char.status}
                                portrait={char.portrait}
                                href="/fellowship"
                            />
                        ))}
                    </div>
                </section>

                {/* Recent Moments */}
                <section>
                    <div className="flex items-center justify-between mb-6">
                        <h2 className="font-['Cinzel_Decorative',serif] text-2xl sm:text-3xl font-bold text-[#ddd4b0] tracking-wide m-0">
                            Recent Moments
                        </h2>
                        <Link
                            href="/moments"
                            className="font-['Cinzel'] text-[10px] tracking-[0.15em] uppercase text-[#6898a8] hover:text-[#a0c0c8] transition-colors"
                        >
                            All Moments &rarr;
                        </Link>
                    </div>
                    <MomentsGallery moments={recentMoments} variant="carousel" />
                </section>

                {/* Chronicles / Recent Sessions */}
                <section>
                    <div className="flex items-center justify-between mb-6">
                        <h2 className="font-['Cinzel_Decorative',serif] text-2xl sm:text-3xl font-bold text-[#ddd4b0] tracking-wide m-0">
                            Recent Chronicles
                        </h2>
                        <span className="font-['Cinzel'] text-[10px] tracking-[0.15em] uppercase text-[#9a8c7e]">
                            Last Played {lastPlayed}
                        </span>
                    </div>
                    <div className="border border-[#4a4845] rounded-xs overflow-hidden shadow-xl">
                        {recentSessions.map((session) => (
                            <SessionEntry
                                key={session.number}
                                sessionNumber={session.number}
                                title={session.title}
                                date={session.date}
                                summary={session.summary}
                                partyPresent={session.party.map(
                                    (name) => name.split(" ")[0],
                                )}
                                href="/campaigns"
                            />
                        ))}
                    </div>
                </section>
            </main>
        </div>
    );
}
