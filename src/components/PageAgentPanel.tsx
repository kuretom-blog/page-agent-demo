"use client";

import { useRef, useState, useCallback, useEffect } from "react";

const presetCommands = [
  {
    label: "条件で絞り込み",
    command: "エリアを「京都・祇園」にして、最低評価を4.5以上に絞り込んで",
    description: "フィルター操作を自然言語で一括実行",
  },
  {
    label: "キーワード検索",
    command: "キーワード欄に「温泉」と入力して検索して",
    description: "検索フィールドへの入力操作",
  },
  {
    label: "予算で絞り込み",
    command: "上限価格を1万円以下に設定して",
    description: "スライダーの操作を言葉で指示",
  },
  {
    label: "ホテルを選択",
    command: "シーサイドリゾート沖縄をクリックして詳細を表示して",
    description: "カード選択→詳細画面への遷移",
  },
  {
    label: "予約フォーム入力",
    command: "予約手続きへ進んで、朝食付きプランを選択して、宿泊者名に山田太郎、メールにtaro@example.comと入力して",
    description: "複数ステップのフォーム入力を一括実行",
  },
  {
    label: "日程変更",
    command: "チェックインを3月25日、チェックアウトを3月28日に変更して",
    description: "日付フィールドの変更操作",
  },
];

