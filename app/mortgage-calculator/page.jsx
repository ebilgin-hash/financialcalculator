import { Card, LoanLikeCalculator } from "../components/Calculators";
import { AdsenseBanner } from "../components/Adsense";
import { Related } from "../components/Related";
export const metadata = {
  title: "Mortgage Calculator – Monthly Payment, Interest & Amortization",
  description: "Mortgage Calculator – Monthly Payment, Interest & Amortization",
  alternates: { canonical: "/mortgage-calculator" }
};
export default function Page(){
  return (
{/* SEO-HINT-PARAGRAPH */}
<section style={{marginBottom: '1rem'}}>
  <p>Bu ücretsiz Mortgage Calculator hesaplayıcı ile saniyeler içinde sonuçları görün; girdileri değiştirerek farklı senaryoları karşılaştırın ve finansal kararlarınızı daha net verin.</p>
</section>

    <div className="space-y-6">
      <h1 className="text-2xl font-bold">Mortgage Calculator</h1>
      <Card><LoanLikeCalculator kind="Mortgage" /></Card>
      <Related current="/mortgage-calculator" />
    </div>
  );
}
