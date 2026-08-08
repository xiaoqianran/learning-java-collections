import type { DemoKind } from "./lessons";

export type DemoSource = {
  title: string;
  code: string;
};

/** 与 Demo 对照的 Java 源码（讲解用，Demo 为可视化模拟） */
export const DEMO_SOURCES: Record<DemoKind, DemoSource> = {
  hierarchy: {
    title: "集合体系",
    code: `// Collection 分支：List / Set / Queue
// Map 分支：独立
List<String> list = new ArrayList<>();
Set<String> set = new HashSet<>();
Map<String, Integer> map = new HashMap<>();
Queue<String> q = new ArrayDeque<>();`,
  },
  arraylist: {
    title: "ArrayList",
    code: `List<String> list = new ArrayList<>();
list.add("A");
list.add("B");
list.add(1, "X"); // 中间插入
list.remove(0);
System.out.println(list.get(0));`,
  },
  linkedlist: {
    title: "LinkedList",
    code: `Deque<String> d = new LinkedList<>();
d.addFirst("H");
d.addLast("T");
d.removeFirst();`,
  },
  "list-compare": {
    title: "List 对照",
    code: `List<Integer> a = new ArrayList<>();
List<Integer> b = new LinkedList<>();
// 随机访问 → ArrayList
// 仅头尾 → 考虑 ArrayDeque`,
  },
  iterator: {
    title: "Iterator",
    code: `Iterator<String> it = list.iterator();
while (it.hasNext()) {
  if (it.next().equals("x")) it.remove();
}`,
  },
  hashset: {
    title: "HashSet",
    code: `Set<String> set = new HashSet<>();
set.add("a");
set.add("a"); // 忽略
set.contains("a");`,
  },
  treeset: {
    title: "TreeSet",
    code: `Set<Integer> s = new TreeSet<>();
s.add(5); s.add(1); s.add(3);
// [1, 3, 5]`,
  },
  linkedhashset: {
    title: "LinkedHashSet",
    code: `Set<String> s = new LinkedHashSet<>();
s.add("c"); s.add("a"); s.add("b");
// 遍历：c, a, b`,
  },
  hashmap: {
    title: "HashMap",
    code: `Map<String, Integer> m = new HashMap<>();
m.put("Ada", 90);
m.get("Ada");
m.getOrDefault("Bob", 0);`,
  },
  treemap: {
    title: "TreeMap",
    code: `TreeMap<Integer, String> m = new TreeMap<>();
m.put(20, "b"); m.put(10, "a");
m.ceilingKey(15); // 20`,
  },
  linkedhashmap: {
    title: "LinkedHashMap LRU",
    code: `// accessOrder = true + removeEldestEntry
LinkedHashMap<K,V> lru = new LinkedHashMap<>(16, 0.75f, true);`,
  },
  "queue-deque": {
    title: "Queue/Deque",
    code: `Deque<String> q = new ArrayDeque<>();
q.offerLast("a");
q.pollFirst();`,
  },
  priorityqueue: {
    title: "PriorityQueue",
    code: `PriorityQueue<Integer> pq = new PriorityQueue<>();
pq.offer(3); pq.offer(1); pq.poll(); // 1`,
  },
  "stack-deque": {
    title: "Stack via Deque",
    code: `Deque<Integer> st = new ArrayDeque<>();
st.push(1); st.push(2); st.pop(); // 2`,
  },
  "collections-util": {
    title: "Collections",
    code: `Collections.sort(list);
Collections.shuffle(list);
Collections.binarySearch(list, key);`,
  },
  comparable: {
    title: "Comparator",
    code: `list.sort(Comparator.comparingInt(Player::score).reversed());`,
  },
  concurrent: {
    title: "并发集合",
    code: `ConcurrentHashMap<String, Integer> m = new ConcurrentHashMap<>();
m.compute("a", (k, v) -> v == null ? 1 : v + 1);`,
  },
  "choose-collection": {
    title: "选型",
    code: `// 去重 → Set
// 键值 → Map
// 排队 → Queue/Deque
// 列表 → List`,
  },
  "stream-collect": {
    title: "Stream collect",
    code: `list.stream().filter(...).collect(Collectors.toList());
list.stream().collect(Collectors.groupingBy(String::length));`,
  },
  complexity: {
    title: "复杂度",
    code: `// HashMap get 平均 O(1)
// TreeMap get O(log n)
// ArrayList get O(1)
// LinkedList get O(n)`,
  },
  "equals-hashcode": {
    title: "equals/hashCode",
    code: `// 相等对象必须同 hash
// 放入 HashSet 的元素必须正确实现二者`,
  },
  "fail-fast": {
    title: "fail-fast",
    code: `// for (x : list) list.remove(x); // CME
// 使用 iterator.remove() 或 removeIf`,
  },
  "enum-map": {
    title: "EnumMap",
    code: `EnumMap<Phase, String> m = new EnumMap<>(Phase.class);`,
  },
  "identity-map": {
    title: "IdentityHashMap",
    code: `// 键比较用 == 而非 equals
Map<Object,String> m = new IdentityHashMap<>();`,
  },
};

export function getDemoSource(kind: DemoKind): DemoSource {
  return DEMO_SOURCES[kind] ?? { title: kind, code: "// ..." };
}
