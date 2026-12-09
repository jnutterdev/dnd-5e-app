import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

type UserWithRole = {
  id: string;
  role: "USER" | "ADMIN";
  name: string;
  email: string;
  image: string | null;
};

export async function getCurrentUser(): Promise<UserWithRole | null> {
  const session = await auth.api.getSession({ headers: await headers() });
  return (session?.user as UserWithRole) ?? null;
}

export async function requireUser(): Promise<UserWithRole> {
  const user = await getCurrentUser();
  if (!user) {
    redirect("/sign-in");
  }
  return user;
}

export async function requireAdmin(): Promise<UserWithRole> {
  const user = await requireUser();
  if (user.role !== "ADMIN") {
    throw new Error("Forbidden");
  }
  return user;
}

export async function isCampaignDm(
  userId: string,
  campaignId: string,
): Promise<boolean> {
  const campaign = await prisma.campaign.findFirst({
    where: { id: campaignId, dmId: userId, deletedAt: null },
    select: { id: true },
  });
  return campaign !== null;
}

export async function isCampaignMember(
  userId: string,
  campaignId: string,
): Promise<boolean> {
  const membership = await prisma.campaignMember.findFirst({
    where: { campaignId, userId, deletedAt: null },
    select: { id: true },
  });
  return membership !== null;
}

// --- character ---

export async function canCreateCharacter(
  actorId: string,
  targetUserId: string,
): Promise<boolean> {
  if (actorId === targetUserId) return true;
  const actor = await getCurrentUser();
  return actor?.role === "ADMIN";
}

export async function canEditCharacter(
  actorId: string,
  characterOwnerId: string,
  campaignId: string | null,
): Promise<boolean> {
  if (actorId === characterOwnerId) return true;
  const actor = await getCurrentUser();
  if (actor?.role === "ADMIN") return true;
  if (campaignId) return isCampaignDm(actorId, campaignId);
  return false;
}

export async function canSetCharacterRetired(
  actorId: string,
  characterOwnerId: string,
  campaignId: string | null,
): Promise<boolean> {
  return canEditCharacter(actorId, characterOwnerId, campaignId);
}

export async function canSetCharacterDead(
  actorId: string,
  campaignId: string | null,
): Promise<boolean> {
  const actor = await getCurrentUser();
  if (actor?.role === "ADMIN") return true;
  if (campaignId) return isCampaignDm(actorId, campaignId);
  return false;
}

export async function canDeleteCharacter(
  actorId: string,
  campaignId: string | null,
): Promise<boolean> {
  return canSetCharacterDead(actorId, campaignId);
}

// --- campaign ---

export async function canCreateCampaign(actorId: string): Promise<boolean> {
  const actor = await getCurrentUser();
  return actor?.id === actorId && actor.role === "ADMIN";
}

export async function canEditCampaign(
  actorId: string,
  campaignId: string,
): Promise<boolean> {
  const actor = await getCurrentUser();
  if (actor?.role === "ADMIN") return true;
  return isCampaignDm(actorId, campaignId);
}

// join via invite code — any signed-in user
export async function canJoinCampaign(): Promise<boolean> {
  const user = await getCurrentUser();
  return user !== null;
}

// --- game sessions ---

export async function canManageGameSessions(
  actorId: string,
  campaignId: string,
): Promise<boolean> {
  return canEditCampaign(actorId, campaignId);
}

// --- notes ---

export async function canReadPlayerNotes(
  actorId: string,
  campaignId: string,
): Promise<boolean> {
  const actor = await getCurrentUser();
  if (actor?.role === "ADMIN") return true;
  if (await isCampaignDm(actorId, campaignId)) return true;
  return isCampaignMember(actorId, campaignId);
}

export async function canReadDmNotes(
  actorId: string,
  campaignId: string,
): Promise<boolean> {
  const actor = await getCurrentUser();
  if (actor?.role === "ADMIN") return true;
  return isCampaignDm(actorId, campaignId);
}

export async function canWriteNote(
  actorId: string,
  campaignId: string,
  noteAuthorId: string,
  isDmOnly: boolean,
): Promise<boolean> {
  const actor = await getCurrentUser();
  if (actor?.role === "ADMIN") return true;
  if (await isCampaignDm(actorId, campaignId)) return true;
  if (isDmOnly) return false;
  if (actorId === noteAuthorId) return true;
  return isCampaignMember(actorId, campaignId);
}

// --- compendium / lore ---

export async function canReadPublishedLore(
  actorId: string,
  campaignId: string,
): Promise<boolean> {
  return canReadPlayerNotes(actorId, campaignId);
}

export async function canManageLore(
  actorId: string,
  campaignId: string,
): Promise<boolean> {
  return canReadDmNotes(actorId, campaignId);
}
