import { NewPostModal } from "@/components/app/NewPostModal";
import { PostCard } from "@/components/app/PostCard";
import { StoriesRow } from "@/components/app/StoriesRow";
import { Button } from "@/components/ui/button";
import { type Post, currentUser } from "@/data/mockData";
import { cn } from "@/lib/utils";
import { Plus } from "lucide-react";
import { useState } from "react";

interface HomePageProps {
  posts: Post[];
  onLike: (postId: string) => void;
  onBookmark: (postId: string) => void;
  onShare: (postId: string) => void;
  onAddComment: (postId: string, content: string) => void;
  onAddPost: (content: string) => void;
}

export function HomePage({
  posts,
  onLike,
  onBookmark,
  onShare,
  onAddComment,
  onAddPost,
}: HomePageProps) {
  const [activeTab, setActiveTab] = useState<"foryou" | "following">("foryou");
  const [showNewPost, setShowNewPost] = useState(false);

  const displayPosts =
    activeTab === "following"
      ? posts.filter((p) => p.author.isFollowing)
      : posts;

  return (
    <div className="page-enter">
      {/* Feed tabs */}
      <div className="sticky top-14 z-30 bg-background/90 backdrop-blur-lg border-b border-border">
        <div className="flex">
          {(["foryou", "following"] as const).map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => setActiveTab(tab)}
              className={cn(
                "flex-1 py-3.5 text-sm font-semibold transition-all duration-150 relative",
                activeTab === tab
                  ? "text-foreground"
                  : "text-muted-foreground hover:text-foreground",
              )}
            >
              {tab === "foryou" ? "For You" : "Following"}
              {activeTab === tab && (
                <span className="absolute bottom-0 left-1/2 -translate-x-1/2 h-0.5 w-12 rounded-full bg-primary" />
              )}
            </button>
          ))}
        </div>
      </div>

      {/* Stories row */}
      <StoriesRow />

      {/* New post quick input */}
      <div className="px-4 py-3 border-b border-border bg-card/40">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => setShowNewPost(true)}
            className="shrink-0"
          >
            <img
              src={currentUser.avatar}
              alt={currentUser.name}
              className="h-9 w-9 rounded-full object-cover ring-2 ring-border"
            />
          </button>
          <button
            type="button"
            onClick={() => setShowNewPost(true)}
            className="flex-1 text-left text-sm text-muted-foreground/70 bg-muted/50 rounded-full px-4 py-2.5 hover:bg-muted/80 transition-colors"
          >
            What's on your mind?
          </button>
        </div>
      </div>

      {/* Posts feed */}
      <div className="px-3 py-3 space-y-3">
        {displayPosts.length === 0 ? (
          <div className="py-16 text-center">
            <p className="text-muted-foreground text-sm">No posts to show.</p>
            <p className="text-muted-foreground/60 text-xs mt-1">
              Follow some people to see their posts here!
            </p>
          </div>
        ) : (
          displayPosts.map((post) => (
            <PostCard
              key={post.id}
              post={post}
              onLike={onLike}
              onBookmark={onBookmark}
              onShare={onShare}
              onAddComment={onAddComment}
            />
          ))
        )}
      </div>

      {/* FAB for new post */}
      <Button
        onClick={() => setShowNewPost(true)}
        className="fixed bottom-20 right-4 h-12 w-12 rounded-full shadow-glow shadow-card p-0 z-30"
        aria-label="Create new post"
      >
        <Plus className="h-5 w-5" strokeWidth={2.5} />
      </Button>

      <NewPostModal
        open={showNewPost}
        onClose={() => setShowNewPost(false)}
        onSubmit={onAddPost}
      />
    </div>
  );
}
