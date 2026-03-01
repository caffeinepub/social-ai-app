import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { Textarea } from "@/components/ui/textarea";
import { type Comment, type Post, formatNumber } from "@/data/mockData";
import { cn } from "@/lib/utils";
import {
  Bookmark,
  CheckCircle2,
  Heart,
  MessageCircle,
  MoreHorizontal,
  Repeat2,
  Send,
  X,
} from "lucide-react";
import { useRef, useState } from "react";
import { UserAvatar } from "./UserAvatar";

interface PostCardProps {
  post: Post;
  onLike: (postId: string) => void;
  onBookmark: (postId: string) => void;
  onShare: (postId: string) => void;
  onAddComment: (postId: string, content: string) => void;
}

export function PostCard({
  post,
  onLike,
  onBookmark,
  onShare,
  onAddComment,
}: PostCardProps) {
  const [showComments, setShowComments] = useState(false);
  const [commentText, setCommentText] = useState("");
  const [heartPulsing, setHeartPulsing] = useState(false);
  const heartRef = useRef<HTMLButtonElement>(null);

  function handleLike() {
    if (!heartPulsing) {
      setHeartPulsing(true);
      setTimeout(() => setHeartPulsing(false), 400);
    }
    onLike(post.id);
  }

  function handleSubmitComment() {
    if (!commentText.trim()) return;
    onAddComment(post.id, commentText.trim());
    setCommentText("");
  }

  return (
    <>
      <article className="bg-card border border-border rounded-xl p-4 shadow-card hover:shadow-card-hover transition-shadow duration-200">
        {/* Header */}
        <div className="flex items-start justify-between gap-3 mb-3">
          <div className="flex items-start gap-3">
            <UserAvatar
              src={post.author.avatar}
              name={post.author.name}
              size="sm"
            />
            <div className="min-w-0">
              <div className="flex items-center gap-1.5 flex-wrap">
                <span className="font-display font-semibold text-sm text-foreground leading-tight">
                  {post.author.name}
                </span>
                {post.author.verified && (
                  <CheckCircle2 className="h-3.5 w-3.5 text-primary shrink-0" />
                )}
                <span className="text-muted-foreground text-xs">
                  @{post.author.handle}
                </span>
                <span className="text-muted-foreground/50 text-xs">·</span>
                <span className="text-muted-foreground text-xs">
                  {post.timestamp}
                </span>
              </div>
            </div>
          </div>
          <Button
            variant="ghost"
            size="icon"
            className="h-8 w-8 shrink-0 text-muted-foreground hover:text-foreground -mt-1"
          >
            <MoreHorizontal className="h-4 w-4" />
          </Button>
        </div>

        {/* Content */}
        <p className="text-[0.9375rem] leading-relaxed text-foreground/95 mb-3 pl-12">
          {post.content}
        </p>

        {/* Engagement row — separated by a hairline */}
        <div className="border-t border-border/40 pt-2.5 mt-1 flex items-center justify-between">
          <div className="flex items-center gap-0.5">
            {/* Like */}
            <button
              type="button"
              ref={heartRef}
              onClick={handleLike}
              className={cn(
                "flex items-center gap-1.5 px-3 py-1.5 rounded-lg transition-colors duration-150 group",
                "text-muted-foreground hover:text-like hover:bg-[oklch(0.68_0.26_25/0.1)]",
                post.isLiked && "text-like",
              )}
            >
              <Heart
                className={cn(
                  "h-[18px] w-[18px] transition-all duration-150",
                  post.isLiked && "fill-current",
                  heartPulsing && "heart-pulse",
                )}
              />
              <span className="text-sm font-semibold tabular-nums">
                {formatNumber(post.likeCount)}
              </span>
            </button>

            {/* Comment */}
            <button
              type="button"
              onClick={() => setShowComments(true)}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg transition-colors duration-150 text-muted-foreground hover:text-primary hover:bg-primary/10"
            >
              <MessageCircle className="h-[18px] w-[18px]" />
              <span className="text-sm font-semibold tabular-nums">
                {formatNumber(post.commentCount)}
              </span>
            </button>

            {/* Share */}
            <button
              type="button"
              onClick={() => onShare(post.id)}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg transition-colors duration-150 text-muted-foreground hover:text-share hover:bg-[oklch(0.65_0.22_160/0.1)]"
            >
              <Repeat2 className="h-[18px] w-[18px]" />
              <span className="text-sm font-semibold tabular-nums">
                {formatNumber(post.shareCount)}
              </span>
            </button>
          </div>

          {/* Bookmark */}
          <button
            type="button"
            onClick={() => onBookmark(post.id)}
            className={cn(
              "flex items-center gap-1.5 px-3 py-1.5 rounded-lg transition-colors duration-150",
              "text-muted-foreground hover:text-bookmark hover:bg-[oklch(0.65_0.2_250/0.1)]",
              post.isBookmarked && "text-bookmark",
            )}
          >
            <Bookmark
              className={cn(
                "h-[18px] w-[18px]",
                post.isBookmarked && "fill-current",
              )}
            />
          </button>
        </div>
      </article>

      {/* Comments Sheet */}
      <Sheet open={showComments} onOpenChange={setShowComments}>
        <SheetContent side="bottom" className="h-[75vh] rounded-t-2xl">
          <SheetHeader className="pb-3 border-b border-border">
            <div className="flex items-center justify-between">
              <SheetTitle className="font-display text-base">
                {post.commentCount} Comments
              </SheetTitle>
              <Button
                variant="ghost"
                size="icon"
                className="h-8 w-8"
                onClick={() => setShowComments(false)}
              >
                <X className="h-4 w-4" />
              </Button>
            </div>
          </SheetHeader>

          <div className="flex flex-col h-[calc(100%-4rem)]">
            {/* Original post preview */}
            <div className="py-3 px-1 border-b border-border">
              <div className="flex items-start gap-2.5">
                <UserAvatar
                  src={post.author.avatar}
                  name={post.author.name}
                  size="xs"
                />
                <p className="text-sm text-foreground/80 line-clamp-2">
                  {post.content}
                </p>
              </div>
            </div>

            {/* Comments list */}
            <div className="flex-1 overflow-y-auto scrollbar-thin py-3 space-y-4">
              {post.comments.length === 0 ? (
                <div className="text-center py-8">
                  <MessageCircle className="h-10 w-10 text-muted-foreground/40 mx-auto mb-2" />
                  <p className="text-muted-foreground text-sm">
                    No comments yet. Start the conversation!
                  </p>
                </div>
              ) : (
                post.comments.map((comment) => (
                  <CommentItem key={comment.id} comment={comment} />
                ))
              )}
            </div>

            {/* Reply input */}
            <div className="pt-3 border-t border-border flex gap-2 items-end">
              <UserAvatar
                src="https://i.pravatar.cc/150?img=11"
                name="Alex Rivera"
                size="xs"
              />
              <div className="flex-1 relative">
                <Textarea
                  placeholder="Write a comment..."
                  value={commentText}
                  onChange={(e) => setCommentText(e.target.value)}
                  className="resize-none min-h-[40px] max-h-24 pr-10 text-sm py-2"
                  rows={1}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" && !e.shiftKey) {
                      e.preventDefault();
                      handleSubmitComment();
                    }
                  }}
                />
                <Button
                  size="icon"
                  onClick={handleSubmitComment}
                  disabled={!commentText.trim()}
                  className="absolute right-2 bottom-1.5 h-7 w-7"
                >
                  <Send className="h-3.5 w-3.5" />
                </Button>
              </div>
            </div>
          </div>
        </SheetContent>
      </Sheet>
    </>
  );
}

function CommentItem({ comment }: { comment: Comment }) {
  return (
    <div className="flex items-start gap-2.5">
      <UserAvatar
        src={comment.author.avatar}
        name={comment.author.name}
        size="xs"
      />
      <div className="flex-1 min-w-0">
        <div className="bg-muted/60 rounded-xl rounded-tl-sm px-3 py-2">
          <div className="flex items-center gap-1.5 mb-0.5">
            <span className="font-display font-semibold text-xs">
              {comment.author.name}
            </span>
            <span className="text-muted-foreground text-xs">
              @{comment.author.handle}
            </span>
          </div>
          <p className="text-sm text-foreground">{comment.content}</p>
        </div>
        <div className="flex items-center gap-3 mt-1 pl-1">
          <span className="text-xs text-muted-foreground">
            {comment.timestamp}
          </span>
          <button
            type="button"
            className="text-xs text-muted-foreground hover:text-like flex items-center gap-1"
          >
            <Heart className="h-3 w-3" />
            {comment.likeCount > 0 && <span>{comment.likeCount}</span>}
          </button>
          <button
            type="button"
            className="text-xs text-muted-foreground hover:text-primary"
          >
            Reply
          </button>
        </div>
      </div>
    </div>
  );
}
