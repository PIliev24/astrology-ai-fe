"use client";

import { useState, useEffect } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import * as z from "zod";
import { format } from "date-fns";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  Drawer,
  DrawerContent,
  DrawerHeader,
  DrawerTitle,
  DrawerDescription,
  DrawerFooter,
  DrawerTrigger,
  DrawerClose,
} from "@/components/ui/drawer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage, FormDescription } from "@/components/ui/form";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { DateTimePicker } from "@/components/ui/date-time-picker";
import { useCreateBirthChart } from "@/hooks";
import { useIsMobile } from "@/hooks/useIsMobile";
import { Plus, Loader2 } from "lucide-react";
import { mutate } from "swr";
import { HOOK_KEYS } from "@/constants";
import { SORTED_COUNTRIES } from "@/constants/countries";

const createChartSchema = z.object({
  name: z.string().min(1, "Name is required"),
  birth_datetime: z.date({
    message: "Birth date and time is required",
  }),
  city: z.string().min(1, "City is required"),
  country: z.string().min(1, "Country is required"),
});

type CreateChartFormValues = z.infer<typeof createChartSchema>;

interface CreateChartDialogProps {
  children?: React.ReactNode;
  forceOpen?: boolean;
}

function CreateChartForm({
  form,
  onSubmit,
  isCreating,
  forceOpen,
  onClose,
}: {
  form: ReturnType<typeof useForm<CreateChartFormValues>>;
  onSubmit: (values: CreateChartFormValues) => Promise<void>;
  isCreating: boolean;
  forceOpen: boolean;
  onClose: () => void;
}) {
  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-5">
        <FormField
          control={form.control}
          name="name"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Name</FormLabel>
              <FormControl>
                <Input placeholder="John Doe" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="birth_datetime"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Birth Date & Time</FormLabel>
              <FormControl>
                <DateTimePicker value={field.value} onChange={field.onChange} />
              </FormControl>
              <FormDescription>Select the date and time of birth</FormDescription>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="city"
          render={({ field }) => (
            <FormItem>
              <FormLabel>City</FormLabel>
              <FormControl>
                <Input placeholder="London" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="country"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Country</FormLabel>
              <Select onValueChange={field.onChange} value={field.value}>
                <FormControl>
                  <SelectTrigger>
                    <SelectValue placeholder="Select a country" />
                  </SelectTrigger>
                </FormControl>
                <SelectContent>
                  {SORTED_COUNTRIES.map((country) => (
                    <SelectItem key={country.code} value={country.code}>
                      {country.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <FormMessage />
            </FormItem>
          )}
        />

        <div className="flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
          {!forceOpen && (
            <Button type="button" variant="outline" onClick={onClose}>
              Cancel
            </Button>
          )}
          <Button type="submit" disabled={isCreating} className="min-w-[100px]">
            {isCreating ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Creating...
              </>
            ) : (
              "Create Chart"
            )}
          </Button>
        </div>
      </form>
    </Form>
  );
}

export function CreateChartDialog({ children, forceOpen = false }: CreateChartDialogProps) {
  const [open, setOpen] = useState(forceOpen);
  const { createChart, isCreating } = useCreateBirthChart();
  const isMobile = useIsMobile();

  useEffect(() => {
    if (forceOpen) {
      setTimeout(() => setOpen(true), 0);
    }
  }, [forceOpen]);

  const form = useForm<CreateChartFormValues>({
    resolver: zodResolver(createChartSchema),
    defaultValues: {
      name: "",
      birth_datetime: undefined,
      city: "",
      country: "",
    },
  });

  const onSubmit = async (values: CreateChartFormValues) => {
    try {
      const formattedDate = format(values.birth_datetime, "dd-MMM-yyyy HH:mm");
      await createChart({
        ...values,
        birth_datetime: formattedDate,
      });
      mutate(HOOK_KEYS.BIRTH_CHARTS);
      form.reset();
      if (!forceOpen) {
        setOpen(false);
      }
    } catch (error) {
      console.error("Failed to create chart:", error);
    }
  };

  const handleOpenChange = (newOpen: boolean) => {
    if (forceOpen && !newOpen) return;
    setOpen(newOpen);
  };

  const trigger = !forceOpen
    ? children || (
        <Button>
          <Plus className="h-4 w-4 mr-2" />
          Create Chart
        </Button>
      )
    : null;

  if (isMobile) {
    return (
      <Drawer open={open} onOpenChange={handleOpenChange}>
        {trigger && <DrawerTrigger asChild>{trigger}</DrawerTrigger>}
        <DrawerContent className="px-4 pb-6">
          <DrawerHeader className="px-0">
            <DrawerTitle className="text-xl">Create Birth Chart</DrawerTitle>
            <DrawerDescription>
              {forceOpen
                ? "Create your first birth chart to get started"
                : "Enter birth information to generate a chart."}
            </DrawerDescription>
          </DrawerHeader>
          <CreateChartForm
            form={form}
            onSubmit={onSubmit}
            isCreating={isCreating}
            forceOpen={forceOpen}
            onClose={() => setOpen(false)}
          />
        </DrawerContent>
      </Drawer>
    );
  }

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      {trigger && <DialogTrigger asChild>{trigger}</DialogTrigger>}
      <DialogContent className="sm:max-w-[500px]">
        <DialogHeader>
          <DialogTitle className="text-2xl">Create Birth Chart</DialogTitle>
          <DialogDescription>
            {forceOpen
              ? "Create your first birth chart to get started"
              : "Enter the birth information to generate a new astrological chart."}
          </DialogDescription>
        </DialogHeader>
        <CreateChartForm
          form={form}
          onSubmit={onSubmit}
          isCreating={isCreating}
          forceOpen={forceOpen}
          onClose={() => setOpen(false)}
        />
      </DialogContent>
    </Dialog>
  );
}
