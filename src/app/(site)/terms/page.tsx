import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
    title: "Terms of Service — Emberfall Keep",
};

export default function TermsPage() {
    return (
        <main className="max-w-[720px] mx-auto px-6 sm:px-10 py-16 w-full">
            <h1 className="font-['Cinzel_Decorative',serif] text-3xl sm:text-4xl font-bold text-[#ddd4b0] tracking-wide mb-2">
                Terms of Service
            </h1>
            <p className="font-['Cinzel'] text-[10px] tracking-[0.15em] uppercase text-[#807868] mb-10">
                Last updated: December 2026
            </p>

            <div className="space-y-8 font-['IM_Fell_English',serif] text-[#b8b098] leading-relaxed text-base">
                <section>
                    <h2 className="font-['Cinzel'] text-sm tracking-[0.12em] uppercase text-[#ddd4b0] mb-3">
                        1. About This Platform
                    </h2>
                    <p>
                        Emberfall Keep is a private, invite-only platform for tracking D&amp;D 5e campaigns, characters, and lore for a specific group of players. Access is not open to the public.
                    </p>
                </section>

                <section>
                    <h2 className="font-['Cinzel'] text-sm tracking-[0.12em] uppercase text-[#ddd4b0] mb-3">
                        2. Access
                    </h2>
                    <p>
                        You may only use Emberfall Keep if you have been invited by an administrator. Sharing access with anyone outside the group is not permitted. Administrators reserve the right to revoke access at any time, with or without notice.
                    </p>
                </section>

                <section>
                    <h2 className="font-['Cinzel'] text-sm tracking-[0.12em] uppercase text-[#ddd4b0] mb-3">
                        3. Acceptable Use
                    </h2>
                    <p>
                        You agree not to attempt to access accounts or data that aren't yours, reverse-engineer the platform, or use it for any purpose other than tracking your campaign.
                    </p>
                </section>

                <section>
                    <h2 className="font-['Cinzel'] text-sm tracking-[0.12em] uppercase text-[#ddd4b0] mb-3">
                        4. Your Content
                    </h2>
                    <p>
                        Characters, notes, and other content you create remain yours. By adding content to the platform you grant the other members of your campaign the right to view it as intended by the platform.
                    </p>
                </section>

                <section>
                    <h2 className="font-['Cinzel'] text-sm tracking-[0.12em] uppercase text-[#ddd4b0] mb-3">
                        5. No Warranty
                    </h2>
                    <p>
                        Emberfall Keep is provided as-is, without warranty of any kind. We make no guarantees about uptime, data retention, or fitness for any particular purpose.
                    </p>
                </section>

                <section>
                    <h2 className="font-['Cinzel'] text-sm tracking-[0.12em] uppercase text-[#ddd4b0] mb-3">
                        6. Changes
                    </h2>
                    <p>
                        These terms may be updated from time to time. Continued use of the platform after changes constitutes acceptance of the updated terms.
                    </p>
                </section>

                <div className="pt-4 border-t border-[#4a4845]/60">
                    <p>
                        Questions?{" "}
                        <a
                            href="https://discord.gg/dTRaBUNY"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-[#6898a8] hover:text-[#a0c0c8] transition-colors"
                        >
                            Find us on Discord
                        </a>{" "}
                        or see our{" "}
                        <Link href="/privacy" className="text-[#6898a8] hover:text-[#a0c0c8] transition-colors">
                            Privacy Policy
                        </Link>
                        .
                    </p>
                </div>
            </div>
        </main>
    );
}
