import { createFileRoute } from "@tanstack/react-router";
import { BookMarked } from "lucide-react";

export const Route = createFileRoute("/cheatsheet")({
  component: CheatsheetPage,
});

const SECTIONS: { title: string; items: { k: string; v: string }[] }[] = [
  {
    title: "接口选型",
    items: [
      { k: "List", v: "有序可重复 · 索引访问" },
      { k: "Set", v: "去重 · 成员检测" },
      { k: "Map", v: "键 → 值 · 键唯一" },
      { k: "Queue / Deque", v: "排队 / 双端 / 栈" },
      { k: "声明用接口", v: "List x = new ArrayList<>()" },
    ],
  },
  {
    title: "List",
    items: [
      { k: "ArrayList", v: "默认首选 · 随机访问 O(1)" },
      { k: "LinkedList", v: "Deque 场景 · 随机访问慢" },
      { k: "CopyOnWriteArrayList", v: "读多写少并发" },
      { k: "遍历删除", v: "iterator.remove / removeIf" },
    ],
  },
  {
    title: "Set",
    items: [
      { k: "HashSet", v: "平均 O(1) · 无序" },
      { k: "LinkedHashSet", v: "去重 + 插入序" },
      { k: "TreeSet", v: "排序 O(log n)" },
      { k: "EnumSet", v: "枚举专用位图" },
    ],
  },
  {
    title: "Map",
    items: [
      { k: "HashMap", v: "默认 · 允许 null 键" },
      { k: "LinkedHashMap", v: "插入/访问序 · 可 LRU" },
      { k: "TreeMap", v: "有序键 · 范围查询" },
      { k: "ConcurrentHashMap", v: "并发 · 禁 null" },
      { k: "compute / merge", v: "原子复合更新" },
    ],
  },
  {
    title: "Queue 与堆",
    items: [
      { k: "ArrayDeque", v: "队列/栈首选" },
      { k: "PriorityQueue", v: "堆 · 默认小顶" },
      { k: "offer/poll/peek", v: "失败返回特殊值" },
      { k: "add/remove/element", v: "失败抛异常" },
    ],
  },
  {
    title: "工具与契约",
    items: [
      { k: "equals/hashCode", v: "相等 ⇒ 同 hash" },
      { k: "Comparable", v: "自然序" },
      { k: "Comparator", v: "外部策略" },
      { k: "List.of / Set.of", v: "不可变小集合" },
      { k: "Collectors", v: "toMap 注意键冲突" },
    ],
  },
];

function CheatsheetPage() {
  return (
    <div className="mx-auto max-w-3xl pb-16">
      <header className="mb-6">
        <p className="inline-flex items-center gap-1.5 text-xs font-medium uppercase tracking-wider text-primary">
          <BookMarked className="h-3.5 w-3.5" />
          一页纸
        </p>
        <h1 className="mt-1 font-display text-2xl font-semibold text-fg sm:text-3xl">集合速查表</h1>
        <p className="mt-2 text-sm text-muted">写代码卡壳时扫一眼。细节回课程或 JDK 文档。</p>
      </header>
      <div className="space-y-4">
        {SECTIONS.map((sec) => (
          <section key={sec.title} className="overflow-hidden rounded-xl border border-border bg-surface">
            <h2 className="border-b border-border bg-surface-2 px-4 py-2.5 font-display text-sm font-semibold text-fg">
              {sec.title}
            </h2>
            <ul className="divide-y divide-border">
              {sec.items.map((it) => (
                <li key={it.k} className="flex flex-col gap-0.5 px-4 py-2.5 sm:flex-row sm:gap-4">
                  <code className="shrink-0 font-mono text-sm text-primary sm:w-44">{it.k}</code>
                  <span className="text-sm text-muted">{it.v}</span>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </div>
  );
}
