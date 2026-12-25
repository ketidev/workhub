
"use client";

import { useRouter } from "next/navigation";
import { FormProvider, useForm } from "react-hook-form";

import {
  createTicketFields,
  defaultValues,
} from "@/features/tickets/constants/createTicketFields";
import {
  priorityOptions,
  statusOptions,
} from "@/features/tickets/constants/ticketSelectOptions";
import ticketService from "@/features/tickets/services/ticket.service";

import type { TicketRequest } from "@/features/tickets/types/ticket.request";

import BackButton from "@/shared/components/ui/BackButton";
import CustomSelect from "@/shared/components/ui/CustomSelect";
import DynamicInput from "@/shared/components/ui/Input";
import { useNotification } from "@/shared/providers/NotificationProvider";

export default function CreateTicketForm() {
  const router = useRouter();

  const methods = useForm<TicketRequest>({
    defaultValues,
  });

  const { notify } = useNotification()
  
  const onSubmit = async (data: TicketRequest) => {
    try {
      const payload: TicketRequest = { ...data };

      await ticketService.create(payload);

      methods.reset();
      notify("Ticket updated successfully!", "success");
      router.push("/tickets");
    } catch (error) {
      console.error("Failed to create ticket:", error);
    }
  };

  return (
    <div className="mx-auto flex w-full max-w-4xl flex-col gap-6">
      <BackButton />

      <div>
        <h1 className="text-2xl font-semibold tracking-tight text-gray-900">
          Create New Ticket
        </h1>

        <p className="mt-2 text-sm text-gray-500">
          Fill in the information below to create a new support ticket.
        </p>
      </div>

      <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm sm:p-8">
        <FormProvider {...methods}>
          <form
            onSubmit={methods.handleSubmit(onSubmit)}
            className="flex flex-col gap-6"
          >
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              {createTicketFields.map((field) => (
                <div key={field.name}>
                  <DynamicInput {...field} />
                </div>
              ))}
            </div>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <CustomSelect
                name="status"
                label="Status"
                placeholder="Select status"
                disabled
                options={statusOptions}
              />

              <CustomSelect
                name="priority"
                label="Priority"
                placeholder="Select priority"
                options={priorityOptions}
              />
            </div>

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
