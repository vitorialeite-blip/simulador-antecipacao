import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export default function AntecipacaoDashboard() {
  const [score, setScore] = useState(0);
  const [tpv, setTpv] = useState(0);
  const [resultado, setResultado] = useState("");

  const analisar = () => {
    if (score >= 700) {
      setResultado("✅ Aprovado automaticamente (Score alto)");
    } else if (score <= 400) {
      setResultado("❌ Reprovado automaticamente (Score baixo)");
    } else {
      if (tpv >= 10000) {
        setResultado("✅ Aprovado com base no TPV elevado");
      } else {
        setResultado("❌ Reprovado com base no TPV baixo");
      }
    }
  };

  return (
    <div className="p-6 max-w-xl mx-auto">
      <h1 className="text-2xl font-bold mb-4">Simulador de Antecipação</h1>
      <Card className="mb-4">
        <CardContent className="space-y-4 p-4">
          <div>
            <label className="block font-semibold mb-1">Score Serasa:</label>
            <Input
              type="number"
              value={score}
              onChange={(e) => setScore(parseInt(e.target.value))}
              placeholder="Ex: 750"
            />
          </div>
          <div>
            <label className="block font-semibold mb-1">TPV (R$):</label>
            <Input
              type="number"
              value={tpv}
              onChange={(e) => setTpv(parseInt(e.target.value))}
              placeholder="Ex: 12000"
            />
          </div>
          <Button onClick={analisar}>Analisar Solicitação</Button>
        </CardContent>
      </Card>

      {resultado && (
        <Card>
          <CardContent className="p-4 text-lg font-medium">
            Resultado: {resultado}
          </CardContent>
        </Card>
      )}
    </div>
  );
}
