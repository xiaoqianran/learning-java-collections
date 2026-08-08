export type QuizQuestion = {
  id: string;
  question: string;
  options: string[];
  answer: number;
  explain: string;
};

export type DemoKind =
  | "hierarchy"
  | "arraylist"
  | "linkedlist"
  | "list-compare"
  | "iterator"
  | "hashset"
  | "treeset"
  | "linkedhashset"
  | "hashmap"
  | "treemap"
  | "linkedhashmap"
  | "queue-deque"
  | "priorityqueue"
  | "stack-deque"
  | "collections-util"
  | "comparable"
  | "concurrent"
  | "choose-collection"
  | "stream-collect"
  | "complexity"
  | "equals-hashcode"
  | "fail-fast"
  | "enum-map"
  | "identity-map";

export type LessonBlock =
  | { type: "text"; title?: string; body: string }
  | { type: "code"; title?: string; lang?: string; code: string }
  | { type: "tip"; body: string }
  | { type: "demo"; kind: DemoKind; title: string; hint?: string }
  | { type: "quiz"; questions: QuizQuestion[] };

export type Lesson = {
  slug: string;
  title: string;
  summary: string;
  level: "入门" | "进阶" | "实战";
  track: "基础" | "List" | "Set" | "Map" | "Queue" | "工具与排序" | "并发与选型" | "JDK对照";
  format?: "course" | "reference";
  minutes: number;
  /** 相对 docs.oracle.com/en/java/javase/21/docs/api 的路径片段 */
  official?: string;
  blocks: LessonBlock[];
};

