import type { ReactNode } from "react";
import { useMemo, useState } from "react";
import type { DemoKind } from "@/data/lessons";
import { getDemoSource } from "@/data/demo-sources";
import { CodeBlock } from "@/components/CodeBlock";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { Code2, ChevronDown, ChevronUp, RotateCcw } from "lucide-react";

export function InteractiveDemo({
  kind,
  title,
  hint,
}: {
  kind: DemoKind;
  title: string;
  hint?: string;
}) {
  const [collapsed, setCollapsed] = useState(false);
  const [showCode, setShowCode] = useState(true);
  const source = getDemoSource(kind);

  return (
    <section className="overflow-hidden rounded-xl border border-border bg-surface shadow-soft">
      <div className="flex flex-wrap items-start justify-between gap-2 border-b border-border px-4 py-3">
        <div>
          <p className="text-xs font-medium uppercase tracking-wider text-primary">
            交互 Demo · 可视化模拟
          </p>
          <h3 className="mt-0.5 font-display text-base font-semibold text-fg">{title}</h3>
        </div>
        <div className="flex flex-wrap gap-1.5">
          <button
            type="button"
            onClick={() => setShowCode((v) => !v)}
            className="inline-flex items-center gap-1 rounded-full border border-border bg-surface-2 px-2.5 py-1 text-[11px] text-muted hover:text-fg"
          >
            <Code2 className="h-3.5 w-3.5" />
            {showCode ? "藏源码" : "对照源码"}
          </button>
          <button
            type="button"
            onClick={() => setCollapsed((v) => !v)}
            className="inline-flex items-center gap-1 rounded-full border border-border bg-surface-2 px-2.5 py-1 text-[11px] text-muted hover:text-fg"
          >
            {collapsed ? "展开" : "收起"}
            {collapsed ? <ChevronDown className="h-3.5 w-3.5" /> : <ChevronUp className="h-3.5 w-3.5" />}
          </button>
        </div>
      </div>
      {!collapsed ? (
        <div className="p-4 sm:p-5">
          {hint ? <p className="mb-4 text-sm text-muted">{hint}</p> : null}
          <DemoBody kind={kind} />
          {showCode ? (
            <div className="mt-4">
              <CodeBlock code={source.code} title={`对照 Java · ${source.title}`} lang="java" />
            </div>
          ) : null}
          <p className="mt-3 text-xs text-subtle">
            Demo 在浏览器里模拟集合行为，帮助建立直觉；生产环境以 JVM 实现与 JavaDoc 为准。
          </p>
        </div>
      ) : (
        <p className="px-4 py-3 text-sm text-muted">Demo 已收起</p>
      )}
    </section>
  );
}

function DemoBody({ kind }: { kind: DemoKind }) {
  switch (kind) {
    case "hierarchy":
      return <HierarchyDemo />;
    case "arraylist":
    case "list-compare":
      return <ArrayListDemo compare={kind === "list-compare"} />;
    case "linkedlist":
      return <LinkedListDemo />;
    case "iterator":
    case "fail-fast":
      return <FailFastDemo />;
    case "hashset":
    case "linkedhashset":
      return <SetDemo ordered={kind === "linkedhashset"} />;
    case "treeset":
      return <TreeSetDemo />;
    case "hashmap":
    case "linkedhashmap":
      return <HashMapDemo lru={kind === "linkedhashmap"} />;
    case "treemap":
      return <TreeMapDemo />;
    case "queue-deque":
      return <QueueDemo mode="queue" />;
    case "stack-deque":
      return <QueueDemo mode="stack" />;
    case "priorityqueue":
      return <PriorityDemo />;
    case "collections-util":
      return <UtilDemo />;
    case "comparable":
      return <CompareDemo />;
    case "concurrent":
      return <ConcurrentCards />;
    case "choose-collection":
      return <ChooseDemo />;
    case "stream-collect":
      return <StreamDemo />;
    case "complexity":
      return <ComplexityDemo />;
    case "equals-hashcode":
      return <EqualsDemo />;
    case "enum-map":
      return <EnumMapDemo />;
    case "identity-map":
      return <IdentityDemo />;
    default:
      return <p className="text-sm text-muted">Demo: {kind}</p>;
  }
}

