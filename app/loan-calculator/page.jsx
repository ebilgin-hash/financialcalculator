import { Card, LoanLikeCalculator } from "../components/Calculators";
import { AdsenseBanner } from "../components/Adsense";
import { Related } from "../components/Related";
export const metadata = {
  title: "Loan Calculator – Monthly Payment & Amortization",
  description: "Loan Calculator – Monthly Payment & Amortization",
  alternates: { canonical: "/loan-calculator" }
};
export default function Page(){
  return (
{/* SEO-HINT-PARAGRAPH */}
<section style={{marginBottom: '1rem'}}>
  <p>Bu ücretsiz Loan Calculator hesaplayıcı ile saniyeler içinde sonuçları görün; girdileri değiştirerek farklı senaryoları karşılaştırın ve finansal kararlarınızı daha net verin.</p>
</section>

    <div className="space-y-6">
      <h1 className="text-2xl font-bold">Loan Calculator</h1>
      <Card><LoanLikeCalculator kind="Loan" /></Card>
      <Related current="/loan-calculator" />
    </div>
  );
}
