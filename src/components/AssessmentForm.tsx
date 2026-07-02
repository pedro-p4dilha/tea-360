import { useState } from "react";
import { assessmentCategories } from "../data/mockData";
import { keys, storage } from "../lib/storage";
import { AssessmentResult } from "../types";
import { Button } from "./ui/Button";
import { Card } from "./ui/Card";

export function AssessmentForm({ onDone }: { onDone: (result: AssessmentResult) => void }) {
  const [scores, setScores] = useState<Record<string, number>>(Object.fromEntries(assessmentCategories.map((c) => [c, 3])));
  function finish() {
    const priorities = Object.entries(scores).sort((a, b) => b[1] - a[1]).slice(0, 3).map(([area]) => area);
    const result = { scores, priorities, createdAt: new Date().toISOString() };
    storage.set(keys.assessment, result);
    onDone(result);
  }
  return (
    <Card className="grid gap-5">
      {assessmentCategories.map((cat) => (
        <fieldset key={cat} className="grid gap-3 rounded-2xl border border-orange-soft p-4">
          <legend className="px-2 font-bold text-ink">{cat}</legend>
          <p className="text-sm text-body">Como esta área tem demandado apoio na rotina?</p>
          <div className="flex flex-wrap gap-2" role="radiogroup" aria-label={cat}>
            {[1, 2, 3, 4, 5].map((n) => (
              <button key={n} type="button" onClick={() => setScores({ ...scores, [cat]: n })} className={`h-11 w-11 rounded-2xl font-black ${scores[cat] === n ? "bg-orange-brand text-white" : "bg-orange-soft text-orange-dark"}`}>{n}</button>
            ))}
          </div>
        </fieldset>
      ))}
      <Button onClick={finish}>Salvar avaliação inicial</Button>
    </Card>
  );
}
