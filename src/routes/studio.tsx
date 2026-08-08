import { createFileRoute, Link } from "@tanstack/react-router";
import { useCallback, useMemo, useState } from "react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { Check, Flag, RotateCcw, Target } from "lucide-react";

export const Route = createFileRoute("/studio")({
  component: StudioPage,
});

type QuestId = "q1" | "q2" | "q3" | "q4" | "q5";

const QUESTS: {
  id: QuestId;
  title: string;
  scenario: string;
  options: string[];
  answer: number;
  explain: string;
}[] = [
  {
    id: "q1",
    title: "会话缓存",
    scenario: "需要 userId → Session，高并发读，偶尔写，不要 null 键。",
    options: ["HashMap", "ConcurrentHashMap", "TreeMap", "LinkedList"],
    answer: 1,
    explain: "并发 Map 用 ConcurrentHashMap；禁止 null。",
  },
  {
    id: "q2",
    title: "时间线去重",
    scenario: "推送事件 ID 去重，且要保持第一次出现的顺序输出。",
    options: ["HashSet", "TreeSet", "LinkedHashSet", "PriorityQueue"],
    answer: 2,
    explain: "LinkedHashSet = 去重 + 插入序。",
  },
  {
    id: "q3",
    title: "排行榜 Top-K",
    scenario: "实时维护分数最高的 10 名玩家。",
    options: ["ArrayList 仅", "PriorityQueue 小根堆", "HashSet", "IdentityHashMap"],
    answer: 1,
    explain: "容量 K 的堆是经典 Top-K。",
  },
  {
    id: "q4",
    title: "配置区间",
    scenario: "按版本号键查找「≤ 当前版本」的最近配置。",
    options: ["HashMap", "TreeMap.floorKey", "ArrayDeque", "EnumSet"],
    answer: 1,
    explain: "NavigableMap 范围/邻近查询。",
  },
  {
    id: "q5",
    title: "撤销栈",
    scenario: "编辑器撤销/重做，只要 LIFO。",
    options: ["java.util.Stack", "ArrayDeque", "TreeSet", "Hashtable"],
    answer: 1,
    explain: "用 ArrayDeque 作栈，别用遗留 Stack。",
  },
];

const STORAGE = "java-collections-studio-quests";

function loadDone(): QuestId[] {
  try {
    const raw = localStorage.getItem(STORAGE);
    if (!raw) return [];
    return JSON.parse(raw) as QuestId[];
  } catch {
    return [];
  }
}

