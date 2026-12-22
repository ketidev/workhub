
"use client";

import { useRouter } from "next/navigation";
import { FormProvider, useForm } from "react-hook-form";

import ticketService from "@/features/tickets/services/ticket.service";
import { Priority } from "@/features/tickets/types/enums/priority";
import { Status } from "@/features/tickets/types/enums/status";
import { CreateTicketPayload } from "@/features/tickets/types/ticket.request";
import { CreateTicketFormValues } from "@/features/tickets/types/ticketForm";

import { createTicketFields, defaultValues } from "@/features/tickets/constants/createTicketFields";
import BackButton from "@/shared/components/ui/BackButton";
import DynamicInput from "@/shared/components/ui/Input";

export default function CreateTicketForm() {
  const router = useRouter();

  const methods = useForm<CreateTicketFormValues>({
    defaultValues,
  });

  const onSubmit = async (data: CreateTicketFormValues) => {
    try {
      const payload: CreateTicketPayload = {
        ...data,
        status: Status.OPEN,
        priority: Priority.LOW,
      };

      await ticketService.create(payload);

      methods.reset();
      router.push("/tickets");
    } catch (error) {
      console.error("Failed to create ticket:", error);
    }
  };

  return (
    <div className="flex flex-col gap-6">
      <BackButton />

      <FormProvider {...methods}>
        <form
          onSubmit={methods.handleSubmit(onSubmit)}
          className="flex flex-col gap-4"
        >
          {createTicketFields.map((field) => (
            <DynamicInput key={field.name} {...field} />
          ))}

          <button
            type="submit"
            disabled={methods.formState.isSubmitting}
            className="h-11 rounded-xl bg-blue-600 px-5 text-sm font-medium text-white transition-colors hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50"
          >
            {methods.formState.isSubmitting ? "Submitting..." : "Submit"}
          </button>
        </form>
      </FormProvider>
    </div>
  );
}
