// Opens links to other sites in a new tab. A plain <a> rather than next/link,
// because /claim_tailoring is a static page outside the app.
export function SmartLink({ href, ...props }: React.ComponentProps<"a"> & { href: string }) {
  const external = href.startsWith("http");
  return (
    <a
      href={href}
      {...(external && { target: "_blank", rel: "noopener noreferrer" })}
      {...props}
    />
  );
}