function Chip({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex min-w-9 items-center justify-center rounded-md border border-border bg-surface-2 px-2 py-1 font-mono text-xs text-fg",
        className,
      )}
    >
      {children}
    </span>
  );
}

function HierarchyDemo() {
  const [sel, setSel] = useState("List");
  const info: Record<string, string> = {
    Collection: "一组元素的根接口：size / add / remove / iterator…",
    List: "有序可重复 · ArrayList / LinkedList",
    Set: "无重复 · HashSet / TreeSet / LinkedHashSet",
    Queue: "排队 · ArrayDeque / PriorityQueue",
    Map: "键值映射（非 Collection 子接口）· HashMap / TreeMap",
  };
  const nodes = ["Collection", "List", "Set", "Queue", "Map"];
  return (
    <div>
      <div className="flex flex-wrap gap-2">
        {nodes.map((n) => (
          <button
            key={n}
            type="button"
            onClick={() => setSel(n)}
            className={cn(
              "rounded-lg border px-3 py-2 text-sm transition-colors",
              sel === n
                ? "border-primary bg-primary-soft text-primary"
                : "border-border bg-surface-2 text-fg hover:border-border-strong",
            )}
          >
            {n}
          </button>
        ))}
      </div>
      <p className="mt-4 rounded-lg border border-border bg-bg px-3 py-3 text-sm text-muted">
        <span className="font-medium text-fg">{sel}</span> — {info[sel]}
      </p>
    </div>
  );
}

function ArrayListDemo({ compare }: { compare?: boolean }) {
  const [items, setItems] = useState<string[]>(["A", "B", "C"]);
  const [val, setVal] = useState("X");
  const [idx, setIdx] = useState(1);
  const [log, setLog] = useState("就绪");
  const [ops, setOps] = useState(0);

  function addEnd() {
    setItems((xs) => [...xs, val || "?"]);
    setOps((o) => o + 1);
    setLog(`尾部 add("${val}") · 摊还 O(1)`);
  }
  function insertAt() {
    const i = Math.max(0, Math.min(idx, items.length));
    setItems((xs) => {
      const n = [...xs];
      n.splice(i, 0, val || "?");
      return n;
    });
    setOps((o) => o + 1);
    setLog(`insert@${i} · 后续元素后移 O(n)`);
  }
  function removeAt() {
    if (!items.length) return;
    const i = Math.max(0, Math.min(idx, items.length - 1));
    setItems((xs) => xs.filter((_, j) => j !== i));
    setOps((o) => o + 1);
    setLog(`remove@${i} · O(n)`);
  }

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-end gap-2">
        <label className="text-xs text-muted">
          值
          <input
            value={val}
            onChange={(e) => setVal(e.target.value)}
            className="ml-1 h-9 w-20 rounded-md border border-border bg-bg px-2 font-mono text-sm text-fg"
          />
        </label>
        <label className="text-xs text-muted">
          索引
          <input
            type="number"
            value={idx}
            onChange={(e) => setIdx(Number(e.target.value))}
            className="ml-1 h-9 w-16 rounded-md border border-border bg-bg px-2 font-mono text-sm text-fg"
          />
        </label>
        <Button size="sm" onClick={addEnd}>
          add 尾部
        </Button>
        <Button size="sm" variant="secondary" onClick={insertAt}>
          插入索引
        </Button>
        <Button size="sm" variant="outline" onClick={removeAt}>
          删索引
        </Button>
        <Button
          size="sm"
          variant="ghost"
          onClick={() => {
            setItems(["A", "B", "C"]);
            setOps(0);
            setLog("重置");
          }}
        >
          <RotateCcw className="h-3.5 w-3.5" />
        </Button>
      </div>
      <div className="flex flex-wrap gap-1.5">
        {items.map((x, i) => (
          <Chip key={i} className="min-w-12 flex-col gap-0.5 py-1.5">
            <span className="text-[9px] text-subtle">[{i}]</span>
            {x}
          </Chip>
        ))}
        {items.length === 0 ? <span className="text-xs text-muted">空列表</span> : null}
      </div>
      <p className="text-xs text-muted">
        {log}
        {compare ? ` · 操作计数 ${ops}（示意；真实耗时还看 JVM）` : null}
      </p>
    </div>
  );
}

