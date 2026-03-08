export const BASE_CATEGORIES = [
  "절약",
  "공부",
  "운동",
  "독서",
  "생활습관",
] as const;

export const CATEGORY_META: Record<
  string,
  { emoji: string; accent: string; subtle: string }
> = {
  절약: { emoji: "💸", accent: "#0F8A5F", subtle: "#DDF5EA" },
  공부: { emoji: "📘", accent: "#2E67F8", subtle: "#E4ECFF" },
  운동: { emoji: "🏃", accent: "#E27C3E", subtle: "#FFE9DB" },
  독서: { emoji: "📚", accent: "#7C53C3", subtle: "#EFE6FF" },
  생활습관: { emoji: "🌿", accent: "#4C8B57", subtle: "#E3F1E6" },
  커스텀: { emoji: "✨", accent: "#A35B35", subtle: "#F6E8DE" },
};
