import { STAGES } from "@/lib/defaults";
import type { Field } from "./app";
export const dealFields = (d?: { id: string; name: string; account: string; stage: string; value: number; notes: string }): Field[] => [
  { name: "id", label: "", type: "hidden", value: d?.id ?? "" }, { name: "name", label: "Deal name", value: d?.name, required: true }, { name: "account", label: "Account", value: d?.account, required: true },
  { name: "stage", label: "Stage", type: "select", options: STAGES, value: d?.stage }, { name: "value", label: "Value", type: "number", value: d?.value ?? 0 }, { name: "notes", label: "Notes", type: "textarea", value: d?.notes },
];
