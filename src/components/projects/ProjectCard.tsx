import { AsciiCover } from "@/components/ascii/AsciiCover";
import { ArrowUpRightIcon, GithubIcon } from "@/components/icons";
import { LinkButton } from "@/components/ui/LinkButton";
import { TagList } from "@/components/ui/Tag";
import type { Project } from "@/data/types";

function githubUrl(repo: string) {
  return `https://github.com/${repo}`;
}

function isGithub(href: string) {
  try {
    return new URL(href).hostname === "github.com";
  } catch {
    return false;
  }
}

export function ProjectCard({ project }: { project: Project }) {
  const { href, repo } = project;
  const hrefIsCode = href ? isGithub(href) : false;
  const codeUrl = repo ? githubUrl(repo) : hrefIsCode ? href : undefined;
  const siteUrl = href && !hrefIsCode ? href : undefined;

  return (
    <article className="flex flex-col gap-3.5">
      <AsciiCover kind={project.cover} />
      <div className="flex flex-col gap-2 px-1">
        <div className="flex items-center justify-between gap-2">
          <h3 className="m-0 text-base font-semibold">{project.name}</h3>
          <span className="font-mono text-[11px] text-muted">{project.status}</span>
        </div>
        <p className="m-0 text-sm leading-[1.6] text-pretty text-muted">{project.description}</p>
        <TagList items={project.stack} />
        {(siteUrl || codeUrl) && (
          <div className="flex flex-wrap gap-2 pt-1.5">
            {siteUrl && (
              <LinkButton href={siteUrl}>
                Site <ArrowUpRightIcon size={13} />
              </LinkButton>
            )}
            {codeUrl && (
              <LinkButton href={codeUrl}>
                <GithubIcon size={13} /> Code
              </LinkButton>
            )}
          </div>
        )}
      </div>
    </article>
  );
}
