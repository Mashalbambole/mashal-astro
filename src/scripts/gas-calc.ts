// LPG cylinder duration calculator (used by the "Quanto dura una bombola GPL" guide).
// Change the numbers here and both the table and the calculator update.

export const CALC = {
  kwhPerKg: 12.8, // energy in 1 kg of LPG
  sizes: [10, 15, 20, 25, 62],
  cooking: [
    { label: "Non uso la cucina", kgDay: 0 },
    { label: "1 o 2 persone", kgDay: 0.125 },
    { label: "3 o 4 persone", kgDay: 0.25 },
    { label: "5 o più persone", kgDay: 0.35 },
  ],
  hours: [0, 1, 2, 3, 4, 5, 6, 8, 10, 12],
  stoves: [
    { kw: 2, label: "2 kW, bassa" },
    { kw: 3, label: "3 kW, media" },
    { kw: 4.2, label: "4,2 kW, alta" },
  ],
  defaults: { kg: 15, cooking: 2, hours: 5, kw: 3 },
};

export type CalcInput = { kg: number; cooking: number; hours: number; kw: number };

const num = (n: number) => n.toLocaleString("it-IT", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const kwUi = (kw: number) => kw.toLocaleString("it-IT");

export function estimate({ kg, cooking, hours, kw }: CalcInput) {
  const cook = CALC.cooking[cooking]?.kgDay ?? 0;
  const stove = hours > 0 ? (kw / CALC.kwhPerKg) * hours : 0;
  const total = cook + stove;

  if (total <= 0) {
    return { title: "Scegli cucina o stufa", detail: "Indica almeno come usi il gas per vedere la stima." };
  }

  const days = Math.max(1, Math.round(kg / total));
  const months = days >= 60 ? ` (circa ${Math.round(days / 30)} mesi)` : "";
  const detail = stove > 0
    ? `Consumo stimato circa ${num(total)} kg al giorno, di cui ${num(stove)} kg per la stufa da ${kwUi(kw)} kW`
    : `Consumo stimato circa ${num(total)} kg al giorno per la cucina`;

  return { title: `circa ${days} ${days === 1 ? "giorno" : "giorni"}${months}`, detail };
}