function LinkedListDemo() {
  const [nodes, setNodes] = useState(["H", "M", "T"]);
  return (
    <div className="space-y-3">
      <div className="flex flex-wrap gap-2">
        <Button size="sm" onClick={() => setNodes((n) => ["N", ...n])}>
          addFirst
        </Button>
        <Button size="sm" variant="secondary" onClick={() => setNodes((n) => [...n, "N"])}>
          addLast
        </Button>
        <Button
          size="sm"
          variant="outline"
          onClick={() => setNodes((n) => n.slice(1))}
          disabled={!nodes.length}
        >
          removeFirst
        </Button>
        <Button
          size="sm"
          variant="outline"
          onClick={() => setNodes((n) => n.slice(0, -1))}
          disabled={!nodes.length}
        >
          removeLast
        </Button>
      </div>
      <div className="flex flex-wrap items-center gap-1">
        <span className="text-xs text-subtle">null</span>
        {nodes.map((n, i) => (
          <span key={i} className="inline-flex items-center gap-1">
            <span className="text-subtle">↔</span>
            <Chip className="bg-primary-soft text-primary border-primary/30">{n}</Chip>
          </span>
        ))}
        <span className="text-subtle">↔</span>
        <span className="text-xs text-subtle">null</span>
      </div>
      <p className="text-xs text-muted">双向链表：头尾 O(1)，随机 get(i) 要走 O(n)。</p>
    </div>
  );
}

function FailFastDemo() {
  const [list, setList] = useState(["a", "b", "c", "d"]);
  const [msg, setMsg] = useState<string | null>(null);
  const [ok, setOk] = useState(true);

  function badRemove() {
    setOk(false);
    setMsg("ConcurrentModificationException：for-each 遍历时直接 list.remove");
  }
  function goodRemove() {
    setList((xs) => xs.filter((x) => x !== "b"));
    setOk(true);
    setMsg("OK：removeIf / Iterator.remove 安全删除 b");
  }

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap gap-1.5">
        {list.map((x, i) => (
          <Chip key={i}>{x}</Chip>
        ))}
      </div>
      <div className="flex flex-wrap gap-2">
        <Button size="sm" variant="outline" onClick={badRemove}>
          错误：foreach+remove
        </Button>
        <Button size="sm" onClick={goodRemove}>
          正确：removeIf
        </Button>
        <Button size="sm" variant="ghost" onClick={() => { setList(["a","b","c","d"]); setMsg(null); }}>
          重置
        </Button>
      </div>
      {msg ? (
        <p className={cn("rounded-lg px-3 py-2 text-sm", ok ? "bg-primary-soft text-primary" : "bg-danger/15 text-danger")}>
          {msg}
        </p>
      ) : null}
    </div>
  );
}

function SetDemo({ ordered }: { ordered?: boolean }) {
  const [items, setItems] = useState<string[]>([]);
  const [val, setVal] = useState("java");
  function add() {
    const v = val.trim() || "?";
    setItems((xs) => {
      if (xs.includes(v)) return xs;
      return ordered ? [...xs, v] : [...xs, v].sort(() => Math.random() - 0.5);
    });
  }
  return (
    <div className="space-y-3">
      <div className="flex flex-wrap gap-2">
        <input
          value={val}
          onChange={(e) => setVal(e.target.value)}
          className="h-9 rounded-md border border-border bg-bg px-2 font-mono text-sm text-fg"
        />
        <Button size="sm" onClick={add}>
          add
        </Button>
        <Button size="sm" variant="outline" onClick={() => setItems([])}>
          clear
        </Button>
      </div>
      <div className="flex flex-wrap gap-1.5">
        {items.map((x) => (
          <Chip key={x} className="border-primary/30 bg-primary-soft text-primary">
            {x}
          </Chip>
        ))}
        {!items.length ? <span className="text-xs text-muted">空 Set</span> : null}
      </div>
      <p className="text-xs text-muted">
        {ordered ? "LinkedHashSet：去重且保持插入顺序" : "HashSet：去重；遍历顺序不保证（此处仅示意）"}
      </p>
    </div>
  );
}

