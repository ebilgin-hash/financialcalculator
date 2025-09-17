"use client";
import React, { useMemo, useState } from "react";

export function Card({ children }){ return <div className="bg-white rounded-2xl border p-6">{children}</div>; }
export function Label({ children }){ return <label className="text-sm font-semibold text-gray-700">{children}</label>; }
export function Row({ children }){ return <div style={{display:"grid",gap:"1rem",gridTemplateColumns:"repeat(auto-fit,minmax(240px,1fr))"}}>{children}</div>; }
export function Th({ children }){ return <th className="text-left">{children}</th>; }
export function Td({ children }){ return <td>{children}</td>; }
export function Stat({ label, children }){ return <div className="bg-white border rounded-2xl p-4"><div className="text-xs text-gray-500">{label}</div><div className="text-lg font-semibold mt-1">{children}</div></div>; }
export function Money({ value }){ return <span>{currency(value)}</span>; }

export function NumInput({ value, onNumber, className, placeholder }){
  const [text, setText] = useState(value === 0 ? "" : String(value));
  const onChange = (e)=>{
    const s = e.target.value; setText(s);
    if(s.trim() === "") return;
    const v = parseFloat(s.replace(/,/g,"")); if(!isNaN(v)) onNumber(v);
  };
  const onBlur = ()=>{ if(text.trim() === "") onNumber(0); };
  return <input type="text" inputMode="decimal" value={text} onChange={onChange} onBlur={onBlur} className={className||""} placeholder={placeholder} />;
}

export function round2(n){ return Math.round((n+Number.EPSILON)*100)/100; }
export function currency(n){ if(!isFinite(n)) return "—"; try{ return new Intl.NumberFormat("en-US",{style:"currency",currency:"USD",maximumFractionDigits:2}).format(n);}catch{ return "$"+round2(n); } }
export function downloadCSV(rows, filename){
  const headers=["Payment #","Payment","Principal","Interest","Extra","Balance"];
  const lines=[headers.join(",")].concat(rows.map((r,i)=>[i+1,r.payment,r.principal,r.interest,r.extra,r.balance].join(",")));
  const csv=lines.join("\n");
  const blob=new Blob([csv],{type:"text/csv;charset=utf-8;"});
  const url=URL.createObjectURL(blob); const a=document.createElement("a"); a.href=url; a.download=filename; a.click(); URL.revokeObjectURL(url);
}

export function amortize(principal, apr, years, extraMonthly){
  const n=Math.round(years*12); const i=apr/100/12;
  const basePayment = i===0 ? principal/n : (principal*i)/(1-Math.pow(1+i,-n));
  const payment=basePayment+(extraMonthly||0);
  let bal=principal; const schedule=[]; let m=0;
  while(bal>0 && m<n+600){
    const interest=bal*i;
    let principalPaid=payment-interest; let extra=extraMonthly||0;
    if(principalPaid+extra>bal){ extra=Math.max(0,bal-principalPaid); principalPaid=bal-extra; }
    bal=Math.max(0,bal-principalPaid-extra);
    schedule.push({ payment:round2(principalPaid+interest+extra), principal:round2(principalPaid), interest:round2(interest), extra:round2(extra), balance:round2(bal) });
    m++;
  }
  const totalPaid=schedule.reduce((s,r)=>s+r.payment,0);
  const totalInterest=schedule.reduce((s,r)=>s+r.interest,0);
  return { monthlyPayment:round2(basePayment), months:m, totalPaid:round2(totalPaid), totalInterest:round2(totalInterest), schedule };
}

