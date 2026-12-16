import { askScout } from "@/app/actions/app";
import { ActionForm } from "@/components/app";
import { Title } from "@/components/blocks";
export default function Scout() {
  return (<><Title sub="Ask about your sessions, skills and deals. Scout answers from your records and can make mistakes.">Ask Scout</Title>
    <ActionForm action={askScout} submit="Ask" pendingText="Thinking…" className="card max-w-3xl space-y-4" fields={[{ name: "question", label: "Question", type: "textarea", required: true, placeholder: "Which skill should I practice this week, and why?" }]} /></>);
}
