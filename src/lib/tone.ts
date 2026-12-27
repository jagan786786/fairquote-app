export type Tone = "primary" | "success" | "warning" | "danger" | "neutral";

/** Background and icon colour of a small icon tile. */
export const toneChip: Record<Tone, string> = {
  primary: "bg-accent text-primary",
  success: "bg-success-soft text-success",
  warning: "bg-warning-soft text-warning",
  danger: "bg-danger-soft text-danger",
  neutral: "bg-muted text-muted-foreground",
};
