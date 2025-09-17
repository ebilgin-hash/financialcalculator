import { Card, CreditCardPayoff } from "../components/Calculators";
import { AdsenseBanner } from "../components/Adsense";
import { Related } from "../components/Related";
export const metadata = {
  title: "Credit Card Payoff Calculator – Months or Payment Needed",
  description: "Credit Card Payoff Calculator – Months or Payment Needed",
  alternates: { canonical: "/credit-card-payoff-calculator" }
};
export default function Page(){
  return (
{/* SEO-HINT-PARAGRAPH */}
<section style={{marginBottom: '1rem'}}>
  <p>Bu ücretsiz Credit Card Payoff Calculator hesaplayıcı ile saniyeler içinde sonuçları görün; girdileri değiştirerek farklı senaryoları karşılaştırın ve finansal kararlarınızı daha net verin.</p>
</section>

    <div className="space-y-6">
      <h1 className="text-2xl font-bold">Credit Card Payoff Calculator</h1>
      <Card><CreditCardPayoff  /></Card>
      <Related current="/credit-card-payoff-calculator" />
    </div>
  );
}
