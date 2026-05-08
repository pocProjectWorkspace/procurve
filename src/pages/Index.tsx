import { usePersona } from "@/contexts/PersonaContext";
import StatCard from "@/components/dashboard/StatCard";
import RequisitionList from "@/components/dashboard/RequisitionList";
import UpcomingInterviews from "@/components/dashboard/UpcomingInterviews";
import CandidateTable from "@/components/dashboard/CandidateTable";
import SourcingFunnel from "@/components/dashboard/SourcingFunnel";
import ApplicationTracker from "@/components/candidate/ApplicationTracker";
import TasksDueToday from "@/components/dashboard/TasksDueToday";
import NotificationsFeed from "@/components/dashboard/NotificationsFeed";
import QuickActions from "@/components/dashboard/QuickActions";
import CandidateScoreLeaderboard from "@/components/dashboard/CandidateScoreLeaderboard";
import { statsData } from "@/data/mockData";
import {
  FileText, Users, Calendar, Clock, Sparkles, CheckCircle2,
  BriefcaseBusiness, TrendingUp, ClipboardCheck, DollarSign, BarChart3,
  Bot, FolderOpen
} from "lucide-react";
import { motion } from "framer-motion";

function RecruiterDashboard() {
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-4 gap-4">
        <StatCard label="Open Requisitions" value={statsData.openRequisitions} icon={FileText} trend="+2 this week" trendUp />
        <StatCard label="Active Candidates" value={statsData.activeCandidates} icon={Users} trend="+12 this week" trendUp />
        <StatCard label="Interviews This Week" value={statsData.interviewsThisWeek} icon={Calendar} accent />
        <StatCard label="Avg. Time to Hire" value={statsData.avgTimeToHire} icon={Clock} trend="-3 days vs last month" trendUp />
      </div>
      <div className="grid grid-cols-3 gap-6">
        <div className="col-span-2 space-y-6">
          <TasksDueToday role="recruiter" />
          <CandidateTable />
          <RequisitionList />
        </div>
        <div className="space-y-6">
          <QuickActions role="recruiter" />
          <SourcingFunnel />
          <CandidateScoreLeaderboard />
          <NotificationsFeed role="recruiter" />
          <UpcomingInterviews />
        </div>
      </div>
    </div>
  );
}

function OwnerDashboard() {
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-3 gap-4">
        <StatCard label="My Active Hires" value={4} icon={FileText} />
        <StatCard label="Candidates in Pipeline" value={44} icon={Users} trend="+8 new" trendUp />
        <StatCard label="AI Screened Today" value={23} icon={Sparkles} accent />
      </div>
      <div className="grid grid-cols-3 gap-6">
        <div className="col-span-2 space-y-6">
          <TasksDueToday role="requirement_owner" />
          <RequisitionList />
        </div>
        <div className="space-y-6">
          <QuickActions role="requirement_owner" />
          <NotificationsFeed role="requirement_owner" />
        </div>
      </div>
    </div>
  );
}

function PanelDashboard() {
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-3 gap-4">
        <StatCard label="Today's Interviews" value={2} icon={Calendar} accent />
        <StatCard label="Pending Scorecards" value={1} icon={CheckCircle2} />
        <StatCard label="This Week" value={5} icon={Clock} />
      </div>
      <div className="grid grid-cols-3 gap-6">
        <div className="col-span-2 space-y-6">
          <TasksDueToday role="panel" />
          <UpcomingInterviews />
        </div>
        <div className="space-y-6">
          <QuickActions role="panel" />
          <NotificationsFeed role="panel" />
        </div>
      </div>
    </div>
  );
}

function CandidateDashboard() {
  return (
    <div className="space-y-6">
      <ApplicationTracker currentStage="interview_2" />
      <div className="grid grid-cols-3 gap-6">
        <div className="col-span-2 space-y-6">
          <div className="rounded-xl border border-border bg-card shadow-card p-6">
            <h3 className="text-sm font-semibold text-foreground mb-3">Next Interview</h3>
            <div className="space-y-2">
              <p className="text-lg font-bold text-foreground">Senior React Developer</p>
              <p className="text-sm text-muted-foreground">Round 2 · Technical Deep Dive</p>
              <p className="text-sm text-accent font-medium">Today, 2:00 PM IST</p>
              <button className="mt-3 rounded-lg bg-accent px-4 py-2 text-sm font-semibold text-accent-foreground shadow-teal hover:brightness-110 transition">
                Join Interview Room
              </button>
            </div>
          </div>
          <div className="rounded-xl border border-border bg-card shadow-card p-6">
            <div className="flex items-center gap-2 mb-3">
              <FolderOpen className="h-4 w-4 text-accent" />
              <h3 className="text-sm font-semibold text-foreground">Document Upload Center</h3>
            </div>
            <div className="space-y-2 text-sm text-muted-foreground">
              <p>Resume — <span className="text-accent font-medium">Uploaded</span></p>
              <p>ID Proof — <span className="text-gold font-medium">Pending</span></p>
              <p>Cover Letter — <span className="text-muted-foreground">Optional</span></p>
            </div>
          </div>
        </div>
        <div className="space-y-6">
          <div className="rounded-xl border border-border bg-card shadow-card p-5">
            <div className="flex items-center gap-2 mb-3">
              <Bot className="h-4 w-4 text-accent" />
              <h3 className="text-sm font-semibold text-foreground">AI Concierge</h3>
            </div>
            <p className="text-xs text-muted-foreground mb-3">Ask about company, role, benefits, or policies</p>
            <a href="/candidate/assistant" className="flex items-center justify-center gap-2 rounded-lg bg-accent px-4 py-2 text-xs font-semibold text-accent-foreground hover:brightness-110 transition">
              <Bot className="h-3.5 w-3.5" /> Chat with AI
            </a>
          </div>
          <NotificationsFeed role="candidate" />
        </div>
      </div>
    </div>
  );
}

