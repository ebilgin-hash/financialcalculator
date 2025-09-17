import { Card, RetirementSimple } from "../components/Calculators";
import { AdsenseBanner } from "../components/Adsense";
import { Related } from "../components/Related";
export const metadata = {
  title: "Retirement Calculator – Simple 401k-Style Projection",
  description: "Retirement Calculator – Simple 401k-Style Projection",
  alternates: { canonical: "/retirement-calculator" }
};
export default function Page(){
  return (
{/* SEO-HINT-PARAGRAPH */}
<section style={{marginBottom: '1rem'}}>
  <p>Bu ücretsiz Retirement Calculator hesaplayıcı ile saniyeler içinde sonuçları görün; girdileri değiştirerek farklı senaryoları karşılaştırın ve finansal kararlarınızı daha net verin.</p>
</section>

    <div className="space-y-6">
      <h1 className="text-2xl font-bold">Retirement Calculator</h1>
      <Card><RetirementSimple  /></Card>
      <Related current="/retirement-calculator" />
    </div>
  );
}
