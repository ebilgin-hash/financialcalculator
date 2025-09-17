import { Card, CompoundInterest } from "../components/Calculators";
import { AdsenseBanner } from "../components/Adsense";
import { Related } from "../components/Related";
export const metadata = {
  title: "Compound Interest Calculator – Growth with Contributions",
  description: "Compound Interest Calculator – Growth with Contributions",
  alternates: { canonical: "/compound-interest-calculator" }
};
export default function Page(){
  return (
{/* SEO-HINT-PARAGRAPH */}
<section style={{marginBottom: '1rem'}}>
  <p>Bu ücretsiz Compound Interest Calculator hesaplayıcı ile saniyeler içinde sonuçları görün; girdileri değiştirerek farklı senaryoları karşılaştırın ve finansal kararlarınızı daha net verin.</p>
</section>

    <div className="space-y-6">
      <h1 className="text-2xl font-bold">Compound Interest Calculator</h1>
      <Card><CompoundInterest  /></Card>
      <Related current="/compound-interest-calculator" />
    </div>
  );
}