function StudioPage() {
  const [done, setDone] = useState<QuestId[]>(() =>
    typeof window !== "undefined" ? loadDone() : [],
  );
  const [picks, setPicks] = useState<Partial<Record<QuestId, number>>>({});
  const [revealed, setRevealed] = useState<Partial<Record<QuestId, boolean>>>({});

  const mark = useCallback((id: QuestId) => {
    setDone((prev) => {
      if (prev.includes(id)) return prev;
      const next = [...prev, id];
      try {
        localStorage.setItem(STORAGE, JSON.stringify(next));
      } catch {
        /* ignore */
      }
      return next;
    });
  }, []);

  const progress = useMemo(
    () => Math.round((done.length / QUESTS.length) * 100),
    [done],
  );

  function submit(id: QuestId) {
    const q = QUESTS.find((x) => x.id === id)!;
    setRevealed((r) => ({ ...r, [id]: true }));
    if (picks[id] === q.answer) mark(id);
  }

  function resetAll() {
    setDone([]);
    setPicks({});
    setRevealed({});
    try {
      localStorage.removeItem(STORAGE);
    } catch {
      /* ignore */
    }
  }

  return (
    <div className="mx-auto max-w-3xl pb-16">
      <header className="mb-6">
        <p className="inline-flex items-center gap-1.5 text-xs font-medium uppercase tracking-wider text-primary">
          <Target className="h-3.5 w-3.5" />
          选型工坊
        </p>
        <h1 className="mt-1 font-display text-2xl font-semibold text-fg sm:text-3xl">
          集合选型闯关
        </h1>
        <p className="mt-2 text-sm leading-relaxed text-muted">
          五道业务场景题。选对集合实现即过关。进度保存在本机。
        </p>
      </header>

      <div className="mb-6 rounded-xl border border-border bg-surface p-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <p className="text-xs text-muted">闯关进度</p>
            <p className="font-display text-2xl font-semibold tabular-nums text-fg">
              {done.length}/{QUESTS.length}
            </p>
          </div>
          <div className="h-2 w-40 overflow-hidden rounded-full bg-surface-3">
            <div className="h-full rounded-full bg-primary" style={{ width: `${progress}%` }} />
          </div>
          <Button size="sm" variant="ghost" onClick={resetAll}>
            <RotateCcw className="h-3.5 w-3.5" />
            重置
          </Button>
        </div>
      </div>

      <ol className="space-y-4">
        {QUESTS.map((q, idx) => {
          const cleared = done.includes(q.id);
          const show = revealed[q.id];
          return (
            <li
              key={q.id}
              className={cn(
                "rounded-xl border bg-surface p-4 sm:p-5",
                cleared ? "border-primary/40" : "border-border",
              )}
            >
              <div className="flex flex-wrap items-start justify-between gap-2">
                <div>
                  <p className="text-[10px] font-medium uppercase tracking-wider text-subtle">
                    关卡 {idx + 1}
                  </p>
                  <h2 className="mt-0.5 font-display text-lg font-semibold text-fg">{q.title}</h2>
                </div>
                {cleared ? (
                  <span className="inline-flex items-center gap-1 rounded-full bg-primary-soft px-2 py-0.5 text-[11px] text-primary">
                    <Check className="h-3 w-3" />
                    已过关
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1 rounded-full bg-surface-3 px-2 py-0.5 text-[11px] text-muted">
                    <Flag className="h-3 w-3" />
                    未过关
                  </span>
                )}
              </div>
              <p className="mt-2 text-sm text-muted">{q.scenario}</p>
              <div className="mt-3 grid gap-2 sm:grid-cols-2">
                {q.options.map((opt, i) => {
                  const selected = picks[q.id] === i;
                  const correct = show && i === q.answer;
                  const wrong = show && selected && i !== q.answer;
                  return (
                    <button
                      key={opt}
                      type="button"
                      onClick={() => setPicks((p) => ({ ...p, [q.id]: i }))}
                      className={cn(
                        "rounded-lg border px-3 py-2.5 text-left text-sm transition-colors",
                        selected && !show && "border-primary bg-primary-soft text-primary",
                        !selected && !show && "border-border bg-surface-2 hover:border-border-strong",
                        correct && "border-primary bg-primary-soft text-primary",
                        wrong && "border-danger bg-danger/10 text-danger",
                        show && !correct && !wrong && "border-border opacity-60",
                      )}
                    >
                      {opt}
                    </button>
                  );
                })}
              </div>
              <div className="mt-3 flex flex-wrap items-center gap-2">
                <Button
                  size="sm"
                  disabled={picks[q.id] === undefined}
                  onClick={() => submit(q.id)}
                >
                  提交
                </Button>
                {show ? <p className="text-xs text-muted">{q.explain}</p> : null}
              </div>
            </li>
          );
        })}
      </ol>

      {done.length === QUESTS.length ? (
        <div className="mt-6 rounded-xl border border-primary/30 bg-primary-soft p-4 text-sm">
          <p className="font-medium text-fg">全部通关！</p>
          <p className="mt-1 text-muted">
            去{" "}
            <Link to="/certificate" className="text-primary no-underline hover:underline">
              结业证明
            </Link>{" "}
            或继续刷{" "}
            <Link to="/lab" className="text-primary no-underline hover:underline">
              练习场
            </Link>
            。
          </p>
        </div>
      ) : null}
    </div>
  );
}
