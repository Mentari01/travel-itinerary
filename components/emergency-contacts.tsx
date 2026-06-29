import { Phone, ShieldAlert } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import type { EmergencyContact } from "@/lib/types";

export function EmergencyContacts({ contacts }: { contacts: EmergencyContact[] }) {
  if (!contacts || contacts.length === 0) return null;

  return (
    <Card className="border-destructive/20 bg-destructive/[0.03]">
      <CardHeader className="pb-3">
        <CardTitle className="flex items-center gap-2 text-base">
          <ShieldAlert className="h-4 w-4 text-destructive" />
          緊急聯絡資訊
        </CardTitle>
      </CardHeader>
      <CardContent className="grid gap-2.5 pt-0 sm:grid-cols-2">
        {contacts.map((c) => (
          <a
            key={c.label}
            href={`tel:${c.number.replace(/[^+\d]/g, "")}`}
            className="flex items-center justify-between gap-3 rounded-xl bg-card px-3.5 py-2.5 shadow-softer transition-colors hover:bg-accent"
          >
            <span>
              <span className="block text-sm font-medium text-foreground">{c.label}</span>
              {c.note && <span className="block text-[11px] text-muted-foreground">{c.note}</span>}
            </span>
            <span className="flex items-center gap-1.5 font-display text-sm font-semibold text-primary">
              <Phone className="h-3.5 w-3.5" />
              {c.number}
            </span>
          </a>
        ))}
      </CardContent>
    </Card>
  );
}