export function LoanLikeCalculator({ kind }){
  const [principal,setPrincipal]=useState(250000);
  const [rate,setRate]=useState(6.5);
  const [years,setYears]=useState(30);
  const [extra,setExtra]=useState(0);
  const res=useMemo(()=>amortize(principal,rate,years,extra),[principal,rate,years,extra]);

  return (<div>
    <div className="mb-4"><h2 className="text-xl font-semibold">{kind} Calculator</h2><p className="text-sm text-gray-600">Fixed-rate amortization with optional extra monthly payments.</p></div>
    <Row>
      <div><Label>Principal</Label><NumInput value={principal} onNumber={setPrincipal} className="border rounded-2xl p-4" /></div>
      <div><Label>APR</Label><NumInput value={rate} onNumber={setRate} className="border rounded-2xl p-4" /></div>
      <div><Label>Term (years)</Label><NumInput value={years} onNumber={setYears} className="border rounded-2xl p-4" /></div>
      <div><Label>Extra Monthly</Label><NumInput value={extra} onNumber={setExtra} className="border rounded-2xl p-4" /></div>
    </Row>
    <div className="mt-6" style={{display:"grid",gap:"1rem",gridTemplateColumns:"repeat(auto-fit,minmax(180px,1fr))"}}>
      <Stat label="Monthly Payment"><Money value={res.monthlyPayment}/></Stat>
      <Stat label="Total Paid"><Money value={res.totalPaid}/></Stat>
      <Stat label="Total Interest"><Money value={res.totalInterest}/></Stat>
      <Stat label="Months to Payoff">{res.months}</Stat>
    </div>
    <div className="mt-6 border rounded-2xl" style={{overflow:"auto"}}>
      <table className="w-full text-sm"><thead className="bg-gray-100"><tr><Th>#</Th><Th>Payment</Th><Th>Principal</Th><Th>Interest</Th><Th>Extra</Th><Th>Balance</Th></tr></thead>
      <tbody>{res.schedule.slice(0,360).map((r,i)=>(<tr key={i} className={i%2?'bg-gray-50':'bg-white'}><Td>{i+1}</Td><Td><Money value={r.payment}/></Td><Td><Money value={r.principal}/></Td><Td><Money value={r.interest}/></Td><Td><Money value={r.extra}/></Td><Td><Money value={r.balance}/></Td></tr>))}</tbody></table>
    </div>
    {res.schedule.length>360 ? <p className="text-xs text-gray-500 mt-2">Showing first 360 rows. Full schedule in CSV.</p> : null}
    <button onClick={()=>downloadCSV(res.schedule, (kind.replace(/\s/g,'').toLowerCase())+'_amortization.csv')} className="mt-4" style={{background:'#4f46e5',color:'#fff',padding:'0.5rem 1rem',borderRadius:'0.75rem',fontWeight:600}}>Download Amortization CSV</button>
  </div>);
}

export function CompoundInterest(){
  const [principal,setPrincipal]=useState(10000);
  const [rate,setRate]=useState(7);
  const [years,setYears]=useState(10);
  const [n,setN]=useState(12);
  const [contrib,setContrib]=useState(0);
  const vals = useMemo(()=>{
    const r=rate/100; const periods=years*n; const i=r/n;
    const fvP=principal*Math.pow(1+i,periods);
    const fvC=contrib>0? contrib*((Math.pow(1+i,periods)-1)/i) : 0;
    const fv=fvP+fvC; const contribTotal=contrib*periods;
    return { fv, contribTotal, interestEarned: fv - principal - contribTotal };
  },[principal,rate,years,n,contrib]);
  return (<div>
    <div className="mb-4"><h2 className="text-xl font-semibold">Compound Interest</h2><p className="text-sm text-gray-600">Future value with periodic contributions.</p></div>
    <Row>
      <div><Label>Initial Principal</Label><NumInput value={principal} onNumber={setPrincipal} className="border rounded-2xl p-4" /></div>
      <div><Label>Annual Rate</Label><NumInput value={rate} onNumber={setRate} className="border rounded-2xl p-4" /></div>
      <div><Label>Years</Label><NumInput value={years} onNumber={setYears} className="border rounded-2xl p-4" /></div>
      <div><Label>Compounds / Year</Label><NumInput value={n} onNumber={setN} className="border rounded-2xl p-4" /></div>
      <div><Label>Contribution / Period</Label><NumInput value={contrib} onNumber={setContrib} className="border rounded-2xl p-4" /></div>
    </Row>
    <div className="mt-6" style={{display:"grid",gap:"1rem",gridTemplateColumns:"repeat(auto-fit,minmax(180px,1fr))"}}>
      <Stat label="Future Value"><Money value={vals.fv}/></Stat>
      <Stat label="Total Contributions"><Money value={vals.contribTotal}/></Stat>
      <Stat label="Interest Earned"><Money value={vals.interestEarned}/></Stat>
    </div>
  </div>);
}

