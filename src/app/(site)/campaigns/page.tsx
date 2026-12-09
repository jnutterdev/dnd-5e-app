import PageHeader from "@/components/page-header";
import CampaignCard from "@/components/campaigncard";
import { campaign, sessions } from "@/lib/campaign";

export default function CampaignsPage() {
    return (
        <div className="flex flex-col flex-1">
            <PageHeader
                title="Chronicles & Campaigns"
                subtitle="The worlds, quests, and sagas forged at Emberfall Keep."
                backHref="/"
                backLabel="Home"
            />

            <main className="max-w-[1100px] mx-auto px-6 sm:px-10 py-12 w-full space-y-6">
                <CampaignCard
                    title={campaign.title}
                    status={campaign.status}
                    tagline={campaign.tagline}
                    sessionCount={sessions.length}
                    system={campaign.system}
                    coverImage={campaign.cover}
                    href="/campaigns"
                />
            </main>
        </div>
    );
}
