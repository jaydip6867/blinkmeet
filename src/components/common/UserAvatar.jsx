import React from "react";
import { getAvatarSrc } from "../../lib/avatars";

/**
 * Renders a member avatar image (uploaded photo, Google photo, or preset avatar)
 * with an initial-letter fallback styled with the member's avatarColor.
 */
export function UserAvatar({
  user,
  sizeClass = "h-10 w-10",
  roundedClass = "rounded-full",
  textClass = "text-sm",
  className = "",
  fallbackSrc = null,
}) {
  const src = getAvatarSrc(user, fallbackSrc);
  const initial = user?.name?.[0]?.toUpperCase() || "U";

  if (src) {
    return (
      <img
        src={src}
        alt={user?.name ? `${user.name} avatar` : "User avatar"}
        className={`${sizeClass} shrink-0 ${roundedClass} object-cover ${className}`}
      />
    );
  }

  return (
    <div
      className={`flex ${sizeClass} shrink-0 items-center justify-center ${roundedClass} font-bold text-white ${textClass} ${className}`}
      style={{ backgroundColor: user?.avatarColor || "#53429b" }}
    >
      {initial}
    </div>
  );
}
