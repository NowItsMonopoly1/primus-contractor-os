// src/app/settings/team/page.tsx

import { getCurrentUser } from "@/src/lib/auth";
import { ensureTeamForUser, listMembers } from "@/src/lib/team";
import TeamInviteForm from "@/src/components/settings/TeamInviteForm";
import TeamMembersList from "@/src/components/settings/TeamMembersList";
import Link from "next/link";

export const dynamic = "force-dynamic";

export default async function TeamSettingsPage() {
  const user = await getCurrentUser();
  if (!user) {
    return (
      <main className="min-h-screen bg-[#0D1117] text-white px-8 py-10">
        <div className="bg-red-900/20 border border-red-600 rounded-lg p-6 text-center">
          <p className="text-sm text-red-400">You must be signed in to view team settings.</p>
        </div>
      </main>
    );
  }

  const team = await ensureTeamForUser(user);
  const members = await listMembers(team.id);

  return (
    <main className="min-h-screen bg-[#0D1117] text-white px-6 md:px-10 py-8">
      {/* Top Bar Navigation */}
      <div className="mb-6 pb-4 border-b border-zinc-800">
        <div className="flex items-center justify-between">
          <Link
            href="/"
            className="text-xl font-bold text-[#FF3366]"
            style={{ fontFamily: "Neue Machina, sans-serif" }}
          >
            PRIMUS INSIGHTS
          </Link>
          <div className="flex items-center gap-4">
            <Link href="/pro" className="text-xs text-zinc-400 hover:text-white transition">
              Pro Terminal
            </Link>
            <Link href="/settings" className="text-xs text-zinc-400 hover:text-white transition">
              Settings
            </Link>
          </div>
        </div>
      </div>

      <header className="mb-8">
        <h1 className="text-xl md:text-2xl font-semibold tracking-tight">Team Settings</h1>
        <p className="text-xs md:text-sm text-zinc-400 mt-1 max-w-xl">
          Share Primus Pro access with your desk. Invite analysts and viewers while keeping full
          control as the team owner.
        </p>
      </header>

      <section className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Invite Form */}
        <div className="lg:col-span-1 bg-black border border-red-700/60 rounded-xl p-4 space-y-3">
          <h2 className="text-sm font-semibold text-red-300 uppercase tracking-wide">
            Invite team member
          </h2>
          <TeamInviteForm teamId={team.id} />
        </div>

        {/* Members List */}
        <div className="lg:col-span-2 bg-black border border-red-700/60 rounded-xl p-4 space-y-3">
          <h2 className="text-sm font-semibold text-red-300 uppercase tracking-wide">
            Team members
          </h2>
          <TeamMembersList members={members} />
        </div>
      </section>

      {/* Team Info */}
      <section className="mt-6 bg-zinc-950/70 border border-zinc-800 rounded-lg p-4 space-y-2">
        <h3 className="text-xs font-semibold text-zinc-300 uppercase tracking-wide">
          Team Information
        </h3>
        <div className="grid grid-cols-2 gap-4 text-xs">
          <div>
            <div className="text-zinc-500">Team ID</div>
            <div className="font-mono text-zinc-200">{team.id}</div>
          </div>
          <div>
            <div className="text-zinc-500">Team Name</div>
            <div className="text-zinc-200">{team.name}</div>
          </div>
        </div>
      </section>
    </main>
  );
}
