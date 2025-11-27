// src/components/settings/ApiKeyManager.tsx
"use client";

import { useState } from "react";
import { Copy, Check, Key } from "lucide-react";

export default function ApiKeyManager() {
  const [apiKey, setApiKey] = useState<string | null>(null);
  const [status, setStatus] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  async function handleCreate() {
    setStatus("Creating...");
    try {
      const res = await fetch("/api/auth/api-keys/create", { method: "POST" });
      const json = await res.json();
      if (!res.ok) {
        setStatus(json.error ?? "Failed to create key");
        return;
      }
      setApiKey(json.apiKey);
      setStatus("✓ API key created. Copy it now – it will not be shown again.");
    } catch (err) {
      setStatus("Network error. Please try again.");
    }
  }

  async function handleCopy() {
    if (!apiKey) return;
    await navigator.clipboard.writeText(apiKey);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={handleCreate}
          className="inline-flex items-center gap-2 px-4 py-2 text-xs font-medium text-red-300 border border-red-600/70 rounded-lg hover:bg-red-700/20 transition-colors"
        >
          <Key size={14} />
          Generate New API Key
        </button>
      </div>

      {status && (
        <div className="text-xs text-zinc-400 bg-zinc-950/70 border border-zinc-800 rounded-lg p-3">
          {status}
        </div>
      )}

      {apiKey && (
        <div className="bg-black border border-red-700/60 rounded-lg p-4 space-y-3">
          <div className="flex items-center justify-between gap-4">
            <div className="text-xs font-semibold text-red-400 uppercase tracking-wide">
              Your API Key
            </div>
            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex items-center gap-1.5 px-2 py-1 text-[10px] font-medium text-zinc-400 hover:text-white border border-zinc-700 rounded transition-colors"
            >
              {copied ? (
                <>
                  <Check size={12} className="text-emerald-400" />
                  Copied
                </>
              ) : (
                <>
                  <Copy size={12} />
                  Copy
                </>
              )}
            </button>
          </div>

          <div className="bg-zinc-950 border border-zinc-800 rounded p-3 font-mono text-xs text-zinc-200 break-all select-all">
            {apiKey}
          </div>

          <div className="text-[11px] text-zinc-500 space-y-1">
            <p>
              <strong>Usage:</strong> Include this key in the <code className="bg-zinc-900 px-1 rounded">x-api-key</code> header when calling Primus APIs.
            </p>
            <p className="text-amber-400">
              ⚠️ Store this key securely. It will not be shown again.
            </p>
          </div>

          <div className="bg-zinc-900/50 border border-zinc-800 rounded p-3 text-[10px] font-mono text-zinc-400">
            <div className="text-zinc-500 mb-1"># Example cURL request:</div>
            <code>
              curl -H "x-api-key: {apiKey.slice(0, 20)}..." \<br />
              &nbsp;&nbsp;https://primusinsights.com/api/smart-money
            </code>
          </div>
        </div>
      )}
    </div>
  );
}
