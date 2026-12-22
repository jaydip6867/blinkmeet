import { resolveAssetUrl } from "./api";
import avatar1 from "../assets/avtar/avatar1.png";
import avatar2 from "../assets/avtar/avatar2.png";
import avatar3 from "../assets/avtar/avatar3.png";
import avatar4 from "../assets/avtar/avatar4.png";
import avatar5 from "../assets/avtar/avatar5.png";
import avatar6 from "../assets/avtar/avatar6.png";
import avatar7 from "../assets/avtar/avatar7.png";
import avatar8 from "../assets/avtar/avatar8.png";
import avatar9 from "../assets/avtar/avatar9.png";
import avatar10 from "../assets/avtar/avatar10.png";
import avatar11 from "../assets/avtar/avatar11.png";
import avatar12 from "../assets/avtar/avatar12.png";
import avatar13 from "../assets/avtar/avatar13.png";

export const AVATARS = {
  "avatar1.png": avatar1,
  "avatar2.png": avatar2,
  "avatar3.png": avatar3,
  "avatar4.png": avatar4,
  "avatar5.png": avatar5,
  "avatar6.png": avatar6,
  "avatar7.png": avatar7,
  "avatar8.png": avatar8,
  "avatar9.png": avatar9,
  "avatar10.png": avatar10,
  "avatar11.png": avatar11,
  "avatar12.png": avatar12,
  "avatar13.png": avatar13,
};

export const DEFAULT_AVATAR = avatar1;

/**
 * Resolve a member's uploaded/Google avatarUrl or preset avatar filename.
 */
export function getAvatarSrc(person, fallback = null) {
  if (!person) return fallback;
  return resolveAssetUrl(person.avatarUrl) || AVATARS[person.avatar] || fallback;
}
