import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Boxes } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { InteractiveDemo } from "@/components/demos/InteractiveDemos";
import type { DemoKind } from "@/data/lessons";

export const Route = createFileRoute("/playground")({
  component: PlaygroundPage,
});

const PRESETS: { id: DemoKind; title: string; summary: string }[] = [
  { id: "arraylist", title: "ArrayList", summary: "动态数组增删" },
  { id: "linkedlist", title: "LinkedList", summary: "双向链表" },
  { id: "hashset", title: "HashSet", summary: "去重" },
  { id: "treeset", title: "TreeSet", summary: "有序 Set" },
  { id: "hashmap", title: "HashMap", summary: "键值映射" },
  { id: "linkedhashmap", title: "LRU Map", summary: "访问序缓存" },
  { id: "queue-deque", title: "Deque 队列", summary: "FIFO" },
  { id: "stack-deque", title: "栈", summary: "LIFO" },
  { id: "priorityqueue", title: "优先队列", summary: "堆" },
  { id: "choose-collection", title: "选型练习", summary: "场景决策" },
];

function PlaygroundPage() {
  const [activeId, setActiveId] = useState<DemoKind>("arraylist");
  const preset = PRESETS.find((p) => p.id === activeId) ?? PRESETS[0]!;

  return (
    <div className="mx-auto max-w-5xl pb-16">
      <header className="mb-5">
        <p className="inline-flex items-center gap-1.5 text-xs font-medium uppercase tracking-wider text-primary">
          <Boxes className="h-3.5 w-3.5" />
          可视化实验室
        </p>
        <h1 className="mt-1 font-display text-2xl font-semibold tracking-tight text-fg sm:text-3xl">
          集合结构沙盘
        </h1>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted">
          选择一种集合，直接点按钮观察结构变化。配合课程里的 Java 源码对照，建立「接口契约 +
          实现差异」的直觉。
        </p>
      </header>

      <div className="mb-4 flex flex-wrap gap-2">
        {PRESETS.map((p) => (
          <button
            key={p.id}
            type="button"
            onClick={() => setActiveId(p.id)}
            className={cn(
              "rounded-full px-3 py-1.5 text-xs font-medium transition-colors duration-150",
              activeId === p.id
                ? "bg-primary text-primary-fg"
                : "bg-surface-3 text-muted hover:text-fg",
            )}
          >
            {p.title}
          </button>
        ))}
      </div>

      <p className="mb-3 text-sm text-muted">
        <span className="font-medium text-fg">{preset.title}</span> · {preset.summary}
      </p>

      <InteractiveDemo kind={activeId} title={`实验室 · ${preset.title}`} />

      <aside className="mt-5 grid gap-3 sm:grid-cols-3">
        {[
          { t: "先选结构", d: "List / Set / Map / Queue 场景不同，先锁定接口再挑实现。" },
          { t: "再看操作", d: "增删查遍历的代价差几个数量级，Demo 帮你形成肌肉记忆。" },
          { t: "回课程巩固", d: "每节课有测验与笔记；工坊里有综合选型闯关。" },
        ].map((item) => (
          <div key={item.t} className="rounded-lg border border-border bg-surface-2 px-3.5 py-3">
            <p className="text-sm font-medium text-fg">{item.t}</p>
            <p className="mt-1 text-xs leading-relaxed text-muted">{item.d}</p>
          </div>
        ))}
      </aside>
    </div>
  );
}
