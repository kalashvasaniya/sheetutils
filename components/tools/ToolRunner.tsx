import { Lock } from "@/components/site/icons";
import type { Ui } from "@/lib/i18n/en/ui";
import type { ToolDef } from "@/lib/tools";
import { Compare, Join } from "./Compare";
import { Convert } from "./Convert";
import { Merge } from "./Merge";
import { Split } from "./Split";
import { Transform } from "./Transform";
import { Count, Viewer } from "./Viewer";

function body(tool: ToolDef) {
  switch (tool.kind) {
    case "merge":
      return <Merge tool={tool} />;
    case "split":
      return <Split tool={tool} />;
    case "compare":
      return <Compare tool={tool} />;
    case "join":
      return <Join tool={tool} />;
    case "convert":
      return <Convert tool={tool} />;
    case "view":
      return <Viewer tool={tool} />;
    case "count":
      return <Count tool={tool} />;
    default:
      return <Transform tool={tool} />;
  }
}

/** The window chrome shared by the tool pages and the home page launcher. */
export function Window({
  title,
  badge,
  children,
}: {
  title: React.ReactNode;
  badge: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <div className="overflow-hidden rounded-[1.5rem] border border-line bg-paper shadow-card sm:rounded-[1.75rem]">
      <div className="flex items-center gap-3 border-b border-line px-4 py-3 sm:px-6">
        <span className="hidden gap-1.5 min-[380px]:flex" aria-hidden>
          <i className="h-2.5 w-2.5 rounded-full bg-clay" />
          <i className="h-2.5 w-2.5 rounded-full bg-butter" />
          <i className="h-2.5 w-2.5 rounded-full bg-[#b9c296]" />
        </span>
        <span className="min-w-0 truncate text-sm font-semibold">{title}</span>
        <span className="ml-auto flex shrink-0 items-center gap-1.5 rounded-full bg-leaf px-3 py-1 text-xs font-semibold text-olive-deep">
          <Lock width={13} height={13} />
          {badge}
        </span>
      </div>
      {children}
    </div>
  );
}

/** The app window that hosts a tool. */
export function ToolRunner({
  tool,
  name,
  ui,
}: {
  tool: ToolDef;
  name: string;
  ui: Ui;
}) {
  return (
    <section aria-label={name}>
      <Window
        title={name}
        badge={
          <>
            <span className="hidden sm:inline">{ui.common.runsLocal} ·</span>{" "}
            {ui.common.nothingUploaded}
          </>
        }
      >
        <div className="p-4 sm:p-6">{body(tool)}</div>
      </Window>
    </section>
  );
}
