import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, LineChart, Line, Legend } from "recharts";
import { hrAnalyticsMockData } from "@/data/hrTeamMockData";

const COLORS = ["hsl(var(--primary))", "hsl(var(--accent))", "#f59e0b", "#10b981", "#8b5cf6", "#ef4444"];

export default function HRTeamAnalytics() {
  const { timeToHire, offerAcceptance, dropOff, demandByDept, salaryVsBand } = hrAnalyticsMockData;

  const pieData = [
    { name: "Accepted", value: offerAcceptance.accepted },
    { name: "Rejected", value: offerAcceptance.rejected },
    { name: "Pending", value: offerAcceptance.pending },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-foreground">HR Analytics</h1>
        <p className="text-muted-foreground">Organization-wide hiring metrics (last 30 days)</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Time to Hire */}
        <Card>
          <CardHeader><CardTitle className="text-base">Time-to-Hire by Department (days)</CardTitle></CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={250}>
              <BarChart data={timeToHire}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="department" tick={{ fontSize: 12 }} />
                <YAxis />
                <Tooltip />
                <Bar dataKey="days" fill="hsl(var(--primary))" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Offer Acceptance */}
        <Card>
          <CardHeader><CardTitle className="text-base">Offer Acceptance Rate</CardTitle></CardHeader>
          <CardContent className="flex items-center justify-center">
            <ResponsiveContainer width="100%" height={250}>
              <PieChart>
                <Pie data={pieData} cx="50%" cy="50%" innerRadius={60} outerRadius={90} paddingAngle={5} dataKey="value" label={({ name, value }) => `${name}: ${value}`}>
                  {pieData.map((_, i) => <Cell key={i} fill={COLORS[i]} />)}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Drop-off Funnel */}
        <Card>
          <CardHeader><CardTitle className="text-base">Candidate Drop-off by Stage</CardTitle></CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={250}>
              <BarChart data={dropOff}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="stage" tick={{ fontSize: 11 }} />
                <YAxis />
                <Tooltip />
                <Bar dataKey="count" fill="hsl(var(--accent))" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Demand by Dept */}
        <Card>
          <CardHeader><CardTitle className="text-base">Hiring Demand by Department</CardTitle></CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={250}>
              <BarChart data={demandByDept}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="department" tick={{ fontSize: 12 }} />
                <YAxis />
                <Tooltip />
                <Legend />
                <Bar dataKey="openRoles" fill="hsl(var(--primary))" name="Open" radius={[4, 4, 0, 0]} />
                <Bar dataKey="filled" fill="#10b981" name="Filled" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Salary vs Band */}
        <Card className="md:col-span-2">
          <CardHeader><CardTitle className="text-base">Average Offer vs Band Midpoint (AED)</CardTitle></CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={250}>
              <BarChart data={salaryVsBand}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="role" tick={{ fontSize: 11 }} />
                <YAxis />
                <Tooltip />
                <Legend />
                <Bar dataKey="avgOffer" fill="hsl(var(--primary))" name="Avg Offer" radius={[4, 4, 0, 0]} />
                <Bar dataKey="bandMid" fill="#8b5cf6" name="Band Mid" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
