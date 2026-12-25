
import { DynamicInputProps } from "@/shared/types/form/dynamic-input";
import { PriorityEnum } from "../types/enums/priority";
import { StatusEnum } from "../types/enums/status";
import { CreateTicketFormValues } from "../types/ticketForm";

export const createTicketFields: DynamicInputProps[] = [
  {
    mode: "form",
    name: "title",
    label: "Title",
    placeholder: "Enter title",
    required: true,
  },
  {
    mode: "form",
    name: "description",
    label: "Description",
    placeholder: "Enter description",
    required: true,
  },
  {
    mode: "form",
    name: "customer_name",
    label: "Customer Name",
    placeholder: "Enter customer name",
    required: true,
  },
  {
    mode: "form",
    name: "customer_email",
    type: "email",
    label: "Email",
    placeholder: "Enter email",
    required: true,
  },
];


export const defaultValues: CreateTicketFormValues = {
  title: "",
  description: "",
  customer_name: "",
  customer_email: "",
  status: StatusEnum.OPEN,
  priority: PriorityEnum.LOW,
};