function TreeSetDemo() {
  const [vals, setVals] = useState<number[]>([5, 1, 3]);
  const sorted = useMemo(() => [...vals].sort((a, b) => a - b), [vals]);
  return (
    <div className="space-y-3">
      <div className="flex flex-wrap gap-2">
        {[7, 2, 9, 4].map((n) => (
          <Button
            key={n}
            size="sm"
            variant="secondary"
            onClick={() => setVals((xs) => (xs.includes(n) ? xs : [...xs, n]))}
          >
            add {n}
          </Button>
        ))}
        <Button size="sm" variant="ghost" onClick={() => setVals([5, 1, 3])}>
          重置
        </Button>
      </div>
      <div className="flex flex-wrap gap-1.5">
        {sorted.map((n) => (
          <Chip key={n}>{n}</Chip>
        ))}
      </div>
      <p className="text-xs text-muted">TreeSet 始终有序 · 操作 O(log n)</p>
    </div>
  );
}

function HashMapDemo({ lru }: { lru?: boolean }) {
  const [entries, setEntries] = useState<{ k: string; v: string }[]>([
    { k: "Ada", v: "90" },
    { k: "Bob", v: "80" },
  ]);
  const [k, setK] = useState("Cara");
  const [v, setV] = useState("70");
  const cap = 3;

  function put() {
    setEntries((xs) => {
      const rest = xs.filter((e) => e.k !== k);
      let next = [...rest, { k, v }];
      if (lru && next.length > cap) next = next.slice(next.length - cap);
      return next;
    });
  }
  function getKey(key: string) {
    setEntries((xs) => {
      const hit = xs.find((e) => e.k === key);
      if (!hit || !lru) return xs;
      return [...xs.filter((e) => e.k !== key), hit];
    });
  }

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap gap-2">
        <input value={k} onChange={(e) => setK(e.target.value)} placeholder="key" className="h-9 w-24 rounded-md border border-border bg-bg px-2 font-mono text-sm" />
        <input value={v} onChange={(e) => setV(e.target.value)} placeholder="val" className="h-9 w-20 rounded-md border border-border bg-bg px-2 font-mono text-sm" />
        <Button size="sm" onClick={put}>put</Button>
        {lru ? (
          <Button size="sm" variant="secondary" onClick={() => getKey(entries[0]?.k ?? "")}>
            get 最旧键（提权）
          </Button>
        ) : null}
      </div>
      <div className="flex flex-wrap gap-2">
        {entries.map((e) => (
          <button
            key={e.k}
            type="button"
            onClick={() => getKey(e.k)}
            className="rounded-lg border border-border bg-surface-2 px-3 py-2 text-left font-mono text-xs hover:border-primary"
          >
            <span className="text-primary">{e.k}</span>
            <span className="text-muted"> → </span>
            <span className="text-fg">{e.v}</span>
          </button>
        ))}
      </div>
      <p className="text-xs text-muted">
        {lru ? `LRU 示意（容量 ${cap}）：最久未访问在左，淘汰左侧` : "点击条目可模拟 get；HashMap 本身无序"}
      </p>
    </div>
  );
}