export const LESSONS: Lesson[] = [
  {
    slug: "intro",
    title: "Java 集合是什么",
    summary: "为什么不用数组硬撑，集合框架解决什么问题。",
    level: "入门",
    track: "基础",
    minutes: 7,
    official: "java.base/java/util/package-summary.html",
    blocks: [
      {
        type: "text",
        title: "数组的局限",
        body: "数组长度固定、API 贫乏、类型耦合。业务里常见「增删查、去重、排序、键值映射」——这些用 java.util 集合框架表达更清晰。\n\n集合 = 容器 + 约定（接口）+ 多种实现（ArrayList / HashMap / TreeSet…）。学集合 = 学「接口契约」+「实现取舍」。",
      },
      {
        type: "code",
        title: "对应源码 · 从数组到 List",
        lang: "java",
        code: `// 数组：固定长度
String[] arr = {"a", "b"};
// List：可变长度 + 丰富 API
List<String> list = new ArrayList<>();
list.add("a");
list.add("b");
list.add(1, "x"); // 插入
System.out.println(list.get(0)); // a
System.out.println(list.size()); // 3`,
      },
      { type: "demo", kind: "hierarchy", title: "动手：集合家族关系图" },
      {
        type: "tip",
        body: "记口诀：List 有序可重复；Set 无重复；Map 键值对；Queue 排队。先接口后实现。",
      },
      {
        type: "quiz",
        questions: [
          {
            id: "i1",
            question: "集合框架主要解决什么？",
            options: ["只做 IO", "统一容器接口与多种实现", "替代 JVM", "只能存 String"],
            answer: 1,
            explain: "接口 + 多种实现，覆盖常见数据结构场景。",
          },
          {
            id: "i2",
            question: "优先面向什么编程？",
            options: ["具体类 ArrayList", "接口 List/Set/Map", "Object[]", "Hashtable 永远"],
            answer: 1,
            explain: "变量声明用接口，便于替换实现。",
          },
        ],
      },
    ],
  },
  {
    slug: "collection-hierarchy",
    title: "集合体系总览",
    summary: "Collection / Map 两大分支与常用实现。",
    level: "入门",
    track: "基础",
    minutes: 8,
    official: "java.base/java/util/Collection.html",
    blocks: [
      {
        type: "text",
        title: "两大分支",
        body: "Collection：一组元素（List / Set / Queue）。\nMap：键 → 值，键唯一（不是 Collection 子接口）。\n\n常用实现：\n· List → ArrayList、LinkedList、CopyOnWriteArrayList\n· Set → HashSet、LinkedHashSet、TreeSet\n· Map → HashMap、LinkedHashMap、TreeMap、ConcurrentHashMap\n· Queue → ArrayDeque、PriorityQueue、LinkedList",
      },
      {
        type: "code",
        title: "对应源码 · 接口视角",
        lang: "java",
        code: `Collection<String> c = new ArrayList<>();
c.add("java");
Set<String> set = new HashSet<>(c);
Map<String, Integer> map = new HashMap<>();
map.put("java", 21);
// 遍历 Collection
for (String s : c) System.out.println(s);
// 遍历 Map
for (Map.Entry<String, Integer> e : map.entrySet()) {
  System.out.println(e.getKey() + "=" + e.getValue());
}`,
      },
      { type: "demo", kind: "hierarchy", title: "动手：点选查看各分支" },
      {
        type: "quiz",
        questions: [
          {
            id: "h1",
            question: "Map 是 Collection 的子接口吗？",
            options: ["是", "否", "仅 HashMap 是", "仅 TreeMap 是"],
            answer: 1,
            explain: "Map 独立于 Collection 分支。",
          },
          {
            id: "h2",
            question: "需要键值映射首选？",
            options: ["List", "Set", "Map", "Queue"],
            answer: 2,
            explain: "键唯一映射到值。",
          },
        ],
      },
    ],
  },
  {
    slug: "generics-equals",
    title: "泛型与 equals/hashCode",
    summary: "集合正确工作的两个地基。",
    level: "入门",
    track: "基础",
    minutes: 10,
    official: "java.base/java/lang/Object.html#equals(java.lang.Object)",
    blocks: [
      {
        type: "text",
        title: "为什么要泛型",
        body: "List<String> 在编译期约束元素类型，避免 (String) 强转与 ClassCastException。\n\nequals / hashCode 契约：相等对象必须同哈希。HashMap/HashSet 用它们定位桶。重写 equals 必重写 hashCode。",
      },
      {
        type: "code",
        title: "对应源码 · 契约示例",
        lang: "java",
        code: `record User(String id, String name) {
  // record 自动生成 equals/hashCode（基于组件）
}
Set<User> set = new HashSet<>();
set.add(new User("1", "Ada"));
set.add(new User("1", "Ada")); // 相等 → 不重复
System.out.println(set.size()); // 1

// 错误示范：只改 equals 不改 hashCode → HashSet 行为异常`,
      },
      { type: "demo", kind: "equals-hashcode", title: "动手：equals 与桶位置" },
      {
        type: "tip",
        body: "业务主键做 equals 基准；可变字段不要参与 hashCode（放入集合后别改关键字段）。",
      },
      {
        type: "quiz",
        questions: [
          {
            id: "g1",
            question: "a.equals(b) 为 true 时？",
            options: ["hash 可不同", "hash 必须相同", "可放入不同桶无所谓", "只能用 =="],
            answer: 1,
            explain: "契约：相等 ⇒ 相同 hashCode。",
          },
          {
            id: "g2",
            question: "HashSet 判断重复主要靠？",
            options: ["仅 ==", "hashCode + equals", "仅 toString", "仅 Comparable"],
            answer: 1,
            explain: "先哈希定位，再 equals 确认。",
          },
        ],
      },
    ],
  },
  {
    slug: "list-intro",
    title: "List 接口",
    summary: "有序、可重复、按索引访问。",
    level: "入门",
    track: "List",
    minutes: 7,
    official: "java.base/java/util/List.html",
    blocks: [
      {
        type: "text",
        title: "List 契约",
        body: "List 保持插入顺序，允许重复元素，支持 get(i) / set(i) / add(i, e) / remove(i)。\n\n常见实现：ArrayList（随机访问快）、LinkedList（两端操作友好，随机访问慢）、CopyOnWriteArrayList（读多写少并发）。",
      },
      {
        type: "code",
        title: "对应源码 · List 基础",
        lang: "java",
        code: `List<String> list = new ArrayList<>();
list.add("a");
list.add("b");
list.add(1, "x"); // [a, x, b]
list.set(0, "A"); // [A, x, b]
System.out.println(list.get(2)); // b
list.remove(1); // [A, b]
System.out.println(list.indexOf("b")); // 1`,
      },
      { type: "demo", kind: "arraylist", title: "动手：List 增删查" },
      {
        type: "quiz",
        questions: [
          {
            id: "l1",
            question: "List 允许重复吗？",
            options: ["不允许", "允许", "仅 String 允许", "仅索引 0 允许"],
            answer: 1,
            explain: "List 可重复；Set 不可。",
          },
          {
            id: "l2",
            question: "按下标取元素用？",
            options: ["get(i)", "poll()", "keySet()", "peek()"],
            answer: 0,
            explain: "List.get(int index)。",
          },
        ],
      },
    ],
  },
  {
    slug: "arraylist",
    title: "ArrayList 深度",
    summary: "动态数组：扩容、随机访问、迭代修改。",
    level: "入门",
    track: "List",
    minutes: 10,
    official: "java.base/java/util/ArrayList.html",
    blocks: [
      {
        type: "text",
        title: "底层是数组",
        body: "ArrayList 内部 Object[]。默认容量 10，满了约 1.5 倍扩容（拷贝数组）。\n\n· get/set：O(1)\n· 尾部 add：摊还 O(1)\n· 中间 insert/remove：O(n) 要搬元素\n\n指定初始容量可减少扩容：new ArrayList<>(1000)。",
      },
      {
        type: "code",
        title: "对应源码 · 扩容与遍历",
        lang: "java",
        code: `List<Integer> nums = new ArrayList<>(16);
for (int i = 0; i < 20; i++) nums.add(i);
// 推荐 for-each 或迭代器
for (Integer n : nums) {
  // 不要在 for-each 里直接 nums.remove(...)
}
// 安全删除：Iterator 或 removeIf
nums.removeIf(n -> n % 2 == 0);`,
      },
      { type: "demo", kind: "arraylist", title: "动手：观察扩容与插入代价" },
      {
        type: "tip",
        body: "遍历中删除用 Iterator.remove() 或 removeIf，不要 for-each + list.remove。",
      },
      {
        type: "quiz",
        questions: [
          {
            id: "a1",
            question: "ArrayList.get(i) 复杂度？",
            options: ["O(n)", "O(1)", "O(log n)", "O(n log n)"],
            answer: 1,
            explain: "数组随机访问 O(1)。",
          },
          {
            id: "a2",
            question: "中间插入代价主要来自？",
            options: ["哈希冲突", "元素后移", "红黑树旋转", "锁竞争"],
            answer: 1,
            explain: "后续元素整体搬移。",
          },
        ],
      },
    ],
  },
  {
    slug: "linkedlist",
    title: "LinkedList 深度",
    summary: "双向链表：两端操作 vs 随机访问。",
    level: "入门",
    track: "List",
    minutes: 9,
    official: "java.base/java/util/LinkedList.html",
    blocks: [
      {
        type: "text",
        title: "何时用 LinkedList",
        body: "LinkedList 是双向链表，也实现 Deque。\n· 头尾 add/remove：O(1)\n· get(i)：O(n) 要走链表\n\n现实中多数「列表」场景 ArrayList 更快（缓存友好）。LinkedList 适合频繁头尾队列操作，或作为 Deque 使用。",
      },
      {
        type: "code",
        title: "对应源码 · 当 Deque 用",
        lang: "java",
        code: `Deque<String> q = new LinkedList<>();
q.addLast("a");
q.addFirst("b"); // [b, a]
System.out.println(q.removeFirst()); // b
System.out.println(q.peekLast()); // a
// 作为 List 随机访问很慢，避免频繁 get(i)`,
      },
      { type: "demo", kind: "linkedlist", title: "动手：链表节点可视化" },
      {
        type: "quiz",
        questions: [
          {
            id: "ll1",
            question: "LinkedList.get(500) 大约？",
            options: ["O(1)", "O(n)", "O(log n)", "O(0)"],
            answer: 1,
            explain: "需从端点走到索引。",
          },
          {
            id: "ll2",
            question: "LinkedList 还实现？",
            options: ["Map", "Deque", "SortedSet", "RandomAccess"],
            answer: 1,
            explain: "List + Deque。",
          },
        ],
      },
    ],
  },
  {
    slug: "list-compare",
    title: "ArrayList vs LinkedList",
    summary: "对照表：何时选谁。",
    level: "进阶",
    track: "List",
    minutes: 8,
    blocks: [
      {
        type: "text",
        title: "选型",
        body: "默认 ArrayList。只有确认大量头尾插入/删除且不依赖随机访问时考虑 LinkedList/ArrayDeque。\n\n基准：现代 JVM 上 ArrayList 的遍历与尾部增长极快；LinkedList 节点对象开销大、局部性差。",
      },
      {
        type: "code",
        title: "对应源码 · 基准心态",
        lang: "java",
        code: `// 默认
List<String> a = new ArrayList<>();
// 双端队列优先 ArrayDeque（非线程安全）
Deque<String> d = new ArrayDeque<>();
// 几乎不要因为「听说链表插入快」就默认 LinkedList`,
      },
      { type: "demo", kind: "list-compare", title: "动手：操作耗时对照" },
      {
        type: "quiz",
        questions: [
          {
            id: "lc1",
            question: "一般业务列表默认？",
            options: ["LinkedList", "ArrayList", "Vector", "Stack"],
            answer: 1,
            explain: "ArrayList 是默认首选。",
          },
        ],
      },
    ],
  },
  {
    slug: "iterator",
    title: "Iterator 与 fail-fast",
    summary: "遍历、安全删除、ConcurrentModificationException。",
    level: "进阶",
    track: "List",
    minutes: 9,
    official: "java.base/java/util/Iterator.html",
    blocks: [
      {
        type: "text",
        title: "fail-fast",
        body: "多数非并发集合的迭代器是 fail-fast：迭代期间若结构被其它方式修改，可能抛 ConcurrentModificationException。\n\n安全删除：iterator.remove() 或集合的 removeIf。增强 for 底层也是迭代器。",
      },
      {
        type: "code",
        title: "对应源码 · 安全删除",
        lang: "java",
        code: `List<String> list = new ArrayList<>(List.of("a", "b", "c"));
Iterator<String> it = list.iterator();
while (it.hasNext()) {
  if (it.next().equals("b")) it.remove(); // OK
}
// 危险：
// for (String s : list) list.remove(s);

list.removeIf(s -> s.startsWith("a")); // 推荐`,
      },
      { type: "demo", kind: "fail-fast", title: "动手：触发 / 避免 CME" },
      { type: "demo", kind: "iterator", title: "动手：迭代器步进" },
      {
        type: "quiz",
        questions: [
          {
            id: "it1",
            question: "for-each 中 list.remove 可能？",
            options: ["总是安全", "ConcurrentModificationException", "编译失败", "自动加锁"],
            answer: 1,
            explain: "结构修改未通过迭代器。",
          },
          {
            id: "it2",
            question: "安全删除推荐？",
            options: ["反射", "iterator.remove / removeIf", "System.gc", "Thread.stop"],
            answer: 1,
            explain: "由迭代器/批量 API 维护 modCount。",
          },
        ],
      },
    ],
  },
  {
    slug: "set-intro",
    title: "Set 接口",
    summary: "不重复集合：数学集合语义。",
    level: "入门",
    track: "Set",
    minutes: 7,
    official: "java.base/java/util/Set.html",
    blocks: [
      {
        type: "text",
        title: "Set 契约",
        body: "Set 不含重复元素（equals 意义下）。不保证顺序（HashSet），或保持插入顺序（LinkedHashSet），或排序（TreeSet）。\n\n常见用途：去重、成员检测、集合运算（交并差用 retainAll/addAll/removeAll）。",
      },
      {
        type: "code",
        title: "对应源码 · 去重",
        lang: "java",
        code: `List<String> raw = List.of("a", "b", "a", "c");
Set<String> uniq = new LinkedHashSet<>(raw); // 保序去重
System.out.println(uniq); // [a, b, c]
System.out.println(uniq.contains("b")); // true`,
      },
      { type: "demo", kind: "hashset", title: "动手：Set 去重" },
      {
        type: "quiz",
        questions: [
          {
            id: "s1",
            question: "Set 允许两个 equals 相等元素？",
            options: ["允许", "不允许", "仅 TreeSet 允许", "仅 null 允许两个"],
            answer: 1,
            explain: "Set 语义：无重复。",
          },
        ],
      },
    ],
  },
  {
    slug: "hashset",
    title: "HashSet 深度",
    summary: "基于 HashMap 的无序去重。",
    level: "入门",
    track: "Set",
    minutes: 9,
    official: "java.base/java/util/HashSet.html",
    blocks: [
      {
        type: "text",
        title: "底层是 HashMap",
        body: "HashSet 用 HashMap 存元素为 key、占位 Object 为 value。\n· add/contains/remove：平均 O(1)\n· 无序；遍历顺序不保证\n· 允许一个 null\n\n元素的 hashCode/equals 决定正确性。",
      },
      {
        type: "code",
        title: "对应源码 · HashSet",
        lang: "java",
        code: `Set<String> set = new HashSet<>();
set.add("java");
set.add("kotlin");
set.add("java"); // false，未加入
System.out.println(set.contains("java")); // true
set.remove("kotlin");`,
      },
      { type: "demo", kind: "hashset", title: "动手：哈希桶一览" },
      {
        type: "quiz",
        questions: [
          {
            id: "hs1",
            question: "HashSet 底层主要？",
            options: ["数组+链表/树的 Map", "纯链表", "红黑树直接", "跳表"],
            answer: 0,
            explain: "HashMap 实现。",
          },
        ],
      },
    ],
  },
  {
    slug: "linkedhashset",
    title: "LinkedHashSet",
    summary: "去重且保持插入顺序。",
    level: "进阶",
    track: "Set",
    minutes: 6,
    official: "java.base/java/util/LinkedHashSet.html",
    blocks: [
      {
        type: "text",
        title: "有序的 HashSet",
        body: "LinkedHashSet 在哈希表外维护双向链表记录插入顺序。遍历可预测。代价是略高的内存与常数时间。\n\n场景：去重后仍要「第一次出现的顺序」。",
      },
      {
        type: "code",
        title: "对应源码",
        lang: "java",
        code: `Set<String> s = new LinkedHashSet<>();
s.add("c"); s.add("a"); s.add("b"); s.add("a");
System.out.println(s); // [c, a, b] 插入序`,
      },
      { type: "demo", kind: "linkedhashset", title: "动手：插入序 vs 哈希序" },
      {
        type: "quiz",
        questions: [
          {
            id: "lhs1",
            question: "LinkedHashSet 特点？",
            options: ["排序", "插入顺序 + 去重", "线程安全", "键值对"],
            answer: 1,
            explain: "哈希 + 链表维护插入序。",
          },
        ],
      },
    ],
  },
  {
    slug: "treeset",
    title: "TreeSet 与排序",
    summary: "红黑树：有序 Set。",
    level: "进阶",
    track: "Set",
    minutes: 10,
    official: "java.base/java/util/TreeSet.html",
    blocks: [
      {
        type: "text",
        title: "Comparable / Comparator",
        body: "TreeSet 按自然序或 Comparator 排序。操作 O(log n)。\n元素必须可比较；比较一致性要与 equals 对齐（否则 SortedSet 契约怪异）。\n\nnull：默认自然序 TreeSet 不允许 null。",
      },
      {
        type: "code",
        title: "对应源码",
        lang: "java",
        code: `Set<Integer> sorted = new TreeSet<>();
sorted.add(5); sorted.add(1); sorted.add(3);
System.out.println(sorted); // [1, 3, 5]

Set<String> byLen = new TreeSet<>(Comparator.comparingInt(String::length)
    .thenComparing(Comparator.naturalOrder()));
byLen.add("bb"); byLen.add("a"); byLen.add("ccc");
System.out.println(byLen); // [a, bb, ccc]`,
      },
      { type: "demo", kind: "treeset", title: "动手：有序插入" },
      {
        type: "quiz",
        questions: [
          {
            id: "ts1",
            question: "TreeSet.add 平均复杂度？",
            options: ["O(1)", "O(log n)", "O(n)", "O(n²)"],
            answer: 1,
            explain: "红黑树。",
          },
        ],
      },
    ],
  },
  {
    slug: "map-intro",
    title: "Map 接口",
    summary: "键值映射：put/get/entrySet。",
    level: "入门",
    track: "Map",
    minutes: 8,
    official: "java.base/java/util/Map.html",
    blocks: [
      {
        type: "text",
        title: "Map 不是 Collection",
        body: "Map 将唯一键映射到值。视图：keySet()、values()、entrySet()。\n\nJava 8+：getOrDefault、putIfAbsent、computeIfAbsent、merge、forEach。优先用这些避免冗长 if。",
      },
      {
        type: "code",
        title: "对应源码 · 现代 Map API",
        lang: "java",
        code: `Map<String, Integer> scores = new HashMap<>();
scores.put("Ada", 90);
scores.putIfAbsent("Ada", 80); // 不覆盖
scores.merge("Bob", 10, Integer::sum); // 没有则 10，有则相加
int ada = scores.getOrDefault("Ada", 0);
scores.computeIfAbsent("Cara", k -> 0);`,
      },
      { type: "demo", kind: "hashmap", title: "动手：Map 基础操作" },
      {
        type: "quiz",
        questions: [
          {
            id: "m1",
            question: "遍历键值对推荐？",
            options: ["for i get", "entrySet / forEach", "仅 values", "反射 field"],
            answer: 1,
            explain: "entrySet 一次拿齐键值。",
          },
          {
            id: "m2",
            question: "键重复 put 会？",
            options: ["抛异常", "覆盖旧值并返回旧值", "静默忽略", "变成 List"],
            answer: 1,
            explain: "put 覆盖并返回 previous。",
          },
        ],
      },
    ],
  },
  {
    slug: "hashmap",
    title: "HashMap 深度",
    summary: "数组 + 链表/红黑树、负载因子、扩容。",
    level: "进阶",
    track: "Map",
    minutes: 12,
    official: "java.base/java/util/HashMap.html",
    blocks: [
      {
        type: "text",
        title: "结构",
        body: "HashMap：table 数组，桶内链表；冲突过多（树化阈值）转红黑树。负载因子默认 0.75，超过 threshold 扩容（容量×2）并 rehash。\n\n· 平均 O(1) 查找\n· 非线程安全\n· 键/值均可 null（一个 null 键）\n· 遍历无序",
      },
      {
        type: "code",
        title: "对应源码 · 初始化",
        lang: "java",
        code: `// 预估大小减少扩容：容量 ≈ 期望数 / 0.75
Map<String, Integer> map = new HashMap<>(64);
map.put("k", 1);
map.get("k");
map.remove("k");
// 面试常问：hash 扰动、树化、扩容、为什么线程不安全`,
      },
      { type: "demo", kind: "hashmap", title: "动手：桶与冲突" },
      {
        type: "tip",
        body: "键对象放入后不要修改参与 hash/equals 的字段，否则可能「丢失」。",
      },
      {
        type: "quiz",
        questions: [
          {
            id: "hm1",
            question: "默认负载因子？",
            options: ["0.5", "0.75", "1.0", "2.0"],
            answer: 1,
            explain: "0.75 平衡空间与冲突。",
          },
          {
            id: "hm2",
            question: "HashMap 线程安全吗？",
            options: ["是", "否", "仅 get 安全", "仅 null 键时安全"],
            answer: 1,
            explain: "并发用 ConcurrentHashMap。",
          },
        ],
      },
    ],
  },
  {
    slug: "linkedhashmap",
    title: "LinkedHashMap",
    summary: "插入序 / 访问序，可做 LRU。",
    level: "进阶",
    track: "Map",
    minutes: 9,
    official: "java.base/java/util/LinkedHashMap.html",
    blocks: [
      {
        type: "text",
        title: "顺序与 LRU",
        body: "LinkedHashMap 默认按插入序遍历。构造时可 accessOrder=true 按访问序。\n覆盖 removeEldestEntry 可实现简易 LRU 缓存。",
      },
      {
        type: "code",
        title: "对应源码 · LRU",
        lang: "java",
        code: `class Lru<K,V> extends LinkedHashMap<K,V> {
  private final int cap;
  Lru(int cap) { super(16, 0.75f, true); this.cap = cap; }
  @Override protected boolean removeEldestEntry(Map.Entry<K,V> e) {
    return size() > cap;
  }
}
Map<Integer, String> cache = new Lru<>(3);
cache.put(1,"a"); cache.put(2,"b"); cache.put(3,"c");
cache.get(1); // 1 变新
cache.put(4,"d"); // 淘汰最久未用`,
      },
      { type: "demo", kind: "linkedhashmap", title: "动手：访问序 LRU" },
      {
        type: "quiz",
        questions: [
          {
            id: "lhm1",
            question: "accessOrder=true 表示？",
            options: ["按 key 排序", "按访问顺序", "线程安全", "只读"],
            answer: 1,
            explain: "get 也会调整顺序。",
          },
        ],
      },
    ],
  },
  {
    slug: "treemap",
    title: "TreeMap",
    summary: "有序 Map：范围查询利器。",
    level: "进阶",
    track: "Map",
    minutes: 9,
    official: "java.base/java/util/TreeMap.html",
    blocks: [
      {
        type: "text",
        title: "NavigableMap",
        body: "TreeMap 实现 NavigableMap：subMap、headMap、tailMap、ceilingKey、floorKey 等。适合需要按键排序或范围查询的场景。操作 O(log n)。",
      },
      {
        type: "code",
        title: "对应源码 · 范围",
        lang: "java",
        code: `TreeMap<Integer, String> tm = new TreeMap<>();
tm.put(10, "a"); tm.put(20, "b"); tm.put(30, "c");
System.out.println(tm.ceilingKey(15)); // 20
System.out.println(tm.subMap(10, true, 20, true)); // 10,20`,
      },
      { type: "demo", kind: "treemap", title: "动手：有序键与范围" },
      {
        type: "quiz",
        questions: [
          {
            id: "tm1",
            question: "需要 floorKey/ceilingKey 用？",
            options: ["HashMap", "TreeMap", "IdentityHashMap", "WeakHashMap"],
            answer: 1,
            explain: "NavigableMap 能力。",
          },
        ],
      },
    ],
  },
  {
    slug: "queue-deque",
    title: "Queue 与 Deque",
    summary: "FIFO 队列与双端队列。",
    level: "入门",
    track: "Queue",
    minutes: 9,
    official: "java.base/java/util/Deque.html",
    blocks: [
      {
        type: "text",
        title: "两套 API",
        body: "Queue：offer/poll/peek（失败返回特殊值）与 add/remove/element（失败抛异常）。\nDeque：两端操作；推荐 ArrayDeque 作栈/队列（不要用遗留 Stack 类）。",
      },
      {
        type: "code",
        title: "对应源码 · ArrayDeque",
        lang: "java",
        code: `Deque<String> q = new ArrayDeque<>();
q.offerLast("a");
q.offerLast("b");
System.out.println(q.pollFirst()); // a FIFO
// 栈语义
q.push("x"); // addFirst
System.out.println(q.pop()); // x`,
      },
      { type: "demo", kind: "queue-deque", title: "动手：队列进出" },
      {
        type: "quiz",
        questions: [
          {
            id: "q1",
            question: "双端队列接口？",
            options: ["List", "Deque", "Set", "Map"],
            answer: 1,
            explain: "Deque extends Queue。",
          },
          {
            id: "q2",
            question: "现代栈推荐？",
            options: ["java.util.Stack", "ArrayDeque", "Vector", "Hashtable"],
            answer: 1,
            explain: "Stack 是遗留类。",
          },
        ],
      },
    ],
  },
  {
    slug: "priorityqueue",
    title: "PriorityQueue",
    summary: "堆：每次取出最小/最大。",
    level: "进阶",
    track: "Queue",
    minutes: 9,
    official: "java.base/java/util/PriorityQueue.html",
    blocks: [
      {
        type: "text",
        title: "二叉堆",
        body: "PriorityQueue 默认小顶堆。offer/poll O(log n)，peek O(1)。不保证整体遍历有序——只有堆顶有序。\n自定义 Comparator 可做大顶堆或复杂优先级。",
      },
      {
        type: "code",
        title: "对应源码 · Top-K",
        lang: "java",
        code: `// 大顶堆
PriorityQueue<Integer> maxHeap =
    new PriorityQueue<>(Comparator.reverseOrder());
maxHeap.offer(3); maxHeap.offer(1); maxHeap.offer(5);
System.out.println(maxHeap.poll()); // 5

// Top-K 小根堆维护 K 个最大
PriorityQueue<Integer> topK = new PriorityQueue<>();`,
      },
      { type: "demo", kind: "priorityqueue", title: "动手：堆顶变化" },
      {
        type: "quiz",
        questions: [
          {
            id: "pq1",
            question: "PriorityQueue 遍历顺序？",
            options: ["一定有序", "不保证有序，仅堆顶优先", "逆序", "插入序"],
            answer: 1,
            explain: "只有反复 poll 才得有序序列。",
          },
        ],
      },
    ],
  },
  {
    slug: "stack-deque",
    title: "栈：用 Deque 代替 Stack",
    summary: "LIFO 正确姿势。",
    level: "入门",
    track: "Queue",
    minutes: 6,
    blocks: [
      {
        type: "text",
        title: "遗留 Stack",
        body: "java.util.Stack 继承 Vector，同步且设计过时。LIFO 请用 ArrayDeque 的 push/pop/peek。",
      },
      {
        type: "code",
        title: "对应源码",
        lang: "java",
        code: `Deque<Integer> stack = new ArrayDeque<>();
stack.push(1);
stack.push(2);
System.out.println(stack.peek()); // 2
System.out.println(stack.pop());  // 2
System.out.println(stack.pop());  // 1`,
      },
      { type: "demo", kind: "stack-deque", title: "动手：LIFO" },
      {
        type: "quiz",
        questions: [
          {
            id: "st1",
            question: "LIFO 推荐实现？",
            options: ["Stack", "ArrayDeque", "HashSet", "TreeMap"],
            answer: 1,
            explain: "ArrayDeque 作栈。",
          },
        ],
      },
    ],
  },
  {
    slug: "collections-util",
    title: "Collections 工具类",
    summary: "排序、二分、同步包装、不可变。",
    level: "进阶",
    track: "工具与排序",
    minutes: 9,
    official: "java.base/java/util/Collections.html",
    blocks: [
      {
        type: "text",
        title: "高频 API",
        body: "Collections.sort / shuffle / reverse / binarySearch / frequency / max/min。\nsynchronizedXxx 包装（粗粒度锁）。\nunmodifiableXxx 只读视图。\n\nJava 9+ 优先 List.of / Set.of / Map.of 做不可变小集合。",
      },
      {
        type: "code",
        title: "对应源码",
        lang: "java",
        code: `List<Integer> list = new ArrayList<>(List.of(3, 1, 2));
Collections.sort(list); // [1,2,3]
int i = Collections.binarySearch(list, 2); // 1
List<Integer> ro = Collections.unmodifiableList(list);
// ro.add(4); // UOE
List<Integer> imm = List.of(1, 2, 3); // 不可变`,
      },
      { type: "demo", kind: "collections-util", title: "动手：排序与洗牌" },
      {
        type: "quiz",
        questions: [
          {
            id: "cu1",
            question: "binarySearch 前提？",
            options: ["任意顺序", "已排序", "必须是 Set", "必须线程安全"],
            answer: 1,
            explain: "二分要求有序。",
          },
        ],
      },
    ],
  },
  {
    slug: "comparable",
    title: "Comparable 与 Comparator",
    summary: "自然序 vs 外部比较器。",
    level: "进阶",
    track: "工具与排序",
    minutes: 9,
    official: "java.base/java/lang/Comparable.html",
    blocks: [
      {
        type: "text",
        title: "两种比较",
        body: "Comparable：类自身实现 compareTo，定义自然序。\nComparator：外部策略，可多套排序，适配 TreeSet/TreeMap/sort。\n\ncompare 返回负/零/正；必须满足全序关系，并尽量与 equals 一致。",
      },
      {
        type: "code",
        title: "对应源码",
        lang: "java",
        code: `record Player(String name, int score) implements Comparable<Player> {
  public int compareTo(Player o) {
    return Integer.compare(o.score, this.score); // 分数降序
  }
}
List<Player> list = new ArrayList<>();
list.sort(Comparator.comparing(Player::name));
list.sort(Comparator.comparingInt(Player::score).reversed());`,
      },
      { type: "demo", kind: "comparable", title: "动手：切换比较策略" },
      {
        type: "quiz",
        questions: [
          {
            id: "cp1",
            question: "多种排序策略用？",
            options: ["只能 Comparable", "Comparator", "只能 hashCode", "finalize"],
            answer: 1,
            explain: "Comparator 可插拔。",
          },
        ],
      },
    ],
  },
  {
    slug: "stream-collect",
    title: "Stream 与收集器",
    summary: "从流到集合：toList / groupingBy / toMap。",
    level: "进阶",
    track: "工具与排序",
    minutes: 10,
    official: "java.base/java/util/stream/Collectors.html",
    blocks: [
      {
        type: "text",
        title: "Collectors",
        body: "stream() 惰性计算，终端操作 collect 落成集合。\ntoList()（Java 16+ 不可变）、Collectors.toCollection、groupingBy、partitioningBy、toMap 注意键冲突。",
      },
      {
        type: "code",
        title: "对应源码",
        lang: "java",
        code: `List<String> names = List.of("Ada", "Bob", "Amy");
Map<Integer, List<String>> byLen =
    names.stream().collect(Collectors.groupingBy(String::length));
Map<String, Integer> lens = names.stream()
    .collect(Collectors.toMap(s -> s, String::length));
List<String> a = names.stream()
    .filter(s -> s.startsWith("A"))
    .toList();`,
      },
      { type: "demo", kind: "stream-collect", title: "动手：filter → collect" },
      {
        type: "quiz",
        questions: [
          {
            id: "sc1",
            question: "toMap 键冲突默认？",
            options: ["静默覆盖", "抛 IllegalStateException", "变 List", "返回 null"],
            answer: 1,
            explain: "需提供 mergeFunction。",
          },
        ],
      },
    ],
  },
  {
    slug: "complexity",
    title: "复杂度速查",
    summary: "各实现常见操作 Big-O。",
    level: "实战",
    track: "工具与排序",
    minutes: 8,
    blocks: [
      {
        type: "text",
        title: "一张表记心里",
        body: "ArrayList：get O(1)，中间增删 O(n)\nLinkedList：两端 O(1)，get O(n)\nHashMap/HashSet：平均 O(1)，最坏退化（极罕）\nTreeMap/TreeSet：O(log n)\nPriorityQueue：offer/poll O(log n)\n\n还有常数因子、缓存局部性、内存——别只背 O。",
      },
      {
        type: "code",
        title: "对应源码 · 选型注释",
        lang: "java",
        code: `// 随机访问多 → ArrayList
// 去重成员检测 → HashSet
// 有序去重 → TreeSet
// 键值 + 范围 → TreeMap
// 键值默认 → HashMap
// 双端队列/栈 → ArrayDeque
// 优先级 → PriorityQueue`,
      },
      { type: "demo", kind: "complexity", title: "动手：点选查看复杂度" },
      {
        type: "quiz",
        questions: [
          {
            id: "cx1",
            question: "TreeSet.contains？",
            options: ["O(1)", "O(log n)", "O(n)", "O(n log n)"],
            answer: 1,
            explain: "树高相关。",
          },
        ],
      },
    ],
  },
  {
    slug: "concurrent",
    title: "并发集合入门",
    summary: "ConcurrentHashMap、CopyOnWrite、阻塞队列。",
    level: "实战",
    track: "并发与选型",
    minutes: 11,
    official: "java.base/java/util/concurrent/package-summary.html",
    blocks: [
      {
        type: "text",
        title: "不要用 Collections.synchronized 糊弄",
        body: "ConcurrentHashMap：分段/桶级并发，复合操作有原子 API。\nCopyOnWriteArrayList：写时复制，读极多写极少。\nBlockingQueue：生产者消费者。\n\nHashtable/Vector 基本退休。复合 check-then-act 仍需正确 API（compute 等）。",
      },
      {
        type: "code",
        title: "对应源码",
        lang: "java",
        code: `ConcurrentHashMap<String, Integer> map = new ConcurrentHashMap<>();
map.putIfAbsent("a", 1);
map.compute("a", (k, v) -> v == null ? 1 : v + 1);

CopyOnWriteArrayList<String> cow = new CopyOnWriteArrayList<>();
cow.add("listener");

BlockingQueue<Runnable> q = new LinkedBlockingQueue<>();
q.put(() -> System.out.println("job"));`,
      },
      { type: "demo", kind: "concurrent", title: "动手：并发结构选型卡" },
      {
        type: "quiz",
        questions: [
          {
            id: "cc1",
            question: "高并发 Map 首选？",
            options: ["HashMap", "ConcurrentHashMap", "Hashtable 永远", "TreeMap"],
            answer: 1,
            explain: "CHM 为并发设计。",
          },
        ],
      },
    ],
  },
  {
    slug: "choose-collection",
    title: "集合选型决策",
    summary: "场景 → 接口 → 实现 的决策树。",
    level: "实战",
    track: "并发与选型",
    minutes: 10,
    blocks: [
      {
        type: "text",
        title: "决策步骤",
        body: "1) 数据关系：列表 / 集合 / 映射 / 队列？\n2) 是否要序：插入序 / 排序 / 无所谓？\n3) 是否要并发？\n4) 操作画像：随机访问？头尾？按键范围？\n5) 选实现并写接口类型。",
      },
      {
        type: "code",
        title: "对应源码 · 声明接口",
        lang: "java",
        code: `List<User> users = new ArrayList<>();
Set<String> tags = new HashSet<>();
Map<String, User> byId = new HashMap<>();
Deque<Task> tasks = new ArrayDeque<>();
// 测试时可替换实现，业务代码依赖接口`,
      },
      { type: "demo", kind: "choose-collection", title: "动手：场景选型测验" },
      {
        type: "quiz",
        questions: [
          {
            id: "ch1",
            question: "要去重且统计是否存在？",
            options: ["ArrayList", "HashSet", "PriorityQueue", "ArrayDeque"],
            answer: 1,
            explain: "Set.contains 语义清晰。",
          },
          {
            id: "ch2",
            question: "按分数排名取前几？",
            options: ["HashSet", "PriorityQueue / 排序 List", "IdentityHashMap", "BitSet"],
            answer: 1,
            explain: "堆或排序。",
          },
        ],
      },
    ],
  },
  {
    slug: "pitfalls",
    title: "常见坑与面试点",
    summary: "CME、可变键、subList、Arrays.asList…",
    level: "实战",
    track: "并发与选型",
    minutes: 10,
    blocks: [
      {
        type: "text",
        title: "高频坑",
        body: "· foreach 删除 → CME\n· HashMap 键可变 → 丢失\n· Arrays.asList 定长，不能 add/remove\n· subList 是视图，原列表结构改会挂\n· 误用 == 比内容\n· 在多线程用裸 HashMap\n· 用 Stack/Vector/Hashtable 写新代码",
      },
      {
        type: "code",
        title: "对应源码 · 坑示例",
        lang: "java",
        code: `List<String> fixed = Arrays.asList("a", "b");
// fixed.add("c"); // UnsupportedOperationException

List<String> list = new ArrayList<>(List.of("a", "b", "c"));
List<String> sub = list.subList(0, 2);
sub.set(0, "A"); // 原 list 也变
// list.add("d"); 之后再用 sub → CME 风险`,
      },
      { type: "demo", kind: "fail-fast", title: "动手：复现常见异常" },
      {
        type: "quiz",
        questions: [
          {
            id: "p1",
            question: "Arrays.asList 返回的列表？",
            options: ["完全可变 ArrayList", "定长，受底层数组支持", "自动同步", "是 Set"],
            answer: 1,
            explain: "不能改结构长度。",
          },
        ],
      },
    ],
  },
  {
    slug: "enum-map",
    title: "EnumMap 与 EnumSet",
    summary: "枚举键的高效专用实现。",
    level: "进阶",
    track: "JDK对照",
    format: "reference",
    minutes: 6,
    official: "java.base/java/util/EnumMap.html",
    blocks: [
      {
        type: "text",
        title: "为枚举优化",
        body: "EnumMap/EnumSet 用数组位图，极快且有序（枚举声明序）。键必须是同一枚举类型。",
      },
      {
        type: "code",
        title: "对应源码",
        lang: "java",
        code: `enum Phase { SOLID, LIQUID, GAS }
EnumMap<Phase, String> m = new EnumMap<>(Phase.class);
m.put(Phase.SOLID, "ice");
EnumSet<Phase> all = EnumSet.allOf(Phase.class);`,
      },
      { type: "demo", kind: "enum-map", title: "动手：EnumMap" },
      {
        type: "quiz",
        questions: [
          {
            id: "em1",
            question: "枚举作键优先？",
            options: ["HashMap", "EnumMap", "TreeMap 字符串", "Hashtable"],
            answer: 1,
            explain: "EnumMap 专为枚举优化。",
          },
        ],
      },
    ],
  },
  {
    slug: "identity-weak",
    title: "IdentityHashMap 与 WeakHashMap",
    summary: "引用相等与弱引用缓存。",
    level: "进阶",
    track: "JDK对照",
    format: "reference",
    minutes: 7,
    official: "java.base/java/util/WeakHashMap.html",
    blocks: [
      {
        type: "text",
        title: "特殊 Map",
        body: "IdentityHashMap：用 == 比较键，不用 equals。适合拓扑场景。\nWeakHashMap：键弱引用，GC 后条目可消失，可作简易缓存（注意值强引用链）。",
      },
      {
        type: "code",
        title: "对应源码",
        lang: "java",
        code: `Map<Object, String> id = new IdentityHashMap<>();
String a = new String("x");
String b = new String("x");
id.put(a, "1"); id.put(b, "2");
System.out.println(id.size()); // 2（== 不同）

Map<Object, String> weak = new WeakHashMap<>();`,
      },
      { type: "demo", kind: "identity-map", title: "动手：== vs equals" },
      {
        type: "quiz",
        questions: [
          {
            id: "iw1",
            question: "IdentityHashMap 比键用？",
            options: ["equals", "==", "hash 仅", "compareTo"],
            answer: 1,
            explain: "引用相等。",
          },
        ],
      },
    ],
  },
  {
    slug: "jdk-overview",
    title: "对照 JDK 文档",
    summary: "如何读 Oracle/OpenJDK 集合 API 文档。",
    level: "入门",
    track: "JDK对照",
    format: "reference",
    minutes: 5,
    official: "java.base/java/util/package-summary.html",
    blocks: [
      {
        type: "text",
        title: "读文档顺序",
        body: "1) 接口契约（List/Set/Map）\n2) 实现类的「Implementation Notes」\n3) 并发包 java.util.concurrent\n4) 复杂度与线程安全说明\n\n本站课与文档互补：这里动手，文档权威细节。",
      },
      {
        type: "code",
        title: "版本提示",
        lang: "java",
        code: `// 示例目标版本：Java 17/21 LTS
// List.of / toList() / record / SequencedCollection(Java 21)
List<String> seq = new ArrayList<>(List.of("a", "b"));
// Java 21 SequencedCollection
// seq.getFirst(); seq.getLast();`,
      },
      { type: "demo", kind: "hierarchy", title: "动手：回到体系图" },
      {
        type: "quiz",
        questions: [
          {
            id: "jk1",
            question: "权威 API 文档在？",
            options: ["随机博客唯一", "JDK JavaDoc", "仅 StackOverflow", "仅本站"],
            answer: 1,
            explain: "以官方 JavaDoc 为准。",
          },
        ],
      },
    ],
  },
  {
    slug: "interview",
    title: "面试串讲",
    summary: "HashMap、ConcurrentHashMap、ArrayList 扩容等高频题。",
    level: "实战",
    track: "并发与选型",
    minutes: 12,
    blocks: [
      {
        type: "text",
        title: "口述提纲",
        body: "HashMap：扰动、桶、树化、扩容 2 倍、非线程安全。\nCHM：分段思想演进到桶级、size 近似、禁止 null。\nArrayList：1.5 倍扩容、RandomAccess。\nfail-fast vs fail-safe。\n为什么重写 equals 必重写 hashCode。\n如何实现 LRU（LinkedHashMap）。",
      },
      {
        type: "code",
        title: "一分钟代码题 · 两数之和结构",
        lang: "java",
        code: `// 用 HashMap 做 O(n) 两数之和
int[] twoSum(int[] nums, int target) {
  Map<Integer, Integer> idx = new HashMap<>();
  for (int i = 0; i < nums.length; i++) {
    Integer j = idx.get(target - nums[i]);
    if (j != null) return new int[]{j, i};
    idx.put(nums[i], i);
  }
  return new int[]{-1, -1};
}`,
      },
      { type: "demo", kind: "choose-collection", title: "动手：面试场景选型" },
      {
        type: "quiz",
        questions: [
          {
            id: "iv1",
            question: "HashMap 允许 null 键吗？",
            options: ["允许一个", "不允许", "允许多个", "仅并发时允许"],
            answer: 0,
            explain: "一个 null 键；CHM 不允许 null。",
          },
          {
            id: "iv2",
            question: "ArrayList 扩容通常？",
            options: ["2 倍", "约 1.5 倍", "10 倍", "不扩容"],
            answer: 1,
            explain: "old + old>>1。",
          },
        ],
      },
    ],
  },
];

