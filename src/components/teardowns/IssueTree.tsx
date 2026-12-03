import type { Teardown } from "@/data/teardowns/types";

export default function IssueTree({ tree }: { tree: Teardown["issueTree"] }) {
  return (
    <div className="flex flex-col lg:flex-row lg:items-stretch gap-6 lg:gap-0">
      {/* Root question */}
      <div className="lg:w-60 shrink-0 lg:pr-6 flex lg:items-center">
        <div className="rounded-xl border border-border-hover bg-surface-elevated p-5 w-full">
          <p className="text-xs uppercase tracking-wider text-content-tertiary mb-2">The question</p>
          <p className="text-content-primary font-medium leading-snug">{tree.question}</p>
        </div>
      </div>

      {/* Branches */}
      <ul className="flex-1 space-y-6 border-l border-border pl-5 lg:pl-0 lg:border-l-0">
        {tree.branches.map((branch) => (
          <li key={branch.label} className="lg:flex lg:items-stretch">
            <div className="hidden lg:flex items-center w-8 shrink-0" aria-hidden="true">
              <div className="h-px w-full bg-border-hover" />
            </div>
            <div className="lg:w-64 shrink-0 rounded-xl border border-border bg-surface-secondary p-4 flex items-center">
              <p className="text-sm font-medium text-content-primary leading-snug">{branch.label}</p>
            </div>
            <div className="hidden lg:flex items-center w-8 shrink-0" aria-hidden="true">
              <div className="h-px w-full bg-border-hover" />
            </div>
            <ul className="mt-3 lg:mt-0 flex-1 space-y-2 lg:border-l lg:border-border-hover lg:pl-4 py-1">
              {branch.leaves.map((leaf) => (
                <li key={leaf} className="text-sm text-content-secondary leading-relaxed flex gap-2">
                  <span aria-hidden="true" className="text-content-tertiary">–</span>
                  <span>{leaf}</span>
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ul>
    </div>
  );
}