function TreeMapDemo() {
  const [m, setM] = useState<Record<number, string>>({ 10: "a", 20: "b", 30: "c" });
  const keys = Object.keys(m).map(Number).sort((a, b) => a - b);
  const [probe, setProbe] = useState(15);
  const ceiling = keys.find((k) => k >= probe);
  return (
    <div className="space-y-3">
      <div className="flex flex-wrap gap-1.5">
        {keys.map((k) => (
          <Chip key={k}>
            {k}:{m[k]}
          </Chip>
        ))}
      </div>
      <label className="flex items-center gap-2 text-xs text-muted">
        ceilingKey(
        <input
          type="number"
          value={probe}
          onChange={(e) => setProbe(Number(e.target.value))}
          className="h-8 w-16 rounded border border-border bg-bg px-1 font-mono text-fg"
        />
        ) = <span className="font-mono text-primary">{ceiling ?? "null"}</span>
      </label>
      <Button size="sm" variant="secondary" onClick={() => setM((x) => ({ ...x, 25: "x" }))}>
        put(25,"x")
      </Button>
    </div>
  );
}

function QueueDemo({ mode }: { mode: "queue" | "stack" }) {
  const [xs, setXs] = useState<string[]>(["a", "b"]);
  const [val, setVal] = useState("c");
  return (
    <div className="space-y-3">
      <div className="flex flex-wrap gap-2">
        <input value={val} onChange={(e) => setVal(e.target.value)} className="h-9 w-20 rounded-md border border-border bg-bg px-2 font-mono text-sm" />
        {mode === "queue" ? (
          <>
            <Button size="sm" onClick={() => setXs((a) => [...a, val])}>offerLast</Button>
            <Button size="sm" variant="outline" onClick={() => setXs((a) => a.slice(1))}>pollFirst</Button>
          </>
        ) : (
          <>
            <Button size="sm" onClick={() => setXs((a) => [val, ...a])}>push</Button>
            <Button size="sm" variant="outline" onClick={() => setXs((a) => a.slice(1))}>pop</Button>
          </>
        )}
      </div>
      <div className="flex items-center gap-2">
        <span className="text-[10px] uppercase text-subtle">{mode === "queue" ? "front" : "top"}</span>
        <div className="flex flex-wrap gap-1.5">
          {xs.map((x, i) => (
            <Chip key={i} className={i === 0 ? "border-primary text-primary" : ""}>
              {x}
            </Chip>
          ))}
        </div>
        <span className="text-[10px] uppercase text-subtle">{mode === "queue" ? "back" : "bottom"}</span>
      </div>
    </div>
  );
}

function PriorityDemo() {
  const [heap, setHeap] = useState<number[]>([1, 3, 5, 4]);
  const sorted = [...heap].sort((a, b) => a - b);
  return (
    <div className="space-y-3">
      <div className="flex flex-wrap gap-2">
        <Button size="sm" onClick={() => setHeap((h) => [...h, Math.floor(Math.random() * 9) + 1])}>
          offer 随机
        </Button>
        <Button
          size="sm"
          variant="outline"
          onClick={() =>
            setHeap((h) => {
              if (!h.length) return h;
              const s = [...h].sort((a, b) => a - b);
              s.shift();
              return s;
            })
          }
        >
          poll 最小
        </Button>
      </div>
      <p className="text-sm text-muted">
        堆顶（peek）= <span className="font-mono text-primary">{sorted[0] ?? "∅"}</span>
      </p>
      <div className="flex flex-wrap gap-1.5">
        {heap.map((n, i) => (
          <Chip key={i}>{n}</Chip>
        ))}
      </div>
      <p className="text-xs text-muted">展示顺序 ≠ 排序序；只有反复 poll 才得到有序序列。</p>
    </div>
  );
}

function UtilDemo() {
  const [xs, setXs] = useState([3, 1, 4, 1, 5]);
  return (
    <div className="space-y-3">
      <div className="flex flex-wrap gap-1.5">
        {xs.map((n, i) => (
          <Chip key={i}>{n}</Chip>
        ))}
      </div>
      <div className="flex flex-wrap gap-2">
        <Button size="sm" onClick={() => setXs((a) => [...a].sort((x, y) => x - y))}>
          sort
        </Button>
        <Button
          size="sm"
          variant="secondary"
          onClick={() => setXs((a) => [...a].sort(() => Math.random() - 0.5))}
        >
          shuffle
        </Button>
        <Button size="sm" variant="outline" onClick={() => setXs((a) => [...a].reverse())}>
          reverse
        </Button>
      </div>
    </div>
  );
}

