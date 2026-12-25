import { Priority } from "./enums/priority";
import { Status } from "./enums/status";

export interface CreateTicketFormValues {
  title: string;
  description: string;
  customer_name: string;
  customer_email: string;
  status: Status;
  priority: Priority;
}
