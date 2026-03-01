import { UserAvatar } from "@/components/app/UserAvatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { type User, trendingTopics, users } from "@/data/mockData";
import { cn } from "@/lib/utils";
import { CheckCircle2, Hash, Search, TrendingUp, UserPlus } from "lucide-react";
import { useState } from "react";

export function ExplorePage() {
  const [followStates, setFollowStates] = useState<Record<string, boolean>>(
    () => Object.fromEntries(users.map((u) => [u.id, u.isFollowing])),
  );

  function toggleFollow(userId: string) {
    setFollowStates((prev) => ({ ...prev, [userId]: !prev[userId] }));
  }

  const categoryColors: Record<string, string> = {
    Technology: "bg-primary/10 text-primary",
    Crypto: "bg-[oklch(0.65_0.2_60/0.12)] text-[oklch(0.72_0.18_60)]",
    Startups: "bg-[oklch(0.65_0.22_160/0.1)] text-[oklch(0.62_0.2_160)]",
    Design: "bg-[oklch(0.65_0.2_310/0.1)] text-[oklch(0.65_0.2_310)]",
    Environment: "bg-[oklch(0.65_0.22_140/0.1)] text-[oklch(0.62_0.22_140)]",
    Culture: "bg-[oklch(0.65_0.2_320/0.1)] text-[oklch(0.65_0.2_320)]",
    Work: "bg-[oklch(0.65_0.2_220/0.1)] text-[oklch(0.62_0.2_220)]",
  };

  return (
    <div className="page-enter">
      {/* Search bar */}
      <div className="sticky top-14 z-30 bg-background/90 backdrop-blur-lg px-4 py-3 border-b border-border">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search people, topics, posts..."
            className="pl-9 rounded-full bg-muted/60 border-transparent focus-visible:border-primary h-10 text-sm"
          />
        </div>
      </div>

      <div className="px-4 py-4 space-y-6">
        {/* Trending section */}
        <section>
          <div className="flex items-center gap-2 mb-3">
            <TrendingUp className="h-4 w-4 text-primary" />
            <h2 className="font-display font-bold text-base">Trending</h2>
          </div>

          <div className="space-y-2">
            {trendingTopics.map((topic, index) => (
              <button
                key={topic.id}
                type="button"
                className="w-full flex items-center gap-3 p-3 rounded-xl bg-card hover:bg-card/80 border border-border/50 hover:border-border transition-all duration-150 text-left group"
              >
                <div className="flex items-center justify-center h-9 w-9 rounded-lg bg-primary/10 text-primary shrink-0">
                  <Hash className="h-4 w-4" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="font-display font-semibold text-sm text-foreground">
                      {topic.tag}
                    </span>
                    <Badge
                      variant="secondary"
                      className={cn(
                        "text-[10px] px-1.5 py-0 h-4 font-medium rounded-full",
                        categoryColors[topic.category] ||
                          "bg-muted text-muted-foreground",
                      )}
                    >
                      {topic.category}
                    </Badge>
                  </div>
                  <span className="text-xs text-muted-foreground">
                    {topic.postCount} posts
                  </span>
                </div>
                <span className="text-muted-foreground/40 font-mono text-sm">
                  #{index + 1}
                </span>
              </button>
            ))}
          </div>
        </section>

        {/* Suggested users */}
        <section>
          <div className="flex items-center gap-2 mb-3">
            <UserPlus className="h-4 w-4 text-primary" />
            <h2 className="font-display font-bold text-base">
              Suggested for You
            </h2>
          </div>

          <div className="flex gap-3 overflow-x-auto scrollbar-thin pb-2 -mx-4 px-4">
            {users.map((user) => (
              <SuggestedUserCard
                key={user.id}
                user={user}
                isFollowing={followStates[user.id] ?? false}
                onToggleFollow={() => toggleFollow(user.id)}
              />
            ))}
          </div>
        </section>

        {/* Category pills */}
        <section>
          <h2 className="font-display font-bold text-base mb-3">
            Browse Topics
          </h2>
          <div className="flex flex-wrap gap-2">
            {[
              "Technology",
              "Science",
              "Art",
              "Music",
              "Gaming",
              "Sports",
              "Food",
              "Travel",
              "Finance",
              "Fashion",
              "Movies",
              "Books",
              "Health",
              "Politics",
            ].map((cat) => (
              <button
                key={cat}
                type="button"
                className="px-3.5 py-1.5 rounded-full bg-muted/60 border border-border/50 text-sm text-muted-foreground hover:bg-primary/10 hover:text-primary hover:border-primary/30 transition-all duration-150 font-medium"
              >
                {cat}
              </button>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}

function SuggestedUserCard({
  user,
  isFollowing,
  onToggleFollow,
}: {
  user: User;
  isFollowing: boolean;
  onToggleFollow: () => void;
}) {
  return (
    <div className="shrink-0 w-44 bg-card border border-border rounded-2xl p-4 flex flex-col items-center text-center gap-2 shadow-card">
      <UserAvatar src={user.avatar} name={user.name} size="lg" />
      <div className="min-w-0 w-full">
        <div className="flex items-center justify-center gap-1">
          <span className="font-display font-semibold text-sm text-foreground truncate">
            {user.name}
          </span>
          {user.verified && (
            <CheckCircle2 className="h-3.5 w-3.5 text-primary shrink-0" />
          )}
        </div>
        <span className="text-xs text-muted-foreground">@{user.handle}</span>
        <p className="text-xs text-muted-foreground/80 mt-1.5 line-clamp-2 leading-relaxed">
          {user.bio}
        </p>
      </div>
      <Button
        variant={isFollowing ? "secondary" : "default"}
        size="sm"
        className="w-full rounded-full text-xs h-7"
        onClick={onToggleFollow}
      >
        {isFollowing ? "Following" : "Follow"}
      </Button>
    </div>
  );
}