function CompareDemo() {
  const [mode, setMode] = useState<"score" | "name">("score");
  const players = [
    { name: "Ada", score: 90 },
    { name: "Bob", score: 70 },
    { name: "Cara", score: 95 },
  ];
  const sorted = [...players].sort((a, b) =>
    mode === "score" ? b.score - a.score : a.name.localeCompare(b.name),
  );
  return (
    <div className="space-y-3">
      <div className="flex gap-2">
        <Button size="sm" variant={mode === "score" ? "default" : "secondary"} onClick={() => setMode("score")}>
          按分数
        </Button>
        <Button size="sm" variant={mode === "name" ? "default" : "secondary"} onClick={() => setMode("name")}>
          按名字
        </Button>
      </div>
      <ol className="space-y-1">
        {sorted.map((p) => (
          <li key={p.name} className="rounded-md border border-border bg-surface-2 px-3 py-2 font-mono text-sm">
            {p.name} · {p.score}
          </li>
        ))}
      </ol>
    </div>
  );
}

function ConcurrentCards() {
  const cards = [
    { t: "ConcurrentHashMap", d: "高并发 Map，禁止 null" },
    { t: "CopyOnWriteArrayList", d: "读多写少监听器列表" },
    { t: "BlockingQueue", d: "生产者 / 消费者" },
    { t: "Hashtable/Vector", d: "遗留，新代码别用" },
  ];
  return (
    <div className="grid gap-2 sm:grid-cols-2">
      {cards.map((c) => (
        <div key={c.t} className="rounded-lg border border-border bg-surface-2 px-3 py-3">
          <p className="font-mono text-sm text-primary">{c.t}</p>
          <p className="mt-1 text-xs text-muted">{c.d}</p>
        </div>
      ))}
    </div>
  );
}

function ChooseDemo() {
  const scenarios = [
    {
      q: "用户 ID → 用户对象，要 O(1) 查找",
      options: ["ArrayList", "HashMap", "TreeSet", "PriorityQueue"],
      a: 1,
    },
    {
      q: "标签去重并检测是否已存在",
      options: ["LinkedList", "HashSet", "ArrayDeque", "IdentityHashMap"],
      a: 1,
    },
    {
      q: "任务按优先级调度",
      options: ["HashMap", "PriorityQueue", "HashSet", "EnumSet"],
      a: 1,
    },
  ];
  const [i, setI] = useState(0);
  const [pick, setPick] = useState<number | null>(null);
  const s = scenarios[i]!;
  return (
    <div className="space-y-3">
      <p className="text-sm text-fg">{s.q}</p>
      <div className="grid gap-2 sm:grid-cols-2">
        {s.options.map((o, idx) => {
          const show = pick !== null;
          const correct = idx === s.a;
          return (
            <button
              key={o}
              type="button"
              onClick={() => setPick(idx)}
              className={cn(
                "rounded-lg border px-3 py-2 text-left text-sm",
                !show && "border-border bg-surface-2 hover:border-primary",
                show && correct && "border-primary bg-primary-soft text-primary",
                show && pick === idx && !correct && "border-danger bg-danger/10 text-danger",
                show && pick !== idx && !correct && "border-border opacity-60",
              )}
            >
              {o}
            </button>
          );
        })}
      </div>
      <Button
        size="sm"
        variant="ghost"
        onClick={() => {
          setPick(null);
          setI((x) => (x + 1) % scenarios.length);
        }}
      >
        下一题
      </Button>
    </div>
  );
}

