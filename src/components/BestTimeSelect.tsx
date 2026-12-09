/** "Best time to call" picker shared by the lead forms. Values are always saved in English for the front desk. */
const values = ["Morning (9 AM to 12 PM)", "Lunchtime (12 to 2 PM)", "Afternoon (2 to 5 PM)", "Late afternoon (5 to 6:30 PM)"];

const text = {
  en: { label: "Best time to call", asap: "As soon as possible", times: values },
  es: {
    label: "Mejor hora para llamarle",
    asap: "Lo antes posible",
    times: ["Mañana (9 AM a 12 PM)", "Mediodía (12 a 2 PM)", "Tarde (2 a 5 PM)", "Final de la tarde (5 a 6:30 PM)"],
  },
};

export default function BestTimeSelect({ lang = "en", className }: { lang?: "en" | "es"; className: string }) {
  const t = text[lang];
  return (
    <label className="block">
      <span className="block text-xs font-semibold text-gray mb-1.5">{t.label}</span>
      <select name="bestTime" defaultValue="As soon as possible" className={className}>
        <option value="As soon as possible">{t.asap}</option>
        {t.times.map((label, i) => (
          <option key={label} value={values[i]}>{label}</option>
        ))}
      </select>
    </label>
  );
}
