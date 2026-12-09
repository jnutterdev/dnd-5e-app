import PageHeader from "@/components/page-header";
import FellowshipCard from "@/components/fellowshipcard";
import { activeRoster, inactiveRoster } from "@/lib/fellowship";

export default function FellowshipPage() {
    return (
        <div className="flex flex-col flex-1">
            <PageHeader
                title="The Fellowship"
                subtitle="The brave companions, wanderers, and wayward souls of Sigil."
                backHref="/"
                backLabel="Home"
            />

            <main className="max-w-[1100px] mx-auto px-6 sm:px-10 py-12 w-full space-y-12">
                <section>
                    <h2 className="font-['Cinzel_Decorative',serif] text-xl sm:text-2xl font-bold text-[#ddd4b0] tracking-wide mb-6">
                        Active Adventurers ({activeRoster.length})
                    </h2>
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

                {inactiveRoster.length > 0 && (
                    <section className="pt-6 border-t border-[#4a4845]/50">
                        <h2 className="font-['Cinzel_Decorative',serif] text-xl sm:text-2xl font-bold text-[#b8b098] tracking-wide mb-6 flex items-center gap-2">
                            <i className="fa-regular fa-moon text-base"></i> Away From
                            the Table ({inactiveRoster.length})
                        </h2>
                        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
                            {inactiveRoster.map((char) => (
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
                )}
            </main>
        </div>
    );
}
