export type Mission = {
  id: string;
  title: string;
  description: string | null;
  status: "pending" | "in_progress" | "completed";
  owner_id: string;
  created_at: string;
};
