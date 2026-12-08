import Link from "next/link";
import { formatRange, formatRangeCompact } from "@/lib/date";
import type { Project, ProjectStatus } from "@/lib/store";
import { KindBadge } from "./ProjectBadges";

type Group = {
  status: ProjectStatus;
  heading: string;
  empty: string;
};

const GROUPS: Group[] = [
  {
    status: "진행예정",
    heading: "진행예정",
    empty: "진행예정 프로젝트가 없습니다.",
  },
  {
    status: "진행중",
    heading: "진행중",
    empty: "진행중 프로젝트가 없습니다.",
  },
];

function ProjectLink({ project }: { project: Project }) {
  return (
    <Link
      href={`/projects/${project.id}`}
      title={`${project.title} · ${formatRange(project.startDate, project.endDate)}`}
      className="flex h-[var(--month-list-row)] items-center gap-2 border-b border-line last:border-b-0 hover:text-accent"
    >
      <span className="min-w-0 flex-1">
        <span className="block truncate text-ui leading-tight font-medium">
          {project.title}
        </span>
        <span className="block truncate text-ui leading-tight text-muted">
          {formatRangeCompact(project.startDate, project.endDate)}
        </span>
      </span>
      <span className="shrink-0">
        <KindBadge kind={project.kind} />
      </span>
    </Link>
  );
}

export default function MonthlyProjects({ projects }: { projects: Project[] }) {
  return (
    <section className="border-t border-line pt-8">
      <h2 className="text-section font-medium">프로젝트 진행 현황</h2>

      <div className="mt-4 flex flex-col gap-4 lg:flex-row">
        {GROUPS.map((group) => {
          const items = projects.filter((project) => project.status === group.status);

          return (
            <div
              key={group.status}
              className="min-w-0 flex-1 border border-line bg-surface p-4"
            >
              <h3 className="text-ui font-medium">{group.heading}</h3>
              {items.length === 0 ? (
                <p className="mt-2 text-ui text-muted">{group.empty}</p>
              ) : (
                <div
                  tabIndex={0}
                  role="group"
                  aria-label={`${group.heading} 목록`}
                  className="mt-1 max-h-[calc(var(--month-list-row)*var(--month-list-rows))] overflow-y-auto focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                >
                  {items.map((project) => (
                    <ProjectLink key={project.id} project={project} />
                  ))}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}
