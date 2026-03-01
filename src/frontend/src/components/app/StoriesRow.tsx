import { currentUser, users } from "@/data/mockData";
import { cn } from "@/lib/utils";
import { Plus } from "lucide-react";
import { useEffect, useState } from "react";

const STORY_USERS = users.slice(0, 7);

// Gradient colors per user for their story overlay background
const overlayGradients = [
  "from-[oklch(0.45_0.25_270)] to-[oklch(0.55_0.22_310)]",
  "from-[oklch(0.45_0.24_25)] to-[oklch(0.50_0.22_350)]",
  "from-[oklch(0.40_0.22_200)] to-[oklch(0.50_0.20_240)]",
  "from-[oklch(0.42_0.22_140)] to-[oklch(0.50_0.20_180)]",
  "from-[oklch(0.45_0.22_60)] to-[oklch(0.52_0.20_100)]",
  "from-[oklch(0.40_0.20_310)] to-[oklch(0.50_0.22_270)]",
  "from-[oklch(0.44_0.22_320)] to-[oklch(0.50_0.20_360)]",
];

interface StoryOverlayProps {
  userId: string;
  userName: string;
  userAvatar: string;
  gradientClass: string;
  onClose: () => void;
}

function StoryOverlay({
  userName,
  userAvatar,
  gradientClass,
  onClose,
}: StoryOverlayProps) {
  useEffect(() => {
    const timer = setTimeout(onClose, 3000);
    return () => clearTimeout(timer);
  }, [onClose]);

  return (
    <dialog
      open
      className={cn(
        "fixed inset-0 z-50 flex flex-col items-center justify-center bg-gradient-to-br w-full h-full max-w-none max-h-none m-0 p-0 border-none",
        gradientClass,
      )}
      onClick={onClose}
      onKeyDown={(e) => e.key === "Escape" && onClose()}
      aria-label="Story viewer — tap to close"
    >
      {/* Progress bar */}
      <div className="absolute top-0 left-0 right-0 h-1 bg-white/20">
        <div className="h-full bg-white/80 story-progress-bar rounded-full" />
      </div>

      {/* Close hint */}
      <p className="absolute top-5 right-4 text-white/60 text-xs">
        Tap to close
      </p>

      {/* Avatar */}
      <div className="mb-5">
        <img
          src={userAvatar}
          alt={userName}
          className="h-24 w-24 rounded-full object-cover ring-4 ring-white/40 shadow-[0_0_40px_oklch(0_0_0/0.4)]"
        />
      </div>

      <p className="font-display font-bold text-2xl text-white tracking-tight drop-shadow-lg">
        {userName}
      </p>
      <p className="text-white/60 text-sm mt-1">just posted a story</p>
    </dialog>
  );
}

export function StoriesRow() {
  const [seenStories, setSeenStories] = useState<Set<string>>(new Set());
  const [activeStory, setActiveStory] = useState<{
    userId: string;
    userName: string;
    userAvatar: string;
    gradientClass: string;
  } | null>(null);

  function openStory(
    userId: string,
    userName: string,
    userAvatar: string,
    gradientIdx: number,
  ) {
    setActiveStory({
      userId,
      userName,
      userAvatar,
      gradientClass: overlayGradients[gradientIdx % overlayGradients.length],
    });
    setSeenStories((prev) => new Set(prev).add(userId));
  }

  function closeStory() {
    setActiveStory(null);
  }

  return (
    <>
      <div className="border-b border-border/60 bg-card/20">
        <div className="flex gap-4 overflow-x-auto scrollbar-thin px-4 py-3 no-scrollbar">
          {/* Your Story */}
          <button
            type="button"
            className="flex flex-col items-center gap-1.5 shrink-0 group"
            aria-label="Add your story"
          >
            <div className="relative">
              {/* Gray dashed ring for "add story" */}
              <div className="h-[62px] w-[62px] rounded-full p-[2px] bg-muted/60 border-2 border-dashed border-border">
                <img
                  src={currentUser.avatar}
                  alt={currentUser.name}
                  className="h-full w-full rounded-full object-cover"
                />
              </div>
              {/* Plus badge */}
              <div className="absolute -bottom-0.5 -right-0.5 h-5 w-5 rounded-full bg-primary flex items-center justify-center ring-2 ring-card shadow-glow-sm">
                <Plus className="h-3 w-3 text-white" strokeWidth={3} />
              </div>
            </div>
            <span className="text-[11px] font-medium text-muted-foreground w-[62px] text-center truncate">
              Your Story
            </span>
          </button>

          {/* Other users' stories */}
          {STORY_USERS.map((user, idx) => {
            const seen = seenStories.has(user.id);
            return (
              <button
                key={user.id}
                type="button"
                onClick={() => openStory(user.id, user.name, user.avatar, idx)}
                className="flex flex-col items-center gap-1.5 shrink-0 group"
                aria-label={`${user.name}'s story`}
              >
                <div
                  className={cn(
                    "h-[62px] w-[62px] rounded-full p-[2.5px]",
                    seen ? "bg-border" : "story-ring",
                  )}
                >
                  <div className="h-full w-full rounded-full p-[1.5px] bg-background">
                    <img
                      src={user.avatar}
                      alt={user.name}
                      className="h-full w-full rounded-full object-cover"
                    />
                  </div>
                </div>
                <span
                  className={cn(
                    "text-[11px] font-medium w-[62px] text-center truncate",
                    seen ? "text-muted-foreground/60" : "text-foreground/80",
                  )}
                >
                  {user.name.split(" ")[0]}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Story Overlay */}
      {activeStory && (
        <StoryOverlay
          userId={activeStory.userId}
          userName={activeStory.userName}
          userAvatar={activeStory.userAvatar}
          gradientClass={activeStory.gradientClass}
          onClose={closeStory}
        />
      )}
    </>
  );
}
