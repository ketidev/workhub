import { PriorityEnum } from "../types/enums/priority";
import { StatusEnum } from "../types/enums/status";

export const statusOptions = [
  { label: "Open", value: StatusEnum.OPEN },
  { label: "In Progress", value: StatusEnum.IN_PROGRESS },
  { label: "Closed", value: StatusEnum.CLOSED },
];

export const priorityOptions = [
  { label: "Low", value: PriorityEnum.LOW },
  { label: "Medium", value: PriorityEnum.MEDIUM },
  { label: "High", value: PriorityEnum.HIGH },
  { label: "Urgent", value: PriorityEnum.URGENT },
];
