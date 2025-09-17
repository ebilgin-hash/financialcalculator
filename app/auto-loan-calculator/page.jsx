import { Card, LoanLikeCalculator } from "../components/Calculators";
import { AdsenseBanner } from "../components/Adsense";
import { Related } from "../components/Related";
export const metadata = {
  title: "Auto Loan Calculator – Car Payment & Interest Breakdown",
  description: "Auto Loan Calculator – Car Payment & Interest Breakdown",
  alternates: { canonical: "/auto-loan-calculator" }
};
export default function Page(){
  return (
{/* SEO-HINT-PARAGRAPH */}
<section style={{marginBottom: '1rem'}}>
  <p>Bu ücretsiz Auto Loan Calculator hesaplayıcı ile saniyeler içinde sonuçları görün; girdileri değiştirerek farklı senaryoları karşılaştırın ve finansal kararlarınızı daha net verin.</p>
</section>

    <div className="space-y-6">
      <h1 className="text-2xl font-bold">Auto Loan Calculator</h1>
      <Card><LoanLikeCalculator kind="Auto Loan" /></Card>
      <Related current="/auto-loan-calculator" />
    </div>
  );
}