export default function PageAgentPanel() {
  const agentRef = useRef<any>(null);
  const logsEndRef = useRef<HTMLDivElement>(null);
  const [apiKey, setApiKey] = useState(
    process.env.NEXT_PUBLIC_LLM_API_KEY ?? ""
  );
  const [baseURL, setBaseURL] = useState(
    process.env.NEXT_PUBLIC_LLM_BASE_URL ?? "https://api.openai.com/v1"
  );
  const [model, setModel] = useState(
    process.env.NEXT_PUBLIC_LLM_MODEL ?? "gpt-4o-mini"
  );
  const [command, setCommand] = useState("");
  const [logs, setLogs] = useState<{ time: string; msg: string; type: "info" | "success" | "error" | "exec" }[]>([]);
  const [running, setRunning] = useState(false);
  const [showSettings, setShowSettings] = useState(false);
  const [showPresets, setShowPresets] = useState(true);

  useEffect(() => {
    logsEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [logs]);

  const addLog = useCallback((msg: string, type: "info" | "success" | "error" | "exec" = "info") => {
    setLogs((prev) => [...prev, { time: new Date().toLocaleTimeString(), msg, type }]);
  }, []);

  const initAgent = useCallback(async () => {
    if (agentRef.current) {
      agentRef.current.dispose();
      agentRef.current = null;
    }

    const { PageAgent } = await import("page-agent");

    const agent = new PageAgent({
      model,
      apiKey,
      baseURL,
      language: "ja" as any,
    });

    agent.addEventListener("activity", ((e: CustomEvent) => {
      const activity = e.detail;
      if (activity.type === "thinking") {
        addLog("thinking...", "info");
      } else if (activity.type === "executing") {
        addLog(`executing: ${activity.tool}`, "exec");
      } else if (activity.type === "executed") {
        addLog(`executed: ${activity.tool} (${activity.duration}ms)`, "success");
      } else if (activity.type === "error") {
        addLog(`error: ${activity.message}`, "error");
      }
    }) as EventListener);

    agentRef.current = agent;
    addLog("Agent initialized", "success");
  }, [model, apiKey, baseURL, addLog]);

  const handleExecute = async (cmd?: string) => {
    const execCommand = cmd || command;
    if (!execCommand.trim()) return;

    if (!agentRef.current) {
      await initAgent();
    }

    setRunning(true);
    if (!cmd) setCommand("");
    addLog(`execute: "${execCommand}"`, "exec");

    try {
      const result = await agentRef.current!.execute(execCommand);
      addLog(
        result.success
          ? `completed: ${result.data}`
          : `failed: ${result.data}`,
        result.success ? "success" : "error"
      );
    } catch (err: any) {
      addLog(`error: ${err.message}`, "error");
    } finally {
      setRunning(false);
    }
  };

  const logColor = {
    info: "text-slate-400",
    success: "text-emerald-400",
    error: "text-red-400",
    exec: "text-sky-400",
  };

  return (
    <section className="rounded-xl border border-slate-200 bg-white shadow-sm overflow-hidden">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-slate-100 px-5 py-3">
        <div className="flex items-center gap-2.5">
          <div className={`h-2.5 w-2.5 rounded-full ${running ? "bg-amber-400 animate-pulse" : "bg-emerald-400"}`} />
          <h2 className="text-sm font-semibold text-slate-800">
            Page Agent Control
          </h2>
          <span className="text-xs text-slate-400">
            {running ? "実行中" : "待機中"}
          </span>
        </div>
        <div className="flex items-center gap-1">
          <button
            onClick={() => { setShowPresets((s) => !s); setShowSettings(false); }}
            className={`text-xs px-2 py-1 rounded transition-colors ${showPresets ? "text-indigo-600 bg-indigo-50" : "text-slate-400 hover:text-slate-600 hover:bg-slate-50"}`}
          >
            コマンド例
          </button>
          <button
            onClick={() => { setShowSettings((s) => !s); setShowPresets(false); }}
            className={`text-xs px-2 py-1 rounded transition-colors ${showSettings ? "text-indigo-600 bg-indigo-50" : "text-slate-400 hover:text-slate-600 hover:bg-slate-50"}`}
          >
            設定
          </button>
        </div>
      </div>

      <div className="p-5 space-y-4">
        {/* Preset Commands */}
        {showPresets && (
          <div className="space-y-2">
            <p className="text-xs text-slate-500">
              クリックで実行 — 普段なら何ステップもかかる操作が、自然言語ひとつで完了します
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {presetCommands.map((preset, i) => (
                <button
                  key={i}
                  onClick={() => handleExecute(preset.command)}
                  disabled={running}
                  className="group text-left rounded-lg border border-slate-150 bg-slate-50/50 px-3 py-2.5 hover:bg-indigo-50 hover:border-indigo-200 disabled:opacity-40 disabled:cursor-not-allowed transition"
                >
                  <div className="flex items-center gap-2 mb-0.5">
                    <span className="text-xs font-semibold text-indigo-600 group-hover:text-indigo-700">
                      {preset.label}
                    </span>
                    <span className="text-[10px] text-slate-400">{preset.description}</span>
                  </div>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    &ldquo;{preset.command}&rdquo;
                  </p>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Collapsible Settings */}
        {showSettings && (
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 p-4 rounded-lg bg-slate-50 border border-slate-100">
            <div>
              <label className="block text-xs font-medium text-slate-600 mb-1.5">
                Model
              </label>
              <input
                type="text"
                value={model}
                onChange={(e) => setModel(e.target.value)}
                className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-800 placeholder:text-slate-300 focus:border-indigo-400 focus:ring-2 focus:ring-indigo-100 focus:outline-none transition"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-600 mb-1.5">
                Base URL
              </label>
              <input
                type="text"
                value={baseURL}
                onChange={(e) => setBaseURL(e.target.value)}
                className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-800 placeholder:text-slate-300 focus:border-indigo-400 focus:ring-2 focus:ring-indigo-100 focus:outline-none transition"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-600 mb-1.5">
                API Key
              </label>
              <input
                type="password"
                value={apiKey}
                onChange={(e) => setApiKey(e.target.value)}
                placeholder="sk-..."
                className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-800 placeholder:text-slate-300 focus:border-indigo-400 focus:ring-2 focus:ring-indigo-100 focus:outline-none transition"
              />
            </div>
          </div>
        )}

        {/* Command input */}
        <div className="flex gap-2">
          <div className="relative flex-1">
            <input
              type="text"
              value={command}
              onChange={(e) => setCommand(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && !running && handleExecute()}
              placeholder='自由入力: 例「沖縄のリゾートを探して、朝食付きで予約して」'
              className="w-full rounded-lg border border-slate-200 bg-white pl-4 pr-4 py-2.5 text-sm text-slate-800 placeholder:text-slate-400 focus:border-indigo-400 focus:ring-2 focus:ring-indigo-100 focus:outline-none transition"
            />
          </div>
          <button
            onClick={() => handleExecute()}
            disabled={running || !command.trim()}
            className="rounded-lg bg-indigo-600 px-5 py-2.5 text-sm font-medium text-white shadow-sm hover:bg-indigo-700 focus:ring-2 focus:ring-indigo-200 focus:outline-none disabled:opacity-40 disabled:cursor-not-allowed transition"
          >
            {running ? "実行中..." : "実行"}
          </button>
          <button
            onClick={() => {
              agentRef.current?.stop();
              setRunning(false);
              addLog("stopped", "info");
            }}
            disabled={!running}
            className="rounded-lg border border-slate-200 px-4 py-2.5 text-sm text-slate-600 hover:bg-slate-50 focus:ring-2 focus:ring-slate-200 focus:outline-none disabled:opacity-40 disabled:cursor-not-allowed transition"
          >
            停止
          </button>
        </div>

        {/* Logs */}
        <div className="rounded-lg bg-slate-900 p-4 h-44 overflow-y-auto font-mono text-xs leading-relaxed">
          {logs.length === 0 ? (
            <p className="text-slate-600 select-none">
              ログがここに表示されます...
            </p>
          ) : (
            logs.map((log, i) => (
              <div key={i} className="flex gap-2">
                <span className="text-slate-600 shrink-0">{log.time}</span>
                <span className={logColor[log.type]}>{log.msg}</span>
              </div>
            ))
          )}
          <div ref={logsEndRef} />
        </div>
      </div>
    </section>
  );
}
