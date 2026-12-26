import { PriorityEnum } from "./enums/priority";
import { StatusEnum } from "./enums/status";

export interface CreateTicketFormValues {
  title: string;
  description: string;
  customer_name: string;
  customer_email: string;
  status: StatusEnum;
  priority: PriorityEnum;
}
