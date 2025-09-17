import { Card, RefinanceBreakeven } from "../components/Calculators";
import { AdsenseBanner } from "../components/Adsense";
import { Related } from "../components/Related";
export const metadata = {
  title: "Refinance Breakeven Calculator – Months to Recover Costs",
  description: "Refinance Breakeven Calculator – Months to Recover Costs",
  alternates: { canonical: "/refinance-calculator" }
};
export default function Page(){
  return (
{/* SEO-HINT-PARAGRAPH */}
<section style={{marginBottom: '1rem'}}>
  <p>Bu ücretsiz Refinance Calculator hesaplayıcı ile saniyeler içinde sonuçları görün; girdileri değiştirerek farklı senaryoları karşılaştırın ve finansal kararlarınızı daha net verin.</p>
</section>

    <div className="space-y-6">
      <h1 className="text-2xl font-bold">Refinance Breakeven Calculator</h1>
      <Card><RefinanceBreakeven  /></Card>
      <Related current="/refinance-calculator" />
    </div>
  );
}
