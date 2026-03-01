import { BottomNav, type TabId } from "@/components/app/BottomNav";
import { Button } from "@/components/ui/button";
import { Toaster } from "@/components/ui/sonner";
import {
  type Notification,
  type Post,
  currentUser,
  initialNotifications,
  initialPosts,
} from "@/data/mockData";
import { cn } from "@/lib/utils";

import { ChatPage } from "@/pages/ChatPage";
import { ExplorePage } from "@/pages/ExplorePage";
import { HomePage } from "@/pages/HomePage";
import { NotificationsPage } from "@/pages/NotificationsPage";
import { ProfilePage } from "@/pages/ProfilePage";
import { Moon, Sun, Zap } from "lucide-react";
import { useCallback, useEffect, useState } from "react";
import { toast } from "sonner";

function getStoredTheme(): "dark" | "light" {
  try {
    return (localStorage.getItem("theme") as "dark" | "light") ?? "dark";
  } catch {
    return "dark";
  }
}

export default function App() {
  const [activeTab, setActiveTab] = useState<TabId>("home");
  const [theme, setTheme] = useState<"dark" | "light">(getStoredTheme);
  const [posts, setPosts] = useState<Post[]>(initialPosts);
  const [notifications, setNotifications] =
    useState<Notification[]>(initialNotifications);
  // Apply theme to HTML element
  useEffect(() => {
    const html = document.documentElement;
    if (theme === "dark") {
      html.classList.add("dark");
      html.classList.remove("light");
    } else {
      html.classList.remove("dark");
      html.classList.add("light");
    }
    localStorage.setItem("theme", theme);
  }, [theme]);

  function toggleTheme() {
    setTheme((t) => (t === "dark" ? "light" : "dark"));
  }

  function handleTabChange(tab: TabId) {
    setActiveTab(tab);
  }

  // Post actions
  const handleLike = useCallback((postId: string) => {
    setPosts((prev) =>
      prev.map((p) =>
        p.id === postId
          ? {
              ...p,
              isLiked: !p.isLiked,
              likeCount: p.isLiked ? p.likeCount - 1 : p.likeCount + 1,
            }
          : p,
      ),
    );
  }, []);

  const handleBookmark = useCallback(
    (postId: string) => {
      setPosts((prev) =>
        prev.map((p) =>
          p.id === postId ? { ...p, isBookmarked: !p.isBookmarked } : p,
        ),
      );
      const post = posts.find((p) => p.id === postId);
      if (post) {
        toast(
          post.isBookmarked ? "Removed from bookmarks" : "Saved to bookmarks",
          {
            duration: 2000,
          },
        );
      }
    },
    [posts],
  );

  const handleShare = useCallback((postId: string) => {
    setPosts((prev) =>
      prev.map((p) =>
        p.id === postId ? { ...p, shareCount: p.shareCount + 1 } : p,
      ),
    );
    toast("Post shared!", { duration: 2000 });
  }, []);

  const handleAddComment = useCallback((postId: string, content: string) => {
    setPosts((prev) =>
      prev.map((p) =>
        p.id === postId
          ? {
              ...p,
              commentCount: p.commentCount + 1,
              comments: [
                ...p.comments,
                {
                  id: `c-${Date.now()}`,
                  author: currentUser,
                  content,
                  timestamp: "just now",
                  likeCount: 0,
                },
              ],
            }
          : p,
      ),
    );
  }, []);

  const handleAddPost = useCallback((content: string) => {
    const newPost: Post = {
      id: `new-${Date.now()}`,
      author: currentUser,
      content,
      timestamp: "just now",
      likeCount: 0,
      commentCount: 0,
      shareCount: 0,
      isLiked: false,
      isBookmarked: false,
      comments: [],
    };
    setPosts((prev) => [newPost, ...prev]);
    toast.success("Post published!", { duration: 2000 });
  }, []);

  // Notification actions
  const handleMarkRead = useCallback((id: string) => {
    setNotifications((prev) =>
      prev.map((n) => (n.id === id ? { ...n, read: true } : n)),
    );
  }, []);

  const handleMarkAllRead = useCallback(() => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
  }, []);

  const unreadCount = notifications.filter((n) => !n.read).length;

  const pageTitle: Record<TabId, string> = {
    home: "Social AI",
    explore: "Explore",
    chat: "AI Chat",
    notifications: "Notifications",
    profile: "Profile",
  };

  return (
    <div className={cn("min-h-screen mesh-bg", theme)}>
      {/* App shell */}
      <div className="max-w-[480px] mx-auto min-h-screen relative flex flex-col bg-background shadow-[0_0_40px_oklch(0_0_0/0.4)]">
        {/* Header */}
        <header className="sticky top-0 z-40 bg-background/90 backdrop-blur-xl border-b border-border">
          <div className="flex items-center justify-between px-4 py-3">
            <div className="flex items-center gap-2">
              <div className="h-7 w-7 rounded-lg bg-gradient-to-br from-primary to-[oklch(0.65_0.25_310)] flex items-center justify-center shadow-glow-sm">
                <Zap className="h-4 w-4 text-white" strokeWidth={2.5} />
              </div>
              <span className="font-display font-bold text-base">
                {pageTitle[activeTab]}
              </span>
            </div>
            <Button
              variant="ghost"
              size="icon"
              onClick={toggleTheme}
              className="h-8 w-8 rounded-full"
              aria-label="Toggle theme"
            >
              {theme === "dark" ? (
                <Sun className="h-4 w-4 text-muted-foreground" />
              ) : (
                <Moon className="h-4 w-4 text-muted-foreground" />
              )}
            </Button>
          </div>
        </header>

        {/* Main content */}
        <main
          className="flex-1 overflow-y-auto scrollbar-thin"
          style={{ paddingBottom: "calc(env(safe-area-inset-bottom) + 4rem)" }}
        >
          {activeTab === "home" && (
            <HomePage
              posts={posts}
              onLike={handleLike}
              onBookmark={handleBookmark}
              onShare={handleShare}
              onAddComment={handleAddComment}
              onAddPost={handleAddPost}
            />
          )}
          {activeTab === "explore" && <ExplorePage />}
          {activeTab === "chat" && (
            <div className="h-full flex flex-col">
              <ChatPage />
            </div>
          )}
          {activeTab === "notifications" && (
            <NotificationsPage
              notifications={notifications}
              onMarkRead={handleMarkRead}
              onMarkAllRead={handleMarkAllRead}
            />
          )}
          {activeTab === "profile" && <ProfilePage posts={posts} />}
        </main>

        {/* Bottom navigation */}
        <BottomNav
          activeTab={activeTab}
          onTabChange={handleTabChange}
          notificationCount={unreadCount}
        />
      </div>

      <Toaster position="top-center" richColors />

      {/* Footer — shown below the app shell on desktop */}
      <footer className="max-w-[480px] mx-auto py-3 text-center">
        <p className="text-xs text-muted-foreground/50">
          © {new Date().getFullYear()}.{" "}
          <a
            href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(typeof window !== "undefined" ? window.location.hostname : "")}`}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-primary transition-colors"
          >
            Built with ♥ using caffeine.ai
          </a>
        </p>
      </footer>
    </div>
  );
}
