import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight, FolderOpen } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SETUP, WORKSHOP } from "../content";
import { Step } from "../step";

export const metadata: Metadata = {
  title: { absolute: `${SETUP.title} · ${WORKSHOP.title}` },
  description: SETUP.intro,
  alternates: { canonical: `/${WORKSHOP.slug}/${SETUP.slug}` },
};

const external = { target: "_blank", rel: "noopener noreferrer" } as const;

export default function SetupPage() {
  return (
    <main className="relative flex-1">
      <section className="mx-auto max-w-[1224px] px-6 pt-8 pb-20 md:pt-10 lg:pb-28">
        <div className="max-w-4xl">
          <Link
            href={`/${WORKSHOP.slug}`}
            className="mb-10 inline-flex items-center gap-2 font-mono text-sm text-muted-foreground transition-colors hover:text-primary"
          >
            <ArrowLeft className="size-4" />
            {WORKSHOP.title}
          </Link>
          <h1
            className="mb-4 text-4xl font-semibold leading-[1.05] md:text-[3.25rem]"
          >
            {SETUP.title}
          </h1>
          <p
            className="mb-14 text-xl text-balance text-muted-foreground"
          >
            {SETUP.intro}
          </p>

          <div
            className="space-y-16"
          >
            <Step number={1} title="Install the software">
              <ul className="divide-y divide-border rounded-xl border border-border bg-card">
                {SETUP.software.map(({ name, description, links }) => (
                  <li
                    key={name}
                    className="flex flex-col gap-3 px-5 py-4 sm:flex-row sm:items-center sm:justify-between"
                  >
                    <div>
                      <p className="text-lg font-medium">{name}</p>
                      <p className="text-muted-foreground">{description}</p>
                    </div>
                    <div className="flex gap-2.5">
                      {links.map(({ label, href }) => (
                        <Button key={label} asChild variant="outline" className="h-10 px-4">
                          <a href={href} {...external}>
                            {label}
                            <ArrowUpRight />
                          </a>
                        </Button>
                      ))}
                    </div>
                  </li>
                ))}
              </ul>
            </Step>

            <Step
              number={2}
              title="Get a coding agent"
              intro="You’ll use a coding agent through your own account. Here’s what each plan includes."
            >
              <div className="grid gap-6 md:grid-cols-2">
                {SETUP.providers.map((provider) => (
                  <div
                    key={provider.company}
                    className="rounded-xl border border-border bg-card p-5"
                  >
                    <h3 className="mb-4 text-xl font-semibold">
                      {provider.company}{" "}
                      <span className="font-sans text-base font-normal tracking-normal text-muted-foreground">· {provider.agent}</span>
                    </h3>
                    <table className="w-full text-left">
                      <thead>
                        <tr className="font-mono text-sm text-muted-foreground">
                          <th className="pb-2 font-normal">Plan</th>
                          <th className="pb-2 text-right font-normal">Price</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-border">
                        {provider.plans.map(({ name, usage, price }) => (
                          <tr key={name}>
                            <td className="py-3 pr-3">
                              <span className="block font-medium">{name}</span>
                              <span className="block text-sm text-muted-foreground">{usage}</span>
                            </td>
                            <td className="py-3 text-right align-top whitespace-nowrap">{price}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                    {"offer" in provider && (
                      <a
                        href={provider.offer.href}
                        {...external}
                        className="mt-4 inline-flex items-center gap-1.5 font-medium underline underline-offset-4 hover:text-primary"
                      >
                        {provider.offer.label}
                        <ArrowUpRight className="size-4" />
                      </a>
                    )}
                  </div>
                ))}
              </div>
            </Step>

            <Step
              number={3}
              title="Get the workshop files"
              intro="Everything we worked with is in one shared folder."
            >
              <Button asChild size="lg" className="h-12 px-6 text-base">
                <a href={SETUP.filesUrl} {...external}>
                  <FolderOpen />
                  Open the folder
                  <ArrowUpRight />
                </a>
              </Button>
            </Step>
          </div>
        </div>
      </section>
    </main>
  );
}
