import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
    title: "Privacy Policy — Emberfall Keep",
};

export default function PrivacyPage() {
    return (
        <main className="max-w-[720px] mx-auto px-6 sm:px-10 py-16 w-full">
            <h1 className="font-['Cinzel_Decorative',serif] text-3xl sm:text-4xl font-bold text-[#ddd4b0] tracking-wide mb-2">
                Privacy Policy
            </h1>
            <p className="font-['Cinzel'] text-[10px] tracking-[0.15em] uppercase text-[#807868] mb-10">
                Last updated: December 2026
            </p>

            <div className="space-y-8 font-['IM_Fell_English',serif] text-[#b8b098] leading-relaxed text-base">
                <section>
                    <h2 className="font-['Cinzel'] text-sm tracking-[0.12em] uppercase text-[#ddd4b0] mb-3">
                        1. What This Is
                    </h2>
                    <p>
                        Emberfall Keep is a private campaign tracker for a small, invited group of players. This policy explains what information we collect and how we use it.
                    </p>
                </section>

                <section>
                    <h2 className="font-['Cinzel'] text-sm tracking-[0.12em] uppercase text-[#ddd4b0] mb-3">
                        2. Information We Collect from Discord
                    </h2>
                    <p className="mb-3">
                        Sign-in is handled via Discord OAuth. When you sign in, Discord shares the following with us and we store it in our database:
                    </p>
                    <ul className="list-none space-y-1.5 pl-4 border-l border-[#4a4845]">
                        <li>Your Discord display name</li>
                        <li>Your Discord account email address</li>
                        <li>Your Discord avatar URL</li>
                        <li>Your Discord user ID</li>
                        <li>OAuth access and refresh tokens (used to maintain your sign-in)</li>
                    </ul>
                    <p className="mt-3">
                        We do not receive your Discord password, payment information, or any messages.
                    </p>
                </section>

                <section>
                    <h2 className="font-['Cinzel'] text-sm tracking-[0.12em] uppercase text-[#ddd4b0] mb-3">
                        3. Session Cookies
                    </h2>
                    <p>
                        When you sign in, we set a session cookie to keep you authenticated. This cookie is short-lived and stored only in your browser. We also use a brief cookie cache (up to 5 minutes) to reduce unnecessary database lookups. No third-party tracking or advertising cookies are used.
                    </p>
                </section>

                <section>
                    <h2 className="font-['Cinzel'] text-sm tracking-[0.12em] uppercase text-[#ddd4b0] mb-3">
                        4. How We Use Your Information
                    </h2>
                    <p>
                        Your information is used only to authenticate you and display your name and avatar within the platform. We do not sell, share, or use your data for advertising or analytics purposes.
                    </p>
                </section>

                <section>
                    <h2 className="font-['Cinzel'] text-sm tracking-[0.12em] uppercase text-[#ddd4b0] mb-3">
                        5. Data Storage
                    </h2>
                    <p>
                        Your data is stored in a PostgreSQL database hosted on{" "}
                        <a
                            href="https://neon.tech"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-[#6898a8] hover:text-[#a0c0c8] transition-colors"
                        >
                            Neon
                        </a>{" "}
                        (AWS us-east-1). We do not retain data beyond what is needed to operate the platform.
                    </p>
                </section>

                <section>
                    <h2 className="font-['Cinzel'] text-sm tracking-[0.12em] uppercase text-[#ddd4b0] mb-3">
                        6. Deleting Your Data
                    </h2>
                    <p>
                        To have your account and associated data removed, reach out via Discord. We will delete your record from the database within a reasonable time.
                    </p>
                </section>

                <section>
                    <h2 className="font-['Cinzel'] text-sm tracking-[0.12em] uppercase text-[#ddd4b0] mb-3">
                        7. Changes
                    </h2>
                    <p>
                        This policy may be updated from time to time. Continued use of the platform after changes constitutes acceptance of the updated policy.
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
                        <Link href="/terms" className="text-[#6898a8] hover:text-[#a0c0c8] transition-colors">
                            Terms of Service
                        </Link>
                        .
                    </p>
                </div>
            </div>
        </main>
    );
}