function HRHeadDashboard() {
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-4 gap-4">
        <StatCard label="Pending Approvals" value={2} icon={ClipboardCheck} accent />
        <StatCard label="Offers Pending" value={statsData.offersPending} icon={BriefcaseBusiness} />
        <StatCard label="Hired This Month" value={statsData.hiredThisMonth} icon={CheckCircle2} trend="+1 vs last month" trendUp />
        <StatCard label="Market Trends" value="Updated" icon={TrendingUp} />
      </div>
      <div className="grid grid-cols-3 gap-6">
        <div className="col-span-2 space-y-6">
          <TasksDueToday role="hr_head" />
          <RequisitionList />
        </div>
        <div className="space-y-6">
          <QuickActions role="hr_head" />
          <div className="rounded-xl border border-border bg-card shadow-card p-5">
            <div className="flex items-center gap-2 mb-3">
              <DollarSign className="h-4 w-4 text-accent" />
              <h3 className="text-sm font-semibold text-foreground">Budget vs Benchmark</h3>
            </div>
            <div className="space-y-2 text-xs text-muted-foreground">
              <div className="flex justify-between"><span>Sr. React Dev</span><span className="text-foreground font-medium">$120K–$160K</span></div>
              <div className="flex justify-between"><span>Market Avg</span><span className="text-accent font-medium">$135K</span></div>
              <div className="flex justify-between"><span>DevOps Eng</span><span className="text-foreground font-medium">$110K–$150K</span></div>
              <div className="flex justify-between"><span>Market Avg</span><span className="text-accent font-medium">$128K</span></div>
            </div>
          </div>
          <NotificationsFeed role="hr_head" />
          <UpcomingInterviews />
        </div>
      </div>
    </div>
  );
}

function HRTeamDashboard() {
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-4 gap-4">
        <StatCard label="HR Cases" value={3} icon={Users} />
        <StatCard label="Offers Pending" value={statsData.offersPending} icon={BriefcaseBusiness} accent />
        <StatCard label="Hired This Month" value={statsData.hiredThisMonth} icon={CheckCircle2} trend="+1 vs last month" trendUp />
        <StatCard label="Comp Reviews" value={2} icon={DollarSign} />
      </div>
      <div className="grid grid-cols-3 gap-6">
        <div className="col-span-2 space-y-6">
          <TasksDueToday role="hr_team" />
          <div className="rounded-xl border border-border bg-card shadow-card p-5">
            <div className="flex items-center gap-2 mb-4">
              <BriefcaseBusiness className="h-4 w-4 text-accent" />
              <h3 className="text-sm font-semibold text-foreground">Final Round Candidates</h3>
            </div>
            <div className="space-y-3">
              {[
                { name: "Raj Patel", role: "DevOps Engineer", stage: "HR Round", score: 91 },
                { name: "Emily Zhang", role: "Sr. React Developer", stage: "Interview 2", score: 94 },
              ].map(c => (
                <div key={c.name} className="flex items-center justify-between rounded-lg border border-border p-3">
                  <div>
                    <p className="text-sm font-medium text-foreground">{c.name}</p>
                    <p className="text-xs text-muted-foreground">{c.role} · {c.stage}</p>
                  </div>
                  <span className="text-lg font-bold text-accent">{c.score}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
        <div className="space-y-6">
          <QuickActions role="hr_team" />
          <div className="rounded-xl border border-border bg-card shadow-card p-5">
            <div className="flex items-center gap-2 mb-3">
              <DollarSign className="h-4 w-4 text-accent" />
              <h3 className="text-sm font-semibold text-foreground">Comp & Benefits</h3>
            </div>
            <div className="space-y-2 text-xs text-muted-foreground">
              <div className="flex justify-between"><span>Raj Patel — DevOps</span><span className="text-foreground font-medium">$140K proposed</span></div>
              <div className="flex justify-between"><span>Band Range</span><span className="text-accent font-medium">$110K–$150K</span></div>
            </div>
          </div>
          <NotificationsFeed role="hr_team" />
        </div>
      </div>
    </div>
  );
}

function AdminDashboard() {
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-4 gap-4">
        <StatCard label="Open Requisitions" value={statsData.openRequisitions} icon={FileText} />
        <StatCard label="Active Users" value={24} icon={Users} />
        <StatCard label="Workflows" value={6} icon={BarChart3} accent />
        <StatCard label="Audit Events" value={156} icon={Clock} />
      </div>
      <div className="grid grid-cols-3 gap-6">
        <div className="col-span-2 space-y-6">
          <TasksDueToday role="admin" />
          <CandidateTable />
        </div>
        <div className="space-y-6">
          <QuickActions role="admin" />
          <NotificationsFeed role="admin" />
        </div>
      </div>
    </div>
  );
}

export default function Index() {
  const { currentUser } = usePersona();

  const dashboards: Record<string, JSX.Element> = {
    recruiter: <RecruiterDashboard />,
    requirement_owner: <OwnerDashboard />,
    hr_head: <HRHeadDashboard />,
    hr_team: <HRTeamDashboard />,
    panel: <PanelDashboard />,
    candidate: <CandidateDashboard />,
    admin: <AdminDashboard />,
  };

  return (
    <motion.div
      key={currentUser.persona}
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.25 }}
    >
      {dashboards[currentUser.persona] || <RecruiterDashboard />}
    </motion.div>
  );
}
