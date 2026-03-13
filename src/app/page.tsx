import PageAgentPanel from "@/components/PageAgentPanel";
import SampleUI from "@/components/SampleUI";

export default function Home() {
  return (
    <div className="min-h-screen bg-slate-50 px-4 py-8 sm:px-8">
      <header className="mx-auto max-w-5xl mb-8">
        <div className="flex items-center gap-3 mb-2">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-indigo-600 text-white text-sm font-bold">
            PA
          </div>
          <h1 className="text-2xl font-bold text-slate-900 tracking-tight">
            Page Agent Demo
          </h1>
        </div>
        <p className="text-slate-500 text-sm leading-relaxed max-w-2xl">
          自然言語でWebアプリを操作できるAIエージェントのデモです。
          下の旅行予約アプリに対して「沖縄のリゾートを探して予約」のような指示を出すだけで、
          検索・フィルタ・フォーム入力をAIが自動実行します。
        </p>
      </header>

      <main className="mx-auto max-w-5xl space-y-6">
        <PageAgentPanel />

        <div>
          <h2 className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-4 px-1">
            操作対象: 旅行予約アプリ
          </h2>
          <SampleUI />
        </div>
      </main>
    </div>
  );
}