export function SavingsGoal(){
  const [goal,setGoal]=useState(20000);
  const [current,setCurrent]=useState(1000);
  const [monthly,setMonthly]=useState(500);
  const [apr,setApr]=useState(4);
  const vals = useMemo(()=>{
    const r=apr/100/12;
    if(r===0){ const need=goal-current; const m=need<=0?0:Math.ceil(need/monthly); return { months:m, years:m/12, fv: current+monthly*m }; }
    let m=0; let bal=current; while(bal<goal && m<1200){ bal = bal*(1+r) + monthly; m++; }
    return { months:m, years:m/12, fv: bal };
  },[goal,current,monthly,apr]);
  return (<div>
    <div className="mb-4"><h2 className="text-xl font-semibold">Savings Goal</h2></div>
    <Row>
      <div><Label>Goal Amount</Label><NumInput value={goal} onNumber={setGoal} className="border rounded-2xl p-4" /></div>
      <div><Label>Current Savings</Label><NumInput value={current} onNumber={setCurrent} className="border rounded-2xl p-4" /></div>
      <div><Label>Monthly Contribution</Label><NumInput value={monthly} onNumber={setMonthly} className="border rounded-2xl p-4" /></div>
      <div><Label>APR</Label><NumInput value={apr} onNumber={setApr} className="border rounded-2xl p-4" /></div>
    </Row>
    <div className="mt-6" style={{display:"grid",gap:"1rem",gridTemplateColumns:"repeat(auto-fit,minmax(180px,1fr))"}}>
      <Stat label="Months">{vals.months}</Stat>
      <Stat label="Years">{vals.years.toFixed ? vals.years.toFixed(2) : vals.years}</Stat>
      <Stat label="Projected Value"><Money value={vals.fv}/></Stat>
    </div>
  </div>);
}

export function CreditCardPayoff(){
  const [balance,setBalance]=useState(5000);
  const [apr,setApr]=useState(19.99);
  const [monthlyPayment,setMonthlyPayment]=useState(200);
  const [targetMonths,setTargetMonths]=useState(0);
  const r=apr/100/12;

  const monthsToPayOff = useMemo(()=>{
    if(targetMonths>0) return 0;
    let bal=balance, m=0; if(monthlyPayment<=bal*r) return Infinity;
    while(bal>0 && m<1200){ const interest=bal*r; const pr=monthlyPayment-interest; bal=Math.max(0, bal-pr); m++; } return m;
  },[balance,r,monthlyPayment,targetMonths]);

  const paymentNeeded = useMemo(()=>{
    if(targetMonths<=0) return 0; if(r===0) return balance/targetMonths;
    return (balance*r)/(1-Math.pow(1+r,-targetMonths));
  },[balance,r,targetMonths]);

  const totalInterest = useMemo(()=>{
    if(targetMonths>0){ const pay=paymentNeeded; if(!isFinite(pay)) return Infinity; return pay*targetMonths - balance; }
    if(monthsToPayOff===Infinity) return Infinity;
    let bal=balance, paid=0, m=0;
    while(bal>0 && m<monthsToPayOff){ const interest=bal*r; const pr=monthlyPayment-interest; bal=Math.max(0,bal-pr); paid+=interest+pr; m++; } return paid - balance;
  },[balance,r,monthlyPayment,monthsToPayOff,paymentNeeded,targetMonths]);

  return (<div>
    <div className="mb-4"><h2 className="text-xl font-semibold">Credit Card Payoff</h2></div>
    <Row>
      <div><Label>Balance</Label><NumInput value={balance} onNumber={setBalance} className="border rounded-2xl p-4" /></div>
      <div><Label>APR</Label><NumInput value={apr} onNumber={setApr} className="border rounded-2xl p-4" /></div>
      <div><Label>Monthly Payment</Label><NumInput value={monthlyPayment} onNumber={setMonthlyPayment} className="border rounded-2xl p-4" /></div>
      <div><Label>Target Months (optional)</Label><NumInput value={targetMonths} onNumber={setTargetMonths} className="border rounded-2xl p-4" /></div>
    </Row>
    <div className="mt-6" style={{display:"grid",gap:"1rem",gridTemplateColumns:"repeat(auto-fit,minmax(180px,1fr))"}}>
      {targetMonths>0 ? <Stat label="Payment Needed / mo"><Money value={paymentNeeded}/></Stat> : <Stat label="Months to Payoff">{monthsToPayOff===Infinity?'Payment too low':monthsToPayOff}</Stat>}
      <Stat label="Total Interest">{totalInterest===Infinity?'—':<Money value={totalInterest}/>}</Stat>
    </div>
  </div>);
}

export function DTICalculator(){
  const [monthlyDebt,setMonthlyDebt]=useState(1200);
  const [grossIncome,setGrossIncome]=useState(5000);
  const dti = useMemo(()=> (grossIncome===0?0:(monthlyDebt/grossIncome)*100),[monthlyDebt,grossIncome]);
  return (<div>
    <div className="mb-4"><h2 className="text-xl font-semibold">Debt-to-Income (DTI)</h2></div>
    <Row>
      <div><Label>Total Monthly Debt Payments</Label><NumInput value={monthlyDebt} onNumber={setMonthlyDebt} className="border rounded-2xl p-4" /></div>
      <div><Label>Gross Monthly Income</Label><NumInput value={grossIncome} onNumber={setGrossIncome} className="border rounded-2xl p-4" /></div>
    </Row>
    <div className="mt-6" style={{display:"grid",gap:"1rem",gridTemplateColumns:"repeat(auto-fit,minmax(180px,1fr))"}}>
      <Stat label="DTI %">{dti.toFixed ? dti.toFixed(2) : dti}%</Stat>
    </div>
  </div>);
}