function StreamDemo() {
  const raw = ["Ada", "Bob", "Amy", "Cara"];
  const [filterA, setFilterA] = useState(true);
  const out = raw.filter((s) => (filterA ? s.startsWith("A") : true));
  const grouped = out.reduce<Record<number, string[]>>((acc, s) => {
    (acc[s.length] ??= []).push(s);
    return acc;
  }, {});
  return (
    <div className="space-y-3">
      <label className="flex items-center gap-2 text-sm text-muted">
        <input type="checkbox" checked={filterA} onChange={(e) => setFilterA(e.target.checked)} />
        filter startsWith("A")
      </label>
      <p className="text-xs text-muted">源：{raw.join(", ")}</p>
      <p className="font-mono text-sm text-fg">toList → [{out.join(", ")}]</p>
      <p className="font-mono text-xs text-muted">
        groupingBy length → {JSON.stringify(grouped)}
      </p>
    </div>
  );
}

function ComplexityDemo() {
  const rows = [
    ["ArrayList.get", "O(1)"],
    ["ArrayList 中间 insert", "O(n)"],
    ["HashMap.get", "平均 O(1)"],
    ["TreeMap.get", "O(log n)"],
    ["LinkedList.get", "O(n)"],
    ["PriorityQueue.poll", "O(log n)"],
  ];
  const [sel, setSel] = useState(0);
  return (
    <div className="space-y-2">
      {rows.map((r, i) => (
        <button
          key={r[0]}
          type="button"
          onClick={() => setSel(i)}
          className={cn(
            "flex w-full items-center justify-between rounded-lg border px-3 py-2 text-sm",
            sel === i ? "border-primary bg-primary-soft" : "border-border bg-surface-2",
          )}
        >
          <span className="font-mono text-fg">{r[0]}</span>
          <span className="font-mono text-primary">{r[1]}</span>
        </button>
      ))}
    </div>
  );
}

function EqualsDemo() {
  const [sameHash, setSameHash] = useState(true);
  return (
    <div className="space-y-3">
      <p className="text-sm text-muted">
        对象 A 与 B equals=true。若 hashCode 不同，HashSet 会把它们放进不同桶 → 出现「重复」。
      </p>
      <label className="flex items-center gap-2 text-sm">
        <input type="checkbox" checked={sameHash} onChange={(e) => setSameHash(e.target.checked)} />
        遵守契约：相等 ⇒ 相同 hash
      </label>
      <div className="flex gap-3">
        <div className="rounded-lg border border-border bg-surface-2 px-3 py-2 font-mono text-xs">
          桶#{sameHash ? 3 : 3}
          <div className="mt-1 text-primary">A</div>
          {sameHash ? <div className="text-primary">B (合并)</div> : null}
        </div>
        {!sameHash ? (
          <div className="rounded-lg border border-danger/40 bg-danger/10 px-3 py-2 font-mono text-xs">
            桶#7
            <div className="mt-1 text-danger">B (错误重复)</div>
          </div>
        ) : null}
      </div>
    </div>
  );
}

function EnumMapDemo() {
  const phases = ["SOLID", "LIQUID", "GAS"] as const;
  const [m, setM] = useState<Record<string, string>>({ SOLID: "ice" });
  return (
    <div className="space-y-2">
      {phases.map((p) => (
        <div key={p} className="flex items-center gap-2">
          <Chip className="w-20">{p}</Chip>
          <input
            value={m[p] ?? ""}
            onChange={(e) => setM((x) => ({ ...x, [p]: e.target.value }))}
            className="h-8 flex-1 rounded border border-border bg-bg px-2 font-mono text-xs"
            placeholder="value"
          />
        </div>
      ))}
      <p className="text-xs text-muted">EnumMap：键为枚举，内部数组，快且按声明序。</p>
    </div>
  );
}

function IdentityDemo() {
  return (
    <div className="space-y-2 text-sm text-muted">
      <p>
        <code className="text-primary">new String("x")</code> 与{" "}
        <code className="text-primary">new String("x")</code>：
      </p>
      <ul className="list-inside list-disc space-y-1">
        <li>equals → true（内容相同）</li>
        <li>== → false（不同对象）</li>
        <li>IdentityHashMap 按 ==，可存两条</li>
        <li>HashMap 按 equals，后 put 覆盖</li>
      </ul>
    </div>
  );
}
