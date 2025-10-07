import { ArrowRight } from "lucide-react";
import { formatCurrency } from "@/lib/stockData";
import { ResponsiveContainer, LineChart, Line, XAxis, YAxis, Tooltip, Legend } from "recharts";
import { MotionContainer, MotionItem } from "@/components/Motion";
import { useState, useMemo } from "react";
import { Dialog, DialogTrigger, DialogContent, DialogHeader, DialogFooter, DialogTitle, DialogDescription, DialogClose } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

const performanceData = [
  { month: 'Jan 23', smif: 100, kse: 100 },
  { month: 'Feb 23', smif: 101.5, kse: 101.0 },
  { month: 'Mar 23', smif: 103.0, kse: 102.0 },
  { month: 'Apr 23', smif: 101.2, kse: 100.8 },
  { month: 'May 23', smif: 104.5, kse: 103.5 },
  { month: 'Jun 23', smif: 107.8, kse: 105.0 },
  { month: 'Jul 23', smif: 109.0, kse: 107.8 },
  { month: 'Aug 23', smif: 111.2, kse: 110.5 },
  { month: 'Sep 23', smif: 112.0, kse: 113.2 },
  { month: 'Oct 23', smif: 114.5, kse: 115.8 },
  { month: 'Nov 23', smif: 116.0, kse: 116.8 },
  { month: 'Dec 23', smif: 118.3, kse: 118.4 },
  { month: 'Jan 24', smif: 120.5, kse: 121.0 },
  { month: 'Feb 24', smif: 123.8, kse: 122.6 },
  { month: 'Mar 24', smif: 126.0, kse: 124.8 },
  { month: 'Apr 24', smif: 128.9, kse: 126.6 },
  { month: 'May 24', smif: 132.5, kse: 129.1 },
  { month: 'Jun 24', smif: 134.2, kse: 131.0 },
  { month: 'Jul 24', smif: 136.8, kse: 133.5 },
  { month: 'Aug 24', smif: 140.0, kse: 135.8 },
  { month: 'Sep 24', smif: 141.5, kse: 136.9 },
  { month: 'Oct 24', smif: 143.2, kse: 138.5 },
  { month: 'Nov 24', smif: 145.8, kse: 140.6 },
  { month: 'Dec 24', smif: 147.9, kse: 144.0 },
];

const holdings = [
  { name: 'Oil and Gas Development Company Limited', weight: 10, shares: 480, return: 35.2 },
  { name: 'United Bank Limited', weight: 9, shares: 350, return: 84.5 },
  { name: 'Mari Energies', weight: 8, shares: 130, return: 18.5 },
  { name: 'National Bank of Pakistan', weight: 15, shares: 1550, return: 100.0 },
  { name: 'Lucky Cement', weight: 8, shares: 240, return: 41.9 },
  { name: 'Fauji Fertilizer Company', weight: 6, shares: 165, return: 24.1 },
  { name: 'Systems Limited', weight: 8, shares: 775, return: 41.7 },
  { name: 'NESTLE', weight: 5, shares: 6, return: -0.1 },
  { name: 'Ghandhara Automobiles Limited', weight: 9, shares: 215, return: 41.7 },
  { name: 'Bestway Cement Limited', weight: 5, shares: 125, return: 67.0 },
  { name: 'Engro Fertilizers', weight: 4, shares: 220, return: 20.9 },
  { name: 'Pakistan Tobacco Company Limited', weight: 3, shares: 25, return: 39.5 },
];

