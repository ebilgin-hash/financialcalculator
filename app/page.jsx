const items = [
  { href: "/loan-calculator", label: "Loan Calculator" },
  { href: "/mortgage-calculator", label: "Mortgage Calculator" },
  { href: "/auto-loan-calculator", label: "Auto Loan Calculator" },
  { href: "/compound-interest-calculator", label: "Compound Interest Calculator" },
  { href: "/savings-goal-calculator", label: "Savings Goal Calculator" },
  { href: "/credit-card-payoff-calculator", label: "Credit Card Payoff Calculator" },
  { href: "/debt-to-income-calculator", label: "DTI Calculator" },
  { href: "/refinance-calculator", label: "Refinance Breakeven" },
  { href: "/income-tax-calculator", label: "Income Tax (Custom Brackets)" },
  { href: "/retirement-calculator", label: "Retirement (Simple)" }
];
export default function Home(){
  return (
{/* SEO-HINT-PARAGRAPH */}
<section style={{marginBottom: '1rem'}}>
  <p>Bu ücretsiz Calculator hesaplayıcı ile saniyeler içinde sonuçları görün; girdileri değiştirerek farklı senaryoları karşılaştırın ve finansal kararlarınızı daha net verin.</p>
</section>

    <div>
      <h1 className="text-2xl font-semibold mb-4">Calculate Your Finance</h1>
      <p className="text-gray-600 mb-6">Free, fast financial calculators.</p>
      <ul style={{display:'grid',gap:'0.75rem',gridTemplateColumns:'repeat(auto-fit,minmax(220px,1fr))'}}>
        {items.map(i=>(
          <li key={i.href}>
            <a href={i.href} className="bg-white border rounded-2xl p-4">{i.label}</a>
          </li>
        ))}
      </ul>
      <div className="mt-8">
        <a href="/blog" className="bg-white border rounded-2xl p-4 inline-block">Visit the Blog →</a>
      </div>
    </div>
  );
}
