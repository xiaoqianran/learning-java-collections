export type DocItem = {
  title: string;
  official: string;
  lessonSlug?: string;
  note?: string;
};

export type DocSection = {
  title: string;
  items: DocItem[];
};

const J = "https://docs.oracle.com/en/java/javase/21/docs/api/";

export const DOC_SECTIONS: DocSection[] = [
  {
    title: "核心接口",
    items: [
      { title: "Collection", official: J + "java.base/java/util/Collection.html", lessonSlug: "collection-hierarchy" },
      { title: "List", official: J + "java.base/java/util/List.html", lessonSlug: "list-intro" },
      { title: "Set", official: J + "java.base/java/util/Set.html", lessonSlug: "set-intro" },
      { title: "Map", official: J + "java.base/java/util/Map.html", lessonSlug: "map-intro" },
      { title: "Queue", official: J + "java.base/java/util/Queue.html", lessonSlug: "queue-deque" },
      { title: "Deque", official: J + "java.base/java/util/Deque.html", lessonSlug: "queue-deque" },
      { title: "Iterator", official: J + "java.base/java/util/Iterator.html", lessonSlug: "iterator" },
    ],
  },
  {
    title: "List 实现",
    items: [
      { title: "ArrayList", official: J + "java.base/java/util/ArrayList.html", lessonSlug: "arraylist" },
      { title: "LinkedList", official: J + "java.base/java/util/LinkedList.html", lessonSlug: "linkedlist" },
      { title: "CopyOnWriteArrayList", official: J + "java.base/java/util/concurrent/CopyOnWriteArrayList.html", lessonSlug: "concurrent" },
    ],
  },
  {
    title: "Set 实现",
    items: [
      { title: "HashSet", official: J + "java.base/java/util/HashSet.html", lessonSlug: "hashset" },
      { title: "LinkedHashSet", official: J + "java.base/java/util/LinkedHashSet.html", lessonSlug: "linkedhashset" },
      { title: "TreeSet", official: J + "java.base/java/util/TreeSet.html", lessonSlug: "treeset" },
      { title: "EnumSet", official: J + "java.base/java/util/EnumSet.html", lessonSlug: "enum-map" },
    ],
  },
  {
    title: "Map 实现",
    items: [
      { title: "HashMap", official: J + "java.base/java/util/HashMap.html", lessonSlug: "hashmap" },
      { title: "LinkedHashMap", official: J + "java.base/java/util/LinkedHashMap.html", lessonSlug: "linkedhashmap" },
      { title: "TreeMap", official: J + "java.base/java/util/TreeMap.html", lessonSlug: "treemap" },
      { title: "ConcurrentHashMap", official: J + "java.base/java/util/concurrent/ConcurrentHashMap.html", lessonSlug: "concurrent" },
      { title: "EnumMap", official: J + "java.base/java/util/EnumMap.html", lessonSlug: "enum-map" },
      { title: "WeakHashMap", official: J + "java.base/java/util/WeakHashMap.html", lessonSlug: "identity-weak" },
      { title: "IdentityHashMap", official: J + "java.base/java/util/IdentityHashMap.html", lessonSlug: "identity-weak" },
    ],
  },
  {
    title: "Queue / 堆",
    items: [
      { title: "ArrayDeque", official: J + "java.base/java/util/ArrayDeque.html", lessonSlug: "queue-deque" },
      { title: "PriorityQueue", official: J + "java.base/java/util/PriorityQueue.html", lessonSlug: "priorityqueue" },
      { title: "BlockingQueue", official: J + "java.base/java/util/concurrent/BlockingQueue.html", lessonSlug: "concurrent" },
    ],
  },
  {
    title: "工具与比较",
    items: [
      { title: "Collections", official: J + "java.base/java/util/Collections.html", lessonSlug: "collections-util" },
      { title: "Comparable", official: J + "java.base/java/lang/Comparable.html", lessonSlug: "comparable" },
      { title: "Comparator", official: J + "java.base/java/util/Comparator.html", lessonSlug: "comparable" },
      { title: "Collectors", official: J + "java.base/java/util/stream/Collectors.html", lessonSlug: "stream-collect" },
      { title: "Objects.equals/hash", official: J + "java.base/java/util/Objects.html", lessonSlug: "generics-equals" },
    ],
  },
  {
    title: "包总览",
    items: [
      { title: "java.util", official: J + "java.base/java/util/package-summary.html", lessonSlug: "intro", note: "集合主包" },
      { title: "java.util.concurrent", official: J + "java.base/java/util/concurrent/package-summary.html", lessonSlug: "concurrent", note: "并发集合" },
    ],
  },
];

export function getDocsCoverage() {
  const items = DOC_SECTIONS.flatMap((s) => s.items);
  const linked = items.filter((i) => i.lessonSlug).length;
  const total = items.length;
  return {
    total,
    linked,
    percent: total ? Math.round((linked / total) * 100) : 0,
  };
}
