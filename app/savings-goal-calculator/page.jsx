import { Card, SavingsGoal } from "../components/Calculators";
import { AdsenseBanner } from "../components/Adsense";
import { Related } from "../components/Related";
export const metadata = {
  title: "Savings Goal Calculator – Time to Reach Your Target",
  description: "Savings Goal Calculator – Time to Reach Your Target",
  alternates: { canonical: "/savings-goal-calculator" }
};
export default function Page(){
  return (
{/* SEO-HINT-PARAGRAPH */}
<section style={{marginBottom: '1rem'}}>
  <p>Bu ücretsiz Savings Goal Calculator hesaplayıcı ile saniyeler içinde sonuçları görün; girdileri değiştirerek farklı senaryoları karşılaştırın ve finansal kararlarınızı daha net verin.</p>
</section>

    <div className="space-y-6">
      <h1 className="text-2xl font-bold">Savings Goal Calculator</h1>
      <Card><SavingsGoal  /></Card>
      <Related current="/savings-goal-calculator" />
    </div>
  );
}
