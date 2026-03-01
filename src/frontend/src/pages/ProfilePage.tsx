import { UserAvatar } from "@/components/app/UserAvatar";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Separator } from "@/components/ui/separator";
import {
  type Post,
  currentUser,
  formatNumber,
  initialPosts,
  users,
} from "@/data/mockData";
import { cn } from "@/lib/utils";
import {
  Calendar,
  CheckCircle2,
  Grid3X3,
  Heart,
  Link,
  List,
  MapPin,
  MoreHorizontal,
} from "lucide-react";
import { useState } from "react";

interface ProfilePageProps {
  posts: Post[];
}

export function ProfilePage({ posts }: ProfilePageProps) {
  const [activeTab, setActiveTab] = useState<"posts" | "likes" | "media">(
    "posts",
  );
  const [showFollowersModal, setShowFollowersModal] = useState(false);
  const [showFollowingModal, setShowFollowingModal] = useState(false);
  const [viewMode, setViewMode] = useState<"list" | "grid">("list");

  const userPosts = posts.filter((p) => p.author.id === "current");
  const likedPosts = posts.filter((p) => p.isLiked);

  const displayPosts =
    activeTab === "posts"
      ? userPosts
      : activeTab === "likes"
        ? likedPosts
        : userPosts;

  return (
    <div className="page-enter">
      {/* Cover photo */}
      <div className="relative h-32 bg-gradient-to-br from-[oklch(0.45_0.25_270)] via-[oklch(0.50_0.22_290)] to-[oklch(0.55_0.2_310)] overflow-hidden">
        {/* Decorative elements */}
        <div className="absolute inset-0 opacity-30">
          <div className="absolute top-3 right-6 h-16 w-16 rounded-full bg-white/10 blur-xl" />
          <div className="absolute bottom-2 left-8 h-20 w-20 rounded-full bg-white/10 blur-2xl" />
        </div>
      </div>

      {/* Avatar & actions */}
      <div className="px-4 relative">
        <div className="flex items-end justify-between -mt-10 mb-3">
          <div className="relative">
            <img
              src={currentUser.avatar}
              alt={currentUser.name}
              className="h-20 w-20 rounded-full object-cover ring-4 ring-background shadow-card"
            />
          </div>
          <div className="flex items-center gap-2 pb-1">
            <Button
              variant="outline"
              size="sm"
              className="rounded-full h-8 text-xs"
            >
              Edit Profile
            </Button>
            <Button
              variant="outline"
              size="icon"
              className="rounded-full h-8 w-8"
            >
              <MoreHorizontal className="h-4 w-4" />
            </Button>
          </div>
        </div>

        {/* Name & handle */}
        <div className="mb-3">
          <div className="flex items-center gap-1.5">
            <h1 className="font-display font-bold text-lg text-foreground">
              {currentUser.name}
            </h1>
            {currentUser.verified && (
              <CheckCircle2 className="h-5 w-5 text-primary" />
            )}
          </div>
          <p className="text-muted-foreground text-sm">@{currentUser.handle}</p>
        </div>

        {/* Bio */}
        <p className="text-sm text-foreground/90 leading-relaxed mb-3">
          {currentUser.bio}
        </p>

        {/* Meta info */}
        <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 mb-4">
          {currentUser.location && (
            <div className="flex items-center gap-1.5 text-muted-foreground">
              <MapPin className="h-3.5 w-3.5 shrink-0" />
              <span className="text-xs">{currentUser.location}</span>
            </div>
          )}
          {currentUser.website && (
            <div className="flex items-center gap-1.5">
              <Link className="h-3.5 w-3.5 text-muted-foreground shrink-0" />
              <a
                href={`https://${currentUser.website}`}
                className="text-xs text-primary hover:underline"
                target="_blank"
                rel="noopener noreferrer"
              >
                {currentUser.website}
              </a>
            </div>
          )}
          <div className="flex items-center gap-1.5 text-muted-foreground">
            <Calendar className="h-3.5 w-3.5 shrink-0" />
            <span className="text-xs">Joined {currentUser.joinDate}</span>
          </div>
        </div>

        {/* Stats row */}
        <div className="flex items-center gap-5 mb-4">
          <div className="text-center">
            <span className="font-display font-bold text-base block">
              {userPosts.length}
            </span>
            <span className="text-xs text-muted-foreground">Posts</span>
          </div>
          <button
            type="button"
            onClick={() => setShowFollowersModal(true)}
            className="text-center hover:opacity-80 transition-opacity"
          >
            <span className="font-display font-bold text-base block">
              {formatNumber(currentUser.followers)}
            </span>
            <span className="text-xs text-muted-foreground">Followers</span>
          </button>
          <button
            type="button"
            onClick={() => setShowFollowingModal(true)}
            className="text-center hover:opacity-80 transition-opacity"
          >
            <span className="font-display font-bold text-base block">
              {formatNumber(currentUser.following)}
            </span>
            <span className="text-xs text-muted-foreground">Following</span>
          </button>
        </div>
      </div>

      <Separator />

      {/* Tab bar */}
      <div className="sticky top-14 z-30 bg-background/90 backdrop-blur-lg">
        <div className="flex items-center justify-between border-b border-border">
          <div className="flex flex-1">
            {(["posts", "likes", "media"] as const).map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => setActiveTab(tab)}
                className={cn(
                  "flex-1 py-3 text-xs font-semibold uppercase tracking-wider transition-all duration-150 relative capitalize",
                  activeTab === tab
                    ? "text-foreground"
                    : "text-muted-foreground hover:text-foreground",
                )}
              >
                {tab}
                {activeTab === tab && (
                  <span className="absolute bottom-0 left-1/2 -translate-x-1/2 h-0.5 w-8 rounded-full bg-primary" />
                )}
              </button>
            ))}
          </div>
          <button
            type="button"
            onClick={() => setViewMode((v) => (v === "list" ? "grid" : "list"))}
            className="p-3 text-muted-foreground hover:text-foreground transition-colors"
            aria-label="Toggle view"
          >
            {viewMode === "list" ? (
              <Grid3X3 className="h-4 w-4" />
            ) : (
              <List className="h-4 w-4" />
            )}
          </button>
        </div>
      </div>

      {/* Posts content */}
      {viewMode === "grid" ? (
        <PostGrid posts={displayPosts} />
      ) : (
        <div className="divide-y divide-border/40">
          {displayPosts.map((post) => (
            <ProfilePostItem key={post.id} post={post} />
          ))}
          {displayPosts.length === 0 && (
            <div className="py-16 text-center">
              <p className="text-muted-foreground text-sm">No posts yet.</p>
            </div>
          )}
        </div>
      )}

      {/* Followers Modal */}
      <Dialog open={showFollowersModal} onOpenChange={setShowFollowersModal}>
        <DialogContent className="max-w-sm rounded-2xl">
          <DialogHeader>
            <DialogTitle className="font-display">Followers</DialogTitle>
          </DialogHeader>
          <div className="space-y-3 max-h-72 overflow-y-auto scrollbar-thin">
            {users.map((user) => (
              <div key={user.id} className="flex items-center gap-3">
                <UserAvatar src={user.avatar} name={user.name} size="sm" />
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-semibold truncate">{user.name}</p>
                  <p className="text-xs text-muted-foreground">
                    @{user.handle}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </DialogContent>
      </Dialog>

      {/* Following Modal */}
      <Dialog open={showFollowingModal} onOpenChange={setShowFollowingModal}>
        <DialogContent className="max-w-sm rounded-2xl">
          <DialogHeader>
            <DialogTitle className="font-display">Following</DialogTitle>
          </DialogHeader>
          <div className="space-y-3 max-h-72 overflow-y-auto scrollbar-thin">
            {users
              .filter((u) => u.isFollowing)
              .map((user) => (
                <div key={user.id} className="flex items-center gap-3">
                  <UserAvatar src={user.avatar} name={user.name} size="sm" />
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-semibold truncate">
                      {user.name}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      @{user.handle}
                    </p>
                  </div>
                  <Button
                    variant="outline"
                    size="sm"
                    className="rounded-full text-xs h-7"
                  >
                    Following
                  </Button>
                </div>
              ))}
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}

function ProfilePostItem({ post }: { post: Post }) {
  return (
    <div className="px-4 py-3.5 hover:bg-muted/20 transition-colors cursor-pointer">
      <p className="text-sm leading-relaxed text-foreground mb-2">
        {post.content}
      </p>
      <div className="flex items-center gap-4 text-xs text-muted-foreground">
        <span className="flex items-center gap-1">
          <Heart
            className={cn(
              "h-3.5 w-3.5",
              post.isLiked &&
                "fill-[oklch(0.68_0.26_25)] text-[oklch(0.68_0.26_25)]",
            )}
          />
          {formatNumber(post.likeCount)}
        </span>
        <span>{formatNumber(post.commentCount)} comments</span>
        <span className="ml-auto">{post.timestamp}</span>
      </div>
    </div>
  );
}

function PostGrid({ posts }: { posts: Post[] }) {
  if (posts.length === 0) {
    return (
      <div className="py-16 text-center">
        <p className="text-muted-foreground text-sm">No posts yet.</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-3 gap-0.5 bg-border/30">
      {posts.map((post) => (
        <div
          key={post.id}
          className="aspect-square bg-card flex items-center justify-center p-3 cursor-pointer hover:bg-muted/50 transition-colors relative overflow-hidden"
        >
          <p className="text-xs text-muted-foreground text-center line-clamp-4 leading-relaxed">
            {post.content}
          </p>
          <div className="absolute inset-0 bg-foreground/0 hover:bg-foreground/5 transition-colors" />
        </div>
      ))}
    </div>
  );
}
