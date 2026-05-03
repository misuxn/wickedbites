import { Outlet, Link, createRootRoute, HeadContent, Scripts } from "@tanstack/react-router";

import appCss from "../styles.css?url";

function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-7xl font-bold text-foreground">404</h1>
        <h2 className="mt-4 text-xl font-semibold text-foreground">Page not found</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          The page you're looking for doesn't exist or has been moved.
        </p>
        <div className="mt-6">
          <Link
            to="/"
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Go home
          </Link>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "Wicked Bites — America's Longest Running Restaurant Show" },
      { name: "description", content: "Wicked Bites takes you inside New England's best independent restaurants. On NESN and WRKO AM 680." },
      { name: "author", content: "Wicked Bites" },
      { property: "og:title", content: "Wicked Bites — America's Longest Running Restaurant Show" },
      { property: "og:description", content: "Wicked Bites takes you inside New England's best independent restaurants. On NESN and WRKO AM 680." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
      { name: "twitter:site", content: "@Lovable" },
      { name: "twitter:title", content: "Wicked Bites — America's Longest Running Restaurant Show" },
      { name: "twitter:description", content: "Wicked Bites takes you inside New England's best independent restaurants. On NESN and WRKO AM 680." },
      { property: "og:image", content: "https://pub-bb2e103a32db4e198524a2e9ed8f35b4.r2.dev/2c1704cb-6876-4d3a-8a1f-eea1782e54b8/id-preview-6761100e--5aceeeba-5cee-4d55-87b0-dfad28ec78d2.lovable.app-1777820749727.png" },
      { name: "twitter:image", content: "https://pub-bb2e103a32db4e198524a2e9ed8f35b4.r2.dev/2c1704cb-6876-4d3a-8a1f-eea1782e54b8/id-preview-6761100e--5aceeeba-5cee-4d55-87b0-dfad28ec78d2.lovable.app-1777820749727.png" },
    ],
    links: [
      {
        rel: "stylesheet",
        href: appCss,
      },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
});

function RootShell({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  return <Outlet />;
}