export default function SMIF() {
  const [open, setOpen] = useState(false);
  const smifStart = performanceData[0].smif;
  const smifEnd = performanceData[performanceData.length - 1].smif;
  const kseStart = performanceData[0].kse;
  const kseEnd = performanceData[performanceData.length - 1].kse;
  const smifReturn = ((smifEnd / smifStart) - 1) * 100;
  const kseReturn = ((kseEnd / kseStart) - 1) * 100;
  const outperformance = smifReturn - kseReturn;
  const pct = (n: number) => `${n >= 0 ? "+" : ""}${n.toFixed(1)}%`;

  const weeklyStart = new Date(2024, 5, 2);
  const weeklyEnd = new Date(2024, 8, 26);
  const weeklyTicks = (() => {
    const ticks: string[] = [];
    const d = new Date(weeklyStart);
    let i = 0;
    while (d <= weeklyEnd && i < performanceData.length) {
      ticks.push(performanceData[i].month);
      d.setDate(d.getDate() + 7);
      i++;
    }
    return ticks;
  })();
  const monthIndexMap = useMemo(() => {
    const map: Record<string, number> = {};
    for (let i = 0; i < performanceData.length; i++) {
      map[String(performanceData[i].month)] = i;
    }
    return map;
  }, []);
  const formatWeeklyTick = (value: any) => {
    const i = monthIndexMap[String(value)];
    if (i == null) return String(value);
    const d = new Date(weeklyStart);
    d.setDate(d.getDate() + i * 7);
    return d.toLocaleString("en-GB", { month: "short", day: "numeric" });
  };

  const labelFromValue = (value: any) => {
    const i = monthIndexMap[String(value)];
    if (i == null) return String(value);
    const d = new Date(weeklyStart);
    d.setDate(d.getDate() + i * 7);
    return d.toLocaleString("en-GB", { month: "long", day: "numeric" });
  };

  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      const title = labelFromValue(label);
      const bg = getComputedStyle(document.documentElement).getPropertyValue('--card') || '#ffffff';
      const border = getComputedStyle(document.documentElement).getPropertyValue('--border') || '#e5e7eb';
      return (
        <div style={{ backgroundColor: bg, border: `1px solid ${border}`, borderRadius: 8, padding: 8 }}>
          <div style={{ fontWeight: 600, marginBottom: 4 }}>{title}</div>
          {payload.map((p: any) => (
            <div key={p.dataKey} style={{ color: p.color, fontSize: 12 }}>
              {p.name}: {p.value}
            </div>
          ))}
        </div>
      );
    }
    return null;
  };
  const governance = [
    {
      name: "Dr. Ahsan Malik",
      title: "Faculty Advisor — Portfolio Management & Statistical Analysis",
      description:
        "Oversees fund portfolio strategy and performance analytics. Provides mentorship in quantitative methods, asset allocation, and statistical modeling to enhance research accuracy and portfolio optimization.",
    },
    {
      name: "Dr. Hina Rauf",
      title: "Faculty Advisor — Financial Ratios & Market Research",
      description:
        "Specializes in financial statement interpretation, ratio-based valuation, and macroeconomic trend analysis. Guides students in applying market research insights to inform evidence-based investment decisions.",
    },
    {
      name: "Ahmed Ali",
      title: "Lead Student Analyst — SMIF",
      description:
        "Leads the student research team, coordinates investment strategy implementation, and ensures analytical consistency across fund activities under faculty supervision.",
    },
    {
      name: "Maria Khan",
      title: "Student Analyst — Equity Research",
      description:
        "Conducts fundamental and sector-level research, builds valuation models, and prepares investment proposals for review by the Governance Panel.",
    },
    {
      name: "Bilal Hussain",
      title: "Student Analyst — Risk & Portfolio Management",
      description:
        "Focuses on portfolio risk assessment, performance evaluation, and diversification strategy to support sustainable fund growth.",
    },
    {
      name: "Sara Ahmed",
      title: "Student Analyst — Market Intelligence & Reporting",
      description:
        "Monitors market movements, macroeconomic indicators, and prepares detailed reporting dashboards for fund evaluation and decision-making.",
    },
  ];

  return (
    <MotionContainer className="bg-background min-h-screen py-20" data-testid="page-smif">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <MotionItem>
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-foreground mb-4">MAYS Student Managed Investment Fund</h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Pakistan's first Student Managed Investment Fund - Learn by managing a real portfolio
            </p>
          </div>
        </MotionItem>

        <MotionItem>
          <div className="bg-card rounded-xl p-8 border border-border mb-12">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-2xl font-semibold text-foreground">Portfolio Performance</h3>
              <div className="flex items-center space-x-4">
                <div className="text-right">
                  <div className="text-sm text-muted-foreground">Total Returns</div>
                  <div className="text-2xl font-bold text-success">{pct(smifReturn)}</div>
                </div>
                <div className="text-right">
                  <div className="text-sm text-muted-foreground">Outperformance vs KSE-100</div>
                  <div className="text-2xl font-bold text-primary">{pct(outperformance)}</div>
                </div>
              </div>
            </div>

            <ResponsiveContainer width="100%" height={320}>
              <LineChart data={performanceData}>
                <XAxis
                  dataKey="month"
                  tickFormatter={formatWeeklyTick}
                  ticks={weeklyTicks}
                  stroke={getComputedStyle(document.documentElement).getPropertyValue('--muted-foreground') || '#64748b'}
                />
                <YAxis domain={[100, 'dataMax']} stroke={getComputedStyle(document.documentElement).getPropertyValue('--muted-foreground') || '#64748b'} />
                <Tooltip content={<CustomTooltip />} />
                <Legend />
                <Line
                  type="monotone"
                  dataKey="smif"
                  stroke={getComputedStyle(document.documentElement).getPropertyValue('--success') || '#16a34a'}
                  strokeWidth={3}
                  name="MAYS SMIF Performance"
                />
                <Line
                  type="monotone"
                  dataKey="kse"
                  stroke={getComputedStyle(document.documentElement).getPropertyValue('--primary') || '#1d4ed8'}
                  strokeWidth={3}
                  name="KSE-100 Performance"
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </MotionItem>

        <MotionItem>
          <div className="bg-card rounded-xl p-8 border border-border mb-12">
            <h3 className="text-2xl font-semibold text-foreground mb-6">Current Holdings</h3>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-border">
                    <th className="text-left py-3 px-4 text-sm font-semibold text-muted-foreground">Company</th>
                    <th className="text-right py-3 px-4 text-sm font-semibold text-muted-foreground">Weight</th>
                    <th className="text-right py-3 px-4 text-sm font-semibold text-muted-foreground">Shares</th>
                    <th className="text-right py-3 px-4 text-sm font-semibold text-muted-foreground">Return</th>
                  </tr>
                </thead>
                <tbody>
                  {holdings.map((holding, idx) => (
                    <tr key={idx} className="border-b border-border hover:bg-muted transition-colors" data-testid={`row-holding-${idx}`}>
                      <td className="py-3 px-4">
                        <div className="text-sm text-foreground">{holding.name}</div>
                      </td>
                      <td className="py-3 px-4 text-right">
                        <div className="text-sm text-foreground">{holding.weight}%</div>
                      </td>
                      <td className="py-3 px-4 text-right">
                        <div className="text-sm text-foreground">{holding.shares.toLocaleString()}</div>
                      </td>
                      <td className="py-3 px-4 text-right">
                        <div className={`text-sm font-semibold ${holding.return >= 0 ? 'text-success' : 'text-destructive'}`}>{holding.return}%</div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </MotionItem>

        <MotionItem>
          <div className="bg-card rounded-xl p-8 border border-border mb-12">
            <h3 className="text-2xl font-semibold text-foreground mb-6">SMIF Governance Panel</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {governance.map((m, idx) => (
                <Card
                  key={m.name}
                  className="gradient-card border border-border/60 hover-lift transition-shadow duration-300 hover:shadow-xl"
                  data-testid={`gov-card-${idx + 1}`}
                >
                  <CardHeader className="pb-2">
                    <CardTitle className="text-xl text-foreground">{m.name}</CardTitle>
                    <CardDescription className="text-sm">{m.title}</CardDescription>
                  </CardHeader>
                  <CardContent className="pt-2">
                    <p className="text-sm text-foreground/90 leading-relaxed">{m.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </MotionItem>

        <MotionItem>
          <div className="glass-dark rounded-xl p-12 text-center">
            <h3 className="text-3xl font-bold text-foreground mb-4">Ready to Join MAYS SMIF?</h3>
            <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
              Gain hands-on experience managing real investments. Learn portfolio construction, risk management, and market analysis from industry professionals.
            </p>

            <Dialog open={open} onOpenChange={setOpen}>
              <DialogTrigger asChild>
                <button className="px-8 py-4 gradient-primary text-white rounded-lg font-semibold hover:opacity-90 transition-all hover-lift text-lg" data-testid="button-apply-smif">
                  Apply Now <ArrowRight className="inline ml-2" size={20} />
                </button>
              </DialogTrigger>

              <DialogContent>
                <DialogHeader>
                  <DialogTitle>Apply to MAYS SMIF</DialogTitle>
                  <DialogDescription>Please fill out the form below and our team will reach out.</DialogDescription>
                </DialogHeader>

                <form onSubmit={(e) => { e.preventDefault(); setOpen(false); (e.target as HTMLFormElement).reset(); }}>
                  <div className="grid grid-cols-1 gap-4 mt-4">
                    <Input name="name" placeholder="Full name" required />
                    <Input name="email" type="email" placeholder="Email address" required />
                    <Input name="university" placeholder="University / Affiliation" />
                    <Textarea name="message" placeholder="Tell us why you want to join" />
                  </div>

                  <DialogFooter>
                    <div className="flex w-full justify-end gap-2">
                      <DialogClose asChild>
                        <Button variant="outline">Cancel</Button>
                      </DialogClose>
                      <Button type="submit">Submit</Button>
                    </div>
                  </DialogFooter>
                </form>

              </DialogContent>
            </Dialog>

          </div>
        </MotionItem>
      </div>
    </MotionContainer>
  );
}
