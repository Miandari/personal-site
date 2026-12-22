import { SmartLink } from "@/components/common/smart-link";
import { formatDate } from "@/lib/updates";
import type { Update } from "@/types";

export function UpdatesList({
  updates,
  heading: Heading = "h3",
}: {
  updates: Update[];
  heading?: "h2" | "h3";
}) {
  return (
    <ul className="divide-y divide-border border-y border-border">
      {updates.map(({ date, title, description, links }) => (
        <li
          key={`${date} ${title}`}
          className="grid gap-2 py-7 md:grid-cols-[8rem_1fr] md:gap-6"
        >
          <time dateTime={date} className={"font-mono text-sm text-muted-foreground md:pt-1"}>
            {formatDate(date)}
          </time>
          <div>
            <Heading className="text-2xl font-semibold leading-tight">
              {title}
            </Heading>
            <p className="mt-1.5 text-muted-foreground leading-relaxed">
              {description}
            </p>
            {links && (
              <div className="mt-3 flex flex-wrap gap-x-6 gap-y-2">
                {links.map(({ label, href }) => (
                  <SmartLink
                    key={label}
                    href={href}
                    className={"font-medium underline underline-offset-4 hover:text-primary"}
                  >
                    {label}
                  </SmartLink>
                ))}
              </div>
            )}
          </div>
        </li>
      ))}
    </ul>
  );
}