export const TRACKS = [
  "基础",
  "List",
  "Set",
  "Map",
  "Queue",
  "工具与排序",
  "并发与选型",
  "JDK对照",
] as const;

export function getLesson(slug: string): Lesson | undefined {
  return LESSONS.find((l) => l.slug === slug);
}

export function getLessonIndex(slug: string): number {
  return LESSONS.findIndex((l) => l.slug === slug);
}

export function getAdjacent(slug: string): {
  prev?: Lesson;
  next?: Lesson;
} {
  const i = getLessonIndex(slug);
  if (i < 0) return {};
  return {
    prev: i > 0 ? LESSONS[i - 1] : undefined,
    next: i < LESSONS.length - 1 ? LESSONS[i + 1] : undefined,
  };
}

export function getLessonsByTrack(track: Lesson["track"]) {
  return LESSONS.filter((l) => l.track === track);
}

export function getAllQuizQuestions(): Array<
  QuizQuestion & { lessonSlug: string; lessonTitle: string }
> {
  const out: Array<QuizQuestion & { lessonSlug: string; lessonTitle: string }> = [];
  for (const lesson of LESSONS) {
    for (const block of lesson.blocks) {
      if (block.type === "quiz") {
        for (const q of block.questions) {
          out.push({
            ...q,
            lessonSlug: lesson.slug,
            lessonTitle: lesson.title,
          });
        }
      }
    }
  }
  return out;
}

export function isCourseLesson(l: Lesson): boolean {
  if (l.format === "reference") return false;
  if (l.format === "course") return true;
  return l.track !== "JDK对照";
}

export function getCourseLessons(): Lesson[] {
  return LESSONS.filter(isCourseLesson);
}
