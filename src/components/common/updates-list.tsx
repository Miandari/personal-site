import { SmartLink } from "@/components/common/smart-link";
import { cn } from "@/lib/utils";
import type { Update } from "@/types";

const dateFormat = new Intl.DateTimeFormat("en-US", {
  year: "numeric",
  month: "short",
  day: "numeric",
  timeZone: "UTC",
});

// The light theme's green is too pale for small text on the white card.
const accentText = "text-emerald-700 dark:text-primary";

export function UpdatesList({
  updates,
  heading: Heading = "h3",
}: {
  updates: Update[];
  heading?: "h2" | "h3";
}) {
  return (
    <ul className="glass-card rounded-2xl px-6 md:px-10 divide-y divide-border">
      {updates.map(({ date, title, description, links }) => (
        <li
          key={`${date} ${title}`}
          className="grid gap-2 py-7 md:grid-cols-[8rem_1fr] md:gap-6"
        >
          <time dateTime={date} className={cn(accentText, "md:pt-0.5")}>
            {dateFormat.format(new Date(date))}
          </time>
          <div>
            <Heading className="text-lg md:text-xl font-semibold text-foreground">
              {title}
            </Heading>
            <p className="mt-1.5 text-muted-foreground md:text-lg leading-relaxed">
              {description}
            </p>
            {links && (
              <div className="mt-3 flex flex-wrap gap-x-6 gap-y-2">
                {links.map(({ label, href }) => (
                  <SmartLink
                    key={label}
                    href={href}
                    className={cn(accentText, "font-medium underline-offset-4 hover:underline")}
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
