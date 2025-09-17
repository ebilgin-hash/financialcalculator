import React from "react";
const groups = {
  "/loan-calculator": [
    { href: "/mortgage-calculator", label: "Mortgage Calculator" },
    { href: "/refinance-calculator", label: "Refinance Breakeven" },
    { href: "/debt-to-income-calculator", label: "DTI Calculator" }
  ],
  "/mortgage-calculator": [
    { href: "/refinance-calculator", label: "Refinance Breakeven" },
    { href: "/loan-calculator", label: "Loan Calculator" },
    { href: "/income-tax-calculator", label: "Income Tax (Custom)" }
  ],
  "/auto-loan-calculator": [
    { href: "/loan-calculator", label: "Loan Calculator" },
    { href: "/credit-card-payoff-calculator", label: "Credit Card Payoff" },
    { href: "/compound-interest-calculator", label: "Compound Interest" }
  ],
  "/compound-interest-calculator": [
    { href: "/savings-goal-calculator", label: "Savings Goal" },
    { href: "/retirement-calculator", label: "Retirement (Simple)" },
    { href: "/income-tax-calculator", label: "Income Tax (Custom)" }
  ],
  "/savings-goal-calculator": [
    { href: "/compound-interest-calculator", label: "Compound Interest" },
    { href: "/retirement-calculator", label: "Retirement (Simple)" },
    { href: "/credit-card-payoff-calculator", label: "Credit Card Payoff" }
  ],
  "/credit-card-payoff-calculator": [
    { href: "/debt-to-income-calculator", label: "DTI Calculator" },
    { href: "/loan-calculator", label: "Loan Calculator" },
    { href: "/savings-goal-calculator", label: "Savings Goal" }
  ],
  "/debt-to-income-calculator": [
    { href: "/mortgage-calculator", label: "Mortgage Calculator" },
    { href: "/loan-calculator", label: "Loan Calculator" },
    { href: "/credit-card-payoff-calculator", label: "Credit Card Payoff" }
  ],
  "/refinance-calculator": [
    { href: "/mortgage-calculator", label: "Mortgage Calculator" },
    { href: "/loan-calculator", label: "Loan Calculator" },
    { href: "/debt-to-income-calculator", label: "DTI Calculator" }
  ],
  "/income-tax-calculator": [
    { href: "/compound-interest-calculator", label: "Compound Interest" },
    { href: "/retirement-calculator", label: "Retirement (Simple)" },
    { href: "/loan-calculator", label: "Loan Calculator" }
  ],
  "/retirement-calculator": [
    { href: "/compound-interest-calculator", label: "Compound Interest" },
    { href: "/savings-goal-calculator", label: "Savings Goal" },
    { href: "/income-tax-calculator", label: "Income Tax (Custom)" }
  ]
};
export function Related({ current }){
  const items = groups[current] || [];
  if(!items.length) return null;
  return (
    <div className="bg-white border rounded-2xl p-4">
      <div className="text-sm font-semibold mb-3">Related calculators</div>
      <ul style={{display:"grid",gap:".5rem",gridTemplateColumns:"repeat(auto-fit,minmax(200px,1fr))"}}>
        {items.map(i => (
          <li key={i.href}><a className="border rounded-2xl p-3 inline-block w-full" href={i.href}>{i.label}</a></li>
        ))}
      </ul>
    </div>
  );
}
