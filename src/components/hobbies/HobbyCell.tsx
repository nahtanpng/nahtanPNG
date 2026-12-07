import { ArrowUpRightIcon } from "@/components/icons";
import { LinkButton } from "@/components/ui/LinkButton";
import type { Hobby } from "@/data/types";

export function HobbyCell({ hobby }: { hobby: Hobby }) {
  return (
    <article className="flex flex-col items-start gap-2 bg-bg p-4">
      <h3 className="m-0 text-base font-semibold">{hobby.name}</h3>
      <p className="m-0 font-mono text-xs leading-[1.6] text-pretty text-muted">{hobby.description}</p>
      {hobby.href && (
        <div className="pt-1.5">
          <LinkButton href={hobby.href}>
            {hobby.linkLabel || "Open"} <ArrowUpRightIcon size={13} />
          </LinkButton>
        </div>
      )}
    </article>
  );
}
