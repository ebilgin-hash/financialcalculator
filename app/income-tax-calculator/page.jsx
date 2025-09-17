import { Card, IncomeTaxCustom } from "../components/Calculators";
import { AdsenseBanner } from "../components/Adsense";
import { Related } from "../components/Related";
export const metadata = {
  title: "Income Tax Calculator – Custom Tax Brackets (State-Ready)",
  description: "Income Tax Calculator – Custom Tax Brackets (State-Ready)",
  alternates: { canonical: "/income-tax-calculator" }
};
export default function Page(){
  return (
{/* SEO-HINT-PARAGRAPH */}
<section style={{marginBottom: '1rem'}}>
  <p>Bu ücretsiz Income Tax Calculator hesaplayıcı ile saniyeler içinde sonuçları görün; girdileri değiştirerek farklı senaryoları karşılaştırın ve finansal kararlarınızı daha net verin.</p>
</section>

    <div className="space-y-6">
      <h1 className="text-2xl font-bold">Income Tax Calculator</h1>
      <Card><IncomeTaxCustom  /></Card>
      <Related current="/income-tax-calculator" />
    </div>
  );
}
