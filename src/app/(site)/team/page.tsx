import { sanityClient } from "@/lib/sanity/client";
import { allTeamMembersQuery, teamIntroQuery } from "@/lib/sanity/queries";
import type { TeamMember, TeamIntro } from "@/lib/sanity/types";
import TeamClient from "@/components/sections/TeamClient";

export const revalidate = 60;

export const metadata = {
  title: "Team — YAS Architecture",
  alternates: { canonical: "https://www.yas-arc.com/team" },
};

export default async function TeamPage() {
  const [teamMembers, teamIntro] = await Promise.all([
    sanityClient.fetch(allTeamMembersQuery) as Promise<TeamMember[]>,
    sanityClient.fetch(teamIntroQuery) as Promise<TeamIntro | null>,
  ]);

  return <TeamClient teamMembers={teamMembers} teamIntro={teamIntro} />;
}
