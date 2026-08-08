import { createFileRoute, Link } from "@tanstack/react-router";
import { DOC_SECTIONS, getDocsCoverage } from "@/data/docs-map";
import { getLesson } from "@/data/lessons";
import { ExternalLink, Library, Search } from "lucide-react";
import { useMemo, useState } from "react";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/docs")({
  component: DocsMapPage,
});

function DocsMapPage() {
  const coverage = getDocsCoverage();
  const [q, setQ] = useState("");

  const sections = useMemo(() => {
    const query = q.trim().toLowerCase();
    if (!query) return DOC_SECTIONS;
    return DOC_SECTIONS.map((sec) => ({
      ...sec,
      items: sec.items.filter(
        (it) =>
          it.title.toLowerCase().includes(query) ||
          it.lessonSlug?.toLowerCase().includes(query) ||
          it.note?.toLowerCase().includes(query) ||
          it.official.toLowerCase().includes(query) ||
          sec.title.toLowerCase().includes(query),
      ),
    })).filter((sec) => sec.items.length > 0);
  }, [q]);

  return (
    <div className="mx-auto max-w-3xl pb-16">
      <header className="mb-6">
        <p className="inline-flex items-center gap-1.5 text-xs font-medium uppercase tracking-wider text-primary">
          <Library className="h-3.5 w-3.5" />
          对照官方
        </p>
        <h1 className="mt-1 font-display text-2xl font-semibold text-fg sm:text-3xl">JDK 文档地图</h1>
        <p className="mt-2 text-sm leading-relaxed text-muted">
          按 Java 21{" "}
          <a
            href="https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/package-summary.html"
            target="_blank"
            rel="noreferrer"
            className="text-primary no-underline hover:underline"
          >
            java.util
          </a>{" "}
          结构整理。左侧权威 JavaDoc，右侧本站交互课。
        </p>
      </header>

      <div className="mb-5 rounded-xl border border-border bg-surface p-4">
        <div className="flex flex-wrap items-end justify-between gap-2">
          <div>
            <p className="text-xs font-medium text-muted">本站课挂载覆盖</p>
            <p className="mt-0.5 font-display text-2xl font-semibold tabular-nums text-fg">
              {coverage.percent}%
            </p>
            <p className="text-xs text-subtle">
              {coverage.linked}/{coverage.total} 条目已挂本站课
            </p>
          </div>
          <div className="h-2 w-full max-w-xs overflow-hidden rounded-full bg-surface-3 sm:w-48">
            <div
              className="h-full rounded-full bg-primary transition-all"
              style={{ width: `${coverage.percent}%` }}
            />
          </div>
        </div>
      </div>

      <div className="relative mb-6">
        <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-subtle" />
        <input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="搜索接口 / 类名…"
          className="h-10 w-full rounded-lg border border-border bg-surface pl-9 pr-3 text-sm text-fg placeholder:text-subtle"
        />
      </div>

      <div className="space-y-6">
        {sections.map((sec) => (
          <section key={sec.title}>
            <h2 className="mb-2 font-display text-sm font-semibold text-fg">{sec.title}</h2>
            <ul className="space-y-2">
              {sec.items.map((it) => {
                const lesson = it.lessonSlug ? getLesson(it.lessonSlug) : undefined;
                return (
                  <li
                    key={it.title + it.official}
                    className="flex flex-col gap-2 rounded-xl border border-border bg-surface p-3 sm:flex-row sm:items-center sm:justify-between"
                  >
                    <div className="min-w-0">
                      <p className="font-mono text-sm text-fg">{it.title}</p>
                      {it.note ? <p className="text-[11px] text-subtle">{it.note}</p> : null}
                    </div>
                    <div className="flex flex-wrap items-center gap-2">
                      {lesson ? (
                        <Link
                          to="/lesson/$slug"
                          params={{ slug: lesson.slug }}
                          className={cn(
                            "rounded-full bg-primary-soft px-2.5 py-1 text-xs text-primary no-underline hover:opacity-90",
                          )}
                        >
                          本站：{lesson.title}
                        </Link>
                      ) : (
                        <span className="text-xs text-subtle">未挂课</span>
                      )}
                      <a
                        href={it.official}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 text-xs text-muted no-underline hover:text-primary"
                      >
                        JavaDoc
                        <ExternalLink className="h-3 w-3" />
                      </a>
                    </div>
                  </li>
                );
              })}
            </ul>
          </section>
        ))}
      </div>
    </div>
  );
}
