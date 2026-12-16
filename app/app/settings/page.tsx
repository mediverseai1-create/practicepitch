import Link from "next/link";
import { saveSettings } from "@/app/actions/app";
import { ActionForm, type Field } from "@/components/app";
import { Title } from "@/components/blocks";
import { context } from "@/lib/context";

export default async function Settings() {
  const { me, org } = await context();
  const fields: Field[] = [{ name: "full_name", label: "Your name", value: me.full_name, required: true }];
  if (me.role === "owner") fields.push({ name: "org_name", label: "Organization name", value: org.name });
  return (<><Title sub={me.email}>Settings</Title><ActionForm action={saveSettings} submit="Save" fields={fields} className="card max-w-xl space-y-4" />
    <p className="copy mt-6"><Link href="/reset-password" className="underline">Change password</Link> · <Link href="/dsar-form" className="underline">Request or delete your data</Link></p></>);
}