export function RefinanceBreakeven(){
  const [balance,setBalance]=useState(300000);
  const [currentRate,setCurrentRate]=useState(6.5);
  const [newRate,setNewRate]=useState(5.4);
  const [remainingYears,setRemainingYears]=useState(25);
  const [closingCosts,setClosingCosts]=useState(5000);

  const oldLoan=useMemo(()=>amortize(balance,currentRate,remainingYears,0),[balance,currentRate,remainingYears]);
  const newLoan=useMemo(()=>amortize(balance,newRate,remainingYears,0),[balance,newRate,remainingYears]);

  const monthlySavings = oldLoan.monthlyPayment - newLoan.monthlyPayment;
  const monthsToBreakeven = monthlySavings>0 ? Math.ceil(closingCosts/monthlySavings) : Infinity;

  return (<div>
    <div className="mb-4"><h2 className="text-xl font-semibold">Refinance Breakeven</h2></div>
    <Row>
      <div><Label>Current Balance</Label><NumInput value={balance} onNumber={setBalance} className="border rounded-2xl p-4" /></div>
      <div><Label>Current Rate (APR)</Label><NumInput value={currentRate} onNumber={setCurrentRate} className="border rounded-2xl p-4" /></div>
      <div><Label>New Rate (APR)</Label><NumInput value={newRate} onNumber={setNewRate} className="border rounded-2xl p-4" /></div>
      <div><Label>Remaining Term (years)</Label><NumInput value={remainingYears} onNumber={setRemainingYears} className="border rounded-2xl p-4" /></div>
      <div><Label>Closing Costs</Label><NumInput value={closingCosts} onNumber={setClosingCosts} className="border rounded-2xl p-4" /></div>
    </Row>
    <div className="mt-6" style={{display:"grid",gap:"1rem",gridTemplateColumns:"repeat(auto-fit,minmax(180px,1fr))"}}>
      <Stat label="Old Payment"><Money value={oldLoan.monthlyPayment}/></Stat>
      <Stat label="New Payment"><Money value={newLoan.monthlyPayment}/></Stat>
      <Stat label="Monthly Savings"><Money value={monthlySavings}/></Stat>
      <Stat label="Months to Breakeven">{monthsToBreakeven===Infinity?'—':monthsToBreakeven}</Stat>
    </div>
  </div>);
}

export function RetirementSimple(){
  const [currentAge,setCurrentAge]=useState(30);
  const [retireAge,setRetireAge]=useState(65);
  const [balance,setBalance]=useState(20000);
  const [monthlyContrib,setMonthlyContrib]=useState(600);
  const [annualReturn,setAnnualReturn]=useState(7);
  const [employerMatchPct,setEmployerMatchPct]=useState(3);
  const [salary,setSalary]=useState(60000);

  const months=Math.max(0,(retireAge-currentAge)*12);
  const r=annualReturn/100/12;
  const employerMonthly=(salary*(employerMatchPct/100))/12;

  const future = useMemo(()=>{
    let bal=balance; for(let i=0;i<months;i++){ bal=bal*(1+r)+monthlyContrib+employerMonthly; } return bal;
  },[balance,months,r,monthlyContrib,employerMonthly]);

  const totalContrib = monthlyContrib*months + employerMonthly*months;
  const growth = future - balance - totalContrib;

  return (<div>
    <div className="mb-4"><h2 className="text-xl font-semibold">Retirement (Simple Projection)</h2></div>
    <Row>
      <div><Label>Current Age</Label><NumInput value={currentAge} onNumber={setCurrentAge} className="border rounded-2xl p-4" /></div>
      <div><Label>Retirement Age</Label><NumInput value={retireAge} onNumber={setRetireAge} className="border rounded-2xl p-4" /></div>
      <div><Label>Current Balance</Label><NumInput value={balance} onNumber={setBalance} className="border rounded-2xl p-4" /></div>
      <div><Label>Monthly Contribution</Label><NumInput value={monthlyContrib} onNumber={setMonthlyContrib} className="border rounded-2xl p-4" /></div>
      <div><Label>Employer Match (% of salary)</Label><NumInput value={employerMatchPct} onNumber={setEmployerMatchPct} className="border rounded-2xl p-4" /></div>
      <div><Label>Annual Salary</Label><NumInput value={salary} onNumber={setSalary} className="border rounded-2xl p-4" /></div>
      <div><Label>Expected Annual Return</Label><NumInput value={annualReturn} onNumber={setAnnualReturn} className="border rounded-2xl p-4" /></div>
    </Row>
    <div className="mt-6" style={{display:"grid",gap:"1rem",gridTemplateColumns:"repeat(auto-fit,minmax(180px,1fr))"}}>
      <Stat label="Projected Balance"><Money value={future}/></Stat>
      <Stat label="Total Contributions"><Money value={totalContrib}/></Stat>
      <Stat label="Growth"><Money value={growth}/></Stat>
      <Stat label="Months Until Retire">{months}</Stat>
    </div>
  </div>);
}

