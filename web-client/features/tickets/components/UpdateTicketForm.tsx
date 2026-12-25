
"use client";

import { useRouter } from "next/navigation";
import { FormProvider, useForm } from "react-hook-form";

import {
  createTicketFields
} from "@/features/tickets/constants/createTicketFields";
import {
  priorityOptions,
  statusOptions,
} from "@/features/tickets/constants/ticketSelectOptions";
import ticketService from "@/features/tickets/services/ticket.service";

import type { TicketRequest } from "@/features/tickets/types/ticket.request";

import CustomSelect from "@/shared/components/ui/CustomSelect";
import DynamicInput from "@/shared/components/ui/Input";
import { Ticket } from "../types/ticket.types";

interface UpdateTicketFormProps {
  ticket: Ticket;
}

export default function UpdateTicketForm({
  ticket,
}: UpdateTicketFormProps) {

  const router = useRouter();

  
  const methods = useForm<TicketRequest>({
    defaultValues: {
        title: ticket.title,
        description: ticket.description ?? "",
        customer_name: ticket.customer_name,
        customer_email: ticket.customer_email,
        status: ticket.status,
        priority: ticket.priority,
    },
    });

    console.log({
    ticketStatus: ticket.status,
    ticketPriority: ticket.priority,
    formValues: methods.getValues(),
  });

  const onSubmit = async (data: TicketRequest) => {
    try {
        const payload: TicketRequest = { ...data };

        console.log("Update Ticket ID:", ticket.id);
        console.log("Update Payload:", payload);

        const response = await ticketService.update(ticket.id, payload);

        console.log("Update Response:", response);
    } catch (error) {
        console.error("Update Error:", error);
    }
    };

  return (
    <div className="mx-auto flex w-full max-w-4xl flex-col gap-6">

      <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm sm:p-8">
        <FormProvider {...methods}>
          <form
            onSubmit={methods.handleSubmit(onSubmit)}
            className="flex flex-col gap-6"
          >
            {/* Ticket information */}
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              {createTicketFields.map((field) => (
                <div key={field.name}>
                  <DynamicInput {...field} />
                </div>
              ))}
            </div>

            {/* Ticket status and priority */}
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <CustomSelect
                name="status"
                label="Status"
                placeholder="Select status"
                options={statusOptions}
              />

              <CustomSelect
                name="priority"
                label="Priority"
                placeholder="Select priority"
                options={priorityOptions}
              />
            </div>

            {/* Submit button */}
            <div className="flex justify-end pt-5">
              <button
                type="submit"
                disabled={methods.formState.isSubmitting}
                className="h-11 min-w-36 rounded-xl bg-blue-600 px-6 text-sm font-medium text-white transition-colors hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50"
              >
                {methods.formState.isSubmitting ? "Saving..." : "Save"}
              </button>
            </div>
          </form>
        </FormProvider>
      </div>
    </div>
  );
}
