import { UserAvatar } from "@/components/app/UserAvatar";
import { Button } from "@/components/ui/button";
import { type Notification, initialNotifications } from "@/data/mockData";
import { cn } from "@/lib/utils";
import {
  AtSign,
  CheckCheck,
  Heart,
  MessageCircle,
  UserPlus,
} from "lucide-react";
import { useState } from "react";

interface NotificationsPageProps {
  notifications: Notification[];
  onMarkRead: (id: string) => void;
  onMarkAllRead: () => void;
}

export function NotificationsPage({
  notifications,
  onMarkRead,
  onMarkAllRead,
}: NotificationsPageProps) {
  const unreadCount = notifications.filter((n) => !n.read).length;

  // Group by time
  const today = notifications.filter((n) =>
    ["2m ago", "15m ago", "1h ago", "2h ago", "3h ago", "4h ago"].includes(
      n.timestamp,
    ),
  );
  const thisWeek = notifications.filter((n) =>
    ["1d ago", "2d ago", "3d ago"].includes(n.timestamp),
  );
  const earlier = notifications.filter(
    (n) =>
      ["4d ago", "5d ago", "1w ago"].includes(n.timestamp) ||
      (!today.includes(n) && !thisWeek.includes(n)),
  );

  return (
    <div className="page-enter">
      {/* Header */}
      <div className="sticky top-14 z-30 bg-background/90 backdrop-blur-lg border-b border-border px-4 py-3 flex items-center justify-between">
        <div>
          <span className="font-display font-bold text-sm">Notifications</span>
          {unreadCount > 0 && (
            <span className="ml-2 text-xs text-primary font-medium">
              {unreadCount} new
            </span>
          )}
        </div>
        {unreadCount > 0 && (
          <Button
            variant="ghost"
            size="sm"
            className="text-xs text-primary hover:text-primary/80 h-7 gap-1"
            onClick={onMarkAllRead}
          >
            <CheckCheck className="h-3.5 w-3.5" />
            Mark all read
          </Button>
        )}
      </div>

      <div className="divide-y divide-border/40">
        {today.length > 0 && (
          <NotificationGroup
            title="Today"
            notifications={today}
            onMarkRead={onMarkRead}
          />
        )}
        {thisWeek.length > 0 && (
          <NotificationGroup
            title="This Week"
            notifications={thisWeek}
            onMarkRead={onMarkRead}
          />
        )}
        {earlier.length > 0 && (
          <NotificationGroup
            title="Earlier"
            notifications={earlier}
            onMarkRead={onMarkRead}
          />
        )}
        {notifications.length === 0 && (
          <div className="py-16 text-center">
            <div className="h-16 w-16 rounded-full bg-muted/60 flex items-center justify-center mx-auto mb-3">
              <CheckCheck className="h-7 w-7 text-muted-foreground/60" />
            </div>
            <p className="text-muted-foreground text-sm">
              You're all caught up!
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

function NotificationGroup({
  title,
  notifications,
  onMarkRead,
}: {
  title: string;
  notifications: Notification[];
  onMarkRead: (id: string) => void;
}) {
  return (
    <section>
      <div className="px-4 py-2.5 bg-muted/20">
        <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
          {title}
        </span>
      </div>
      <div className="divide-y divide-border/30">
        {notifications.map((notif) => (
          <NotificationItem
            key={notif.id}
            notification={notif}
            onMarkRead={onMarkRead}
          />
        ))}
      </div>
    </section>
  );
}

function NotificationItem({
  notification,
  onMarkRead,
}: {
  notification: Notification;
  onMarkRead: (id: string) => void;
}) {
  const iconConfig = {
    like: {
      icon: Heart,
      bg: "bg-[oklch(0.68_0.26_25/0.12)]",
      color: "text-[oklch(0.68_0.26_25)]",
    },
    comment: {
      icon: MessageCircle,
      bg: "bg-primary/10",
      color: "text-primary",
    },
    follow: {
      icon: UserPlus,
      bg: "bg-[oklch(0.65_0.2_310/0.1)]",
      color: "text-[oklch(0.65_0.2_310)]",
    },
    mention: {
      icon: AtSign,
      bg: "bg-[oklch(0.65_0.22_140/0.1)]",
      color: "text-[oklch(0.62_0.22_140)]",
    },
  };

  const config = iconConfig[notification.type];
  const Icon = config.icon;

  return (
    <button
      type="button"
      className={cn(
        "w-full flex items-start gap-3 px-4 py-3.5 text-left transition-colors duration-150 hover:bg-muted/30",
        !notification.read && "bg-primary/[0.04]",
      )}
      onClick={() => onMarkRead(notification.id)}
    >
      {/* Avatar with notification badge */}
      <div className="relative shrink-0">
        <UserAvatar
          src={notification.actor.avatar}
          name={notification.actor.name}
          size="sm"
        />
        <div
          className={cn(
            "absolute -bottom-1 -right-1 h-5 w-5 rounded-full flex items-center justify-center ring-2 ring-background",
            config.bg,
          )}
        >
          <Icon className={cn("h-2.5 w-2.5", config.color)} />
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 min-w-0">
        <p className="text-sm leading-snug">
          <span className="font-semibold text-foreground">
            {notification.actor.name}
          </span>{" "}
          <span className="text-muted-foreground">{notification.message}</span>
        </p>
        {notification.preview && (
          <p className="text-xs text-muted-foreground/70 mt-0.5 truncate italic">
            "{notification.preview}"
          </p>
        )}
        <span className="text-xs text-muted-foreground/60 mt-0.5 block">
          {notification.timestamp}
        </span>
      </div>

      {/* Unread dot */}
      {!notification.read && (
        <div className="h-2 w-2 rounded-full bg-primary mt-2 shrink-0" />
      )}
    </button>
  );
}
