import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Separator } from "@/components/ui/separator";
import { Textarea } from "@/components/ui/textarea";
import { currentUser } from "@/data/mockData";
import { Image, MapPin, Smile, X } from "lucide-react";
import { useState } from "react";
import { UserAvatar } from "./UserAvatar";

const MAX_CHARS = 280;

interface NewPostModalProps {
  open: boolean;
  onClose: () => void;
  onSubmit: (content: string) => void;
}

export function NewPostModal({ open, onClose, onSubmit }: NewPostModalProps) {
  const [content, setContent] = useState("");

  function handleSubmit() {
    if (!content.trim()) return;
    onSubmit(content.trim());
    setContent("");
    onClose();
  }

  const remaining = MAX_CHARS - content.length;
  const isOverLimit = remaining < 0;
  const isNearLimit = remaining <= 20;

  return (
    <Dialog open={open} onOpenChange={(v) => !v && onClose()}>
      <DialogContent className="max-w-[95vw] sm:max-w-lg p-0 gap-0 overflow-hidden rounded-2xl">
        <DialogHeader className="px-4 pt-4 pb-3">
          <div className="flex items-center justify-between">
            <DialogTitle className="font-display text-base">
              New Post
            </DialogTitle>
            <Button
              variant="ghost"
              size="icon"
              className="h-8 w-8"
              onClick={onClose}
            >
              <X className="h-4 w-4" />
            </Button>
          </div>
        </DialogHeader>

        <Separator />

        <div className="p-4">
          <div className="flex gap-3">
            <UserAvatar
              src={currentUser.avatar}
              name={currentUser.name}
              size="sm"
            />
            <div className="flex-1 min-w-0">
              <Textarea
                placeholder="What's on your mind?"
                value={content}
                onChange={(e) => setContent(e.target.value)}
                className="resize-none border-none bg-transparent p-0 text-base placeholder:text-muted-foreground/60 focus-visible:ring-0 min-h-[100px]"
                maxLength={MAX_CHARS + 10}
                autoFocus
              />
            </div>
          </div>

          {/* Toolbar */}
          <div className="flex items-center justify-between mt-4 pt-3 border-t border-border">
            <div className="flex items-center gap-1">
              <Button
                variant="ghost"
                size="icon"
                className="h-8 w-8 text-primary"
              >
                <Image className="h-4 w-4" />
              </Button>
              <Button
                variant="ghost"
                size="icon"
                className="h-8 w-8 text-primary"
              >
                <Smile className="h-4 w-4" />
              </Button>
              <Button
                variant="ghost"
                size="icon"
                className="h-8 w-8 text-primary"
              >
                <MapPin className="h-4 w-4" />
              </Button>
            </div>

            <div className="flex items-center gap-3">
              {content.length > 0 && (
                <div className="flex items-center gap-2">
                  {/* Progress ring approximation */}
                  <span
                    className={cn(
                      "text-xs font-mono font-medium tabular-nums",
                      isOverLimit
                        ? "text-destructive"
                        : isNearLimit
                          ? "text-[oklch(0.75_0.18_70)]"
                          : "text-muted-foreground",
                    )}
                  >
                    {remaining}
                  </span>
                </div>
              )}
              <Button
                onClick={handleSubmit}
                disabled={!content.trim() || isOverLimit}
                className="rounded-full h-8 px-4 text-sm font-semibold"
              >
                Post
              </Button>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}

// Need to import cn
function cn(...classes: (string | boolean | undefined | null)[]) {
  return classes.filter(Boolean).join(" ");
}
