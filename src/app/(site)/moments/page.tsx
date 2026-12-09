import PageHeader from "@/components/page-header";
import MomentsGallery from "@/components/moments-gallery";
import { sessions } from "@/lib/campaign";

export const metadata = {
    title: "Moments — Emberfall Keep",
    description: "Scenes and snapshots from the A Veil of Secrecy campaign.",
};

export default function MomentsPage() {
    // Newest session first.
    const ordered = [...sessions].reverse();

    return (
        <div className="flex flex-col flex-1">
            <PageHeader
                title="Moments"
                subtitle="Scenes and snapshots from the road through Sigil."
                backHref="/"
                backLabel="Home"
            />

            <main className="max-w-[1100px] mx-auto px-6 sm:px-10 py-12 w-full space-y-14">
                {ordered.map((session) => {
                    const formattedDate = new Date(session.date).toLocaleDateString(
                        "en-GB",
                        {
                            day: "numeric",
                            month: "long",
                            year: "numeric",
                            timeZone: "UTC",
                        },
                    );

                    return (
                        <section key={session.number}>
                            <div className="flex items-baseline gap-3 mb-5">
                                <span className="font-['Cinzel_Decorative',serif] text-xl sm:text-2xl text-[#807868] leading-none">
                                    {String(session.number).padStart(2, "0")}
                                </span>
                                <div>
                                    <h2 className="font-['Cinzel'] text-lg sm:text-xl font-semibold text-[#ddd4b0] tracking-wide m-0">
                                        {session.title}
                                    </h2>
                                    <span className="font-['Cinzel'] text-[9px] tracking-[0.15em] uppercase text-[#9a8c7e]">
                                        {formattedDate}
                                    </span>
                                </div>
                            </div>
                            <MomentsGallery moments={session.moments} variant="grid" />
                        </section>
                    );
                })}
            </main>
        </div>
    );
}
