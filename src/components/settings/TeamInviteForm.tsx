// src/components/settings/TeamInviteForm.tsx
"use client";

import { useState } from "react";
import { UserPlus } from "lucide-react";

type Props = { teamId: string };

export default function TeamInviteForm({ teamId }: Props) {
  const [email, setEmail] = useState("");
  const [role, setRole] = useState<"analyst" | "viewer">("analyst");
  const [status, setStatus] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatus("Inviting...");

    try {
      const res = await fetch("/api/team/invite", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ teamId, email, role }),
      });

      const json = await res.json();

      if (!res.ok) {
        setStatus(json.error ?? "Failed to invite.");
        return;
      }

      setStatus(`✓ ${email} invited as ${role}.`);
      setEmail("");

      // Refresh the page to show new member
      setTimeout(() => window.location.reload(), 1500);
    } catch (err) {
      setStatus("Network error. Please try again.");
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-3 text-xs text-zinc-300">
      <div className="space-y-1">
        <label className="block text-[11px] text-zinc-400">Email Address</label>
        <input
          type="email"
          className="w-full bg-zinc-950 border border-zinc-700 rounded px-3 py-2 text-xs text-zinc-200 placeholder-zinc-600 focus:border-red-600/70 focus:outline-none transition"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="trader@fund.com"
          required
        />
      </div>

      <div className="space-y-1">
        <label className="block text-[11px] text-zinc-400">Role</label>
        <select
          className="w-full bg-zinc-950 border border-zinc-700 rounded px-3 py-2 text-xs text-zinc-200 focus:border-red-600/70 focus:outline-none transition"
          value={role}
          onChange={(e) => setRole(e.target.value as any)}
        >
          <option value="analyst">Analyst (Full data access)</option>
          <option value="viewer">Viewer (Read-only)</option>
        </select>
        <div className="text-[10px] text-zinc-500 mt-1">
          {role === "analyst"
            ? "Can view and export all data, manage API keys"
            : "Can only view data, no exports or API access"}
        </div>
      </div>

      <button
        type="submit"
        className="inline-flex items-center gap-2 px-4 py-2 text-xs font-medium text-red-300 border border-red-600/70 rounded-lg hover:bg-red-700/20 transition-colors w-full justify-center"
      >
        <UserPlus size={14} />
        Send Invitation
      </button>

      {status && (
        <div className="text-[11px] text-zinc-400 bg-zinc-950/70 border border-zinc-800 rounded p-2">
          {status}
        </div>
      )}
    </form>
  );
}
