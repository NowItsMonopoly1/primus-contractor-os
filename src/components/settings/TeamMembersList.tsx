// src/components/settings/TeamMembersList.tsx
"use client";

import { Crown, User, Eye, Trash2 } from "lucide-react";

type TeamMember = {
  teamId: string;
  email: string;
  role: "owner" | "analyst" | "viewer";
};

type Props = { members: TeamMember[] };

export default function TeamMembersList({ members }: Props) {
  if (!members.length) {
    return (
      <div className="text-xs text-zinc-500 bg-zinc-950/50 border border-zinc-800 rounded p-4 text-center">
        No team members yet. Invite colleagues to share Primus Pro access.
      </div>
    );
  }

  return (
    <div className="space-y-2 text-xs">
      {members.map((m) => (
        <div
          key={m.email}
          className="flex items-center justify-between bg-zinc-950/70 border border-zinc-800 rounded-lg px-4 py-3 hover:border-zinc-700 transition"
        >
          <div className="flex items-center gap-3">
            {/* Role Icon */}
            <div className="flex-shrink-0">
              {m.role === "owner" && (
                <div className="p-2 bg-amber-500/20 border border-amber-600/50 rounded">
                  <Crown size={14} className="text-amber-400" />
                </div>
              )}
              {m.role === "analyst" && (
                <div className="p-2 bg-cyan-500/20 border border-cyan-600/50 rounded">
                  <User size={14} className="text-[--cyan]" />
                </div>
              )}
              {m.role === "viewer" && (
                <div className="p-2 bg-zinc-700/20 border border-zinc-600/50 rounded">
                  <Eye size={14} className="text-zinc-400" />
                </div>
              )}
            </div>

            {/* Member Info */}
            <div>
              <div className="text-zinc-100 font-medium">{m.email}</div>
              <div className="text-[10px] text-zinc-500 uppercase tracking-wide mt-0.5">
                {m.role}
                {m.role === "owner" && " • Full control"}
                {m.role === "analyst" && " • Full data access"}
                {m.role === "viewer" && " • Read-only"}
              </div>
            </div>
          </div>

          {/* Actions */}
          {m.role !== "owner" && (
            <button
              type="button"
              onClick={() => handleRemove(m.teamId, m.email)}
              className="p-2 text-zinc-500 hover:text-red-400 hover:bg-red-900/20 rounded transition"
              title="Remove member"
            >
              <Trash2 size={14} />
            </button>
          )}
        </div>
      ))}
    </div>
  );
}

async function handleRemove(teamId: string, email: string) {
  if (!confirm(`Remove ${email} from team?`)) return;

  try {
    const res = await fetch("/api/team/remove", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ teamId, email }),
    });

    if (!res.ok) {
      const json = await res.json();
      alert(json.error ?? "Failed to remove member");
      return;
    }

    window.location.reload();
  } catch (err) {
    alert("Network error. Please try again.");
  }
}