export function IncomeTaxCustom(){
  const [income,setIncome]=useState(75000);
  const [bracketsText,setBracketsText]=useState("0-11000:10\n11000-44725:12\n44725-95375:22\n95375-182100:24\n182100-231250:32\n231250-578125:35\n578125-+∞:37");
  const brackets=useMemo(()=>parseBrackets(bracketsText),[bracketsText]);
  const res = useMemo(()=>computeTax(income,brackets),[income,brackets]);

  return (<div>
    <div className="mb-4"><h2 className="text-xl font-semibold">Income Tax (Custom Brackets)</h2><p className="text-sm text-gray-600">Paste any bracket set (e.g., by state) — no yearly maintenance.</p></div>
    <div style={{display:"grid",gap:"1rem",gridTemplateColumns:"2fr 1fr"}}>
      <div>
        <Label>Brackets (one per line: min-max:rate%)</Label>
        <textarea value={bracketsText} onChange={e=>setBracketsText(e.target.value)} style={{width:'100%',height:'10rem'}} className="border rounded-2xl p-4"/>
      </div>
      <div>
        <Label>Taxable Income</Label>
        <NumInput value={income} onNumber={setIncome} className="border rounded-2xl p-4" />
        <div className="mt-4" style={{display:'grid',gap:'1rem',gridTemplateColumns:'1fr 1fr'}}>
          <Card><div className="text-xs text-gray-500">Total Tax</div><div className="text-lg font-semibold"><Money value={res.totalTax}/></div></Card>
          <Card><div className="text-xs text-gray-500">Effective Rate</div><div className="text-lg font-semibold">{res.effectiveRate.toFixed ? res.effectiveRate.toFixed(2) : res.effectiveRate}%</div></Card>
        </div>
      </div>
    </div>
    <div className="mt-6 border rounded-2xl" style={{overflow:'auto'}}>
      <table className="w-full text-sm">
        <thead className="bg-gray-100"><tr><Th>Bracket</Th><Th>Taxed Amount</Th><Th>Rate</Th><Th>Tax</Th></tr></thead>
        <tbody>
          {res.lines.map((l,i)=>(
            <tr key={i} className={i%2?'bg-gray-50':'bg-white'}>
              <Td>{l.label}</Td><Td><Money value={l.amount}/></Td><Td>{l.rate}%</Td><Td><Money value={l.tax}/></Td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  </div>);
}
function parseBrackets(text){
  const rows=text.split(/\n+/).map(s=>s.trim()).filter(Boolean);
  return rows.map(row=>{
    const parts=row.split(':');
    const range=parts[0]||''; const rateStr=parts[1]||'0';
    const r=range.split('-');
    const min=parseFloat(r[0].replace(/[^0-9.]/g,''))||0;
    const max=range.includes('∞')?Infinity:parseFloat(r[1].replace(/[^0-9.]/g,''));
    const rate=parseFloat(rateStr.replace(/[^0-9.]/g,''));
    return {min,max,rate};
  }).sort((a,b)=>a.min-b.min);
}
function computeTax(income, brackets){
  let remaining=income; let totalTax=0; const lines=[];
  for(const b of brackets){
    if(remaining<=0) break;
    const upper=isFinite(b.max)?b.max:remaining;
    const span=Math.max(0, Math.min(remaining, upper - b.min));
    if(span>0){
      const tax=span*(b.rate/100); totalTax+=tax;
      lines.push({ label:'$'+b.min+' - '+(isFinite(b.max)?('$'+b.max):'+∞'), amount:round2(span), rate:b.rate, tax:round2(tax) });
      remaining-=span;
    }
  }
  const effectiveRate=income>0?(totalTax/income)*100:0;
  return { totalTax:round2(totalTax), effectiveRate, lines };
}
