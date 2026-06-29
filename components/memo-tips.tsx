import { StickyNote, Lightbulb } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export function MemoTips({ memo, tips }: { memo?: string; tips?: string[] }) {
  if (!memo && (!tips || tips.length === 0)) return null;

  return (
    <Card>
      <CardHeader className="pb-3">
        <CardTitle className="text-base">備忘錄 & 旅遊 Tips</CardTitle>
      </CardHeader>
      <CardContent className="space-y-3 pt-0">
        {memo && (
          <div className="flex items-start gap-2.5 rounded-xl bg-muted/60 px-3.5 py-3 text-sm">
            <StickyNote className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
            <p className="leading-relaxed text-foreground">{memo}</p>
          </div>
        )}
        {tips && tips.length > 0 && (
          <ul className="space-y-2">
            {tips.map((tip, i) => (
              <li key={i} className="flex items-start gap-2.5 text-sm text-muted-foreground">
                <Lightbulb className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
                <span className="leading-relaxed">{tip}</span>
              </li>
            ))}
          </ul>
        )}
      </CardContent>
    </Card>
  );
}
