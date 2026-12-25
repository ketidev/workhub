import { Priority } from "../types/enums/priority";
import { Status } from "../types/enums/status";

export const statusOptions = [
  { label: "Open", value: Status.OPEN },
  { label: "In Progress", value: Status.IN_PROGRESS },
  { label: "Closed", value: Status.CLOSED },
];

export const priorityOptions = [
  { label: "Low", value: Priority.LOW },
  { label: "Medium", value: Priority.MEDIUM },
  { label: "High", value: Priority.HIGH },
];
