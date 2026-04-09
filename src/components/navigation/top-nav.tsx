import { NavLink } from "react-router-dom";
import { APP_NAME, NAV_LINKS } from "@/lib/constants/app";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils/cn";

export function TopNav() {
  return (
    <header className="sticky top-0 z-50 border-b border-border bg-[#08111fcc]/95 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        <NavLink to="/" className="text-lg font-semibold tracking-tight">
          {APP_NAME}
        </NavLink>

        <nav className="hidden items-center gap-5 md:flex">
          {NAV_LINKS.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              className={({ isActive }) =>
                cn(
                  "text-sm text-muted transition hover:text-foreground",
                  isActive && "text-foreground"
                )
              }
            >
              {link.label}
            </NavLink>
          ))}
        </nav>

        <NavLink to="/demo">
          <Button>Open Demo</Button>
        </NavLink>
      </div>
    </header>
  );
}
