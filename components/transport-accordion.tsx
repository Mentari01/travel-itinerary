"use client";

import { TrainFront, Footprints, Bus, Car, Ship, ArrowRightLeft, Clock3 } from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import type { TransportInfo } from "@/lib/types";

function methodIcon(label: string) {
  const l = label.toLowerCase();
  if (l.includes("jr") || l.includes("地鐵") || l.includes("metro") || l.includes("電車"))
    return TrainFront;
  if (l.includes("步行") || l.includes("walk")) return Footprints;
  if (l.includes("巴士") || l.includes("bus")) return Bus;
  if (l.includes("計程車") || l.includes("taxi") || l.includes("車程")) return Car;
  if (l.includes("船") || l.includes("ferry")) return Ship;
  return TrainFront;
}

export function TransportAccordion({ transport }: { transport: TransportInfo }) {
  return (
    <Accordion type="single" collapsible className="w-full">
      <AccordionItem value="transport">
        <AccordionTrigger>
          <span className="flex items-center gap-1.5">
            <TrainFront className="h-3.5 w-3.5" />
            查看交通方式
          </span>
        </AccordionTrigger>
        <AccordionContent>
          <div className="space-y-2.5">
            {transport.methods.map((m, i) => {
              const Icon = methodIcon(m.label);
              return (
                <div key={i} className="flex items-start gap-3 rounded-lg bg-card px-3 py-2.5">
                  <div className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
                    <Icon className="h-3.5 w-3.5" />
                  </div>
                  <div className="flex-1 text-[13px]">
                    <div className="font-medium text-foreground">{m.label}</div>
                    <div className="text-muted-foreground">{m.detail}</div>
                  </div>
                  {m.duration && (
                    <span className="shrink-0 text-[12px] text-muted-foreground">{m.duration}</span>
                  )}
                </div>
              );
            })}

            {transport.transferNote && (
              <div className="flex items-start gap-2 rounded-lg bg-gold/10 px-3 py-2 text-[13px] text-foreground">
                <ArrowRightLeft className="mt-0.5 h-3.5 w-3.5 shrink-0 text-gold" />
                <span>{transport.transferNote}</span>
              </div>
            )}

            {transport.totalDuration && (
              <div className="flex items-center gap-2 pt-1 text-[13px] text-muted-foreground">
                <Clock3 className="h-3.5 w-3.5" />
                <span>總車程約 {transport.totalDuration}</span>
              </div>
            )}
          </div>
        </AccordionContent>
      </AccordionItem>
    </Accordion>
  );
}
