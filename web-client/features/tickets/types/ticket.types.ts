export interface Ticket {
  id: string;
  title: string;
  description: string | null;
  customer_name: string;
  customer_email: string;
  status: "open" | "in_progress" | "closed";
  priority: "low" | "medium" | "high";
  created_at: string;
  updated_at: string;
}
