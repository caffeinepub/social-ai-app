import { cn } from "@/lib/utils";
import { Bell, Compass, Home, MessageSquare, User } from "lucide-react";

export type TabId = "home" | "explore" | "chat" | "notifications" | "profile";

const tabs: { id: TabId; icon: React.ElementType; label: string }[] = [
  { id: "home", icon: Home, label: "Home" },
  { id: "explore", icon: Compass, label: "Explore" },
  { id: "chat", icon: MessageSquare, label: "Chat" },
  { id: "notifications", icon: Bell, label: "Alerts" },
  { id: "profile", icon: User, label: "Profile" },
];

interface BottomNavProps {
  activeTab: TabId;
  onTabChange: (tab: TabId) => void;
  notificationCount?: number;
}

export function BottomNav({
  activeTab,
  onTabChange,
  notificationCount = 0,
}: BottomNavProps) {
  return (
    <nav
      className="fixed bottom-0 left-0 right-0 z-40 bg-card/95 backdrop-blur-xl border-t border-border"
      style={{ paddingBottom: "env(safe-area-inset-bottom)" }}
      aria-label="Main navigation"
    >
      <div className="max-w-[480px] mx-auto">
        <ul className="flex items-center justify-around px-1 py-1">
          {tabs.map(({ id, icon: Icon, label }) => {
            const isActive = activeTab === id;
            const showBadge = id === "notifications" && notificationCount > 0;

            return (
              <li key={id} className="flex-1">
                <button
                  type="button"
                  onClick={() => onTabChange(id)}
                  aria-label={label}
                  aria-current={isActive ? "page" : undefined}
                  className={cn(
                    "relative w-full flex flex-col items-center justify-center gap-0.5 py-2 rounded-xl transition-all duration-200",
                    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-1",
                    isActive
                      ? "text-primary"
                      : "text-muted-foreground hover:text-foreground",
                  )}
                >
                  {/* Active background pill */}
                  {isActive && (
                    <span className="absolute inset-0 rounded-xl bg-primary/10" />
                  )}

                  <div className="relative z-10">
                    <Icon
                      className={cn(
                        "h-[22px] w-[22px] transition-all duration-200",
                        isActive
                          ? "drop-shadow-[0_0_6px_oklch(0.65_0.25_270/0.6)]"
                          : "",
                      )}
                      strokeWidth={isActive ? 2.5 : 1.8}
                    />
                    {showBadge && (
                      <span className="absolute -top-1.5 -right-1.5 h-4 w-4 rounded-full bg-destructive text-destructive-foreground text-[9px] font-bold flex items-center justify-center leading-none ring-2 ring-card">
                        {notificationCount > 9 ? "9+" : notificationCount}
                      </span>
                    )}
                  </div>
                  <span
                    className={cn(
                      "relative z-10 text-[10px] font-semibold tracking-wide transition-all duration-200",
                      isActive ? "opacity-100" : "opacity-50",
                    )}
                  >
                    {label}
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      </div>
    </nav>
  );
}
