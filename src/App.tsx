import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { AuthProvider, useAuth } from "@/hooks/useAuth";
import { PersonaProvider } from "@/contexts/PersonaContext";
import { LanguageProvider } from "@/contexts/LanguageContext";
import AppLayout from "@/components/AppLayout";
import CandidateLayout from "@/components/CandidateLayout";
import Landing from "./pages/Landing";
import Index from "./pages/Index";
import Pipeline from "./pages/Pipeline";
import Requisitions from "./pages/Requisitions";
import OwnerDashboard from "./pages/owner/OwnerDashboard";
import OwnerRequisitions from "./pages/owner/OwnerRequisitions";
import CreateRequisition from "./pages/owner/CreateRequisition";
import OwnerJDBuilder from "./pages/owner/OwnerJDBuilder";
import OwnerJDLibrary from "./pages/owner/OwnerJDLibrary";
import OwnerSkillWeights from "./pages/owner/OwnerSkillWeights";
import OwnerPanelSetup from "./pages/owner/OwnerPanelSetup";
import OwnerApprovalTracker from "./pages/owner/OwnerApprovalTracker";
import OwnerInsights from "./pages/owner/OwnerInsights";
import Interviews from "./pages/Interviews";
import HRHeadDashboard from "./pages/hr-head/HRHeadDashboard";
import HRHeadApprovals from "./pages/hr-head/HRHeadApprovals";
import HRHeadFeasibility from "./pages/hr-head/HRHeadFeasibility";
import HRHeadMarketIntelligence from "./pages/hr-head/HRHeadMarketIntelligence";
import HRHeadAnalytics from "./pages/hr-head/HRHeadAnalytics";
import HRHeadCostPerHire from "./pages/hr-head/HRHeadCostPerHire";
import HRHeadPipeline from "./pages/hr-head/HRHeadPipeline";
import HRHeadGovernance from "./pages/hr-head/HRHeadGovernance";
import HRHeadAudit from "./pages/hr-head/HRHeadAudit";
import HRTeamCases from "./pages/hr-team/HRTeamCases";
import HRTeamCaseDetail from "./pages/hr-team/HRTeamCaseDetail";
import HRTeamHRRounds from "./pages/hr-team/HRTeamHRRounds";
import HRTeamOffers from "./pages/hr-team/HRTeamOffers";
import HRTeamDocuments from "./pages/hr-team/HRTeamDocuments";
import HRTeamAnalytics from "./pages/hr-team/HRTeamAnalytics";
import HRTeamTemplates from "./pages/hr-team/HRTeamTemplates";
import HRTeamAudit from "./pages/hr-team/HRTeamAudit";
import RecruiterDashboard from "./pages/recruiter/RecruiterDashboard";
import RecruiterCandidates from "./pages/recruiter/RecruiterCandidates";
import RecruiterShortlist from "./pages/recruiter/RecruiterShortlist";
import RecruiterMissingInfo from "./pages/recruiter/RecruiterMissingInfo";
import RecruiterNewRequisition from "./pages/recruiter/RecruiterNewRequisition";
import RecruiterAnalytics from "./pages/recruiter/RecruiterAnalytics";
import RecruiterCandidateDetail from "./pages/recruiter/RecruiterCandidateDetail";
import InterviewRoom from "./pages/recruiter/InterviewRoom";
import PanelDashboard from "./pages/panel/PanelDashboard";
import PanelInterviews from "./pages/panel/PanelInterviews";
import PanelMonitor from "./pages/panel/PanelMonitor";
import PanelCandidateBrief from "./pages/panel/PanelCandidateBrief";
import PanelInterviewRoom from "./pages/panel/PanelInterviewRoom";
import PanelScorecard from "./pages/panel/PanelScorecard";
import PanelFeedbackList from "./pages/panel/PanelFeedbackList";
import PanelHistory from "./pages/panel/PanelHistory";
import InternalLogin from "./pages/InternalLogin";
import AdminAudit from "./pages/admin/AdminAudit";
import AdminDashboard from "./pages/admin/AdminDashboard";
import AdminUsersRoles from "./pages/admin/AdminUsersRoles";
import AdminAISettings from "./pages/admin/AdminAISettings";
import AdminBiasShield from "./pages/admin/AdminBiasShield";
import AdminIntegrations from "./pages/admin/AdminIntegrations";
import AdminWorkflows from "./pages/admin/AdminWorkflows";
import AdminThemeBranding from "./pages/admin/AdminThemeBranding";
import AdminGlobalSettings from "./pages/admin/AdminGlobalSettings";
import AdminMessaging from "./pages/admin/AdminMessaging";
import AdminSystemSetup from "./pages/admin/AdminSystemSetup";
import OwnerRequisitionDetail from "./pages/owner/OwnerRequisitionDetail";
import OwnerCandidateAssessment from "./pages/owner/OwnerCandidateAssessment";
import CandidateSignup from "./pages/CandidateSignup";
import CandidateLogin from "./pages/CandidateLogin";
import CandidateVerifyOtp from "./pages/CandidateVerifyOtp";
import CandidateDashboardPage from "./pages/candidate/CandidateDashboard";
import CandidateProfilePage from "./pages/candidate/CandidateProfilePage";
import CandidateApplications from "./pages/candidate/CandidateApplications";
import CandidateInterviewsPage from "./pages/candidate/CandidateInterviewsPage";
import CandidateDocuments from "./pages/candidate/CandidateDocuments";
import CandidateInterviewRoom from "./pages/candidate/CandidateInterviewRoom";
import CandidateAICoach from "./pages/candidate/CandidateAICoach";
import CandidateNotifications from "./pages/candidate/CandidateNotifications";
import CandidateSettingsPage from "./pages/candidate/CandidateSettingsPage";
import ResetPassword from "./pages/ResetPassword";
import NotFound from "./pages/NotFound";
import Forbidden from "./pages/Forbidden";
import RoleRedirect from "@/components/RoleRedirect";
import RoleRouteGuard from "@/components/RoleRouteGuard";
import { Loader2 } from "lucide-react";

const queryClient = new QueryClient();

/** Guard: must be authenticated (real or demo) */
function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const { user, loading, isDemo } = useAuth();
  if (loading) return <LoadingScreen />;
  if (!user && !isDemo) return <Navigate to="/" replace />;
  return <>{children}</>;
}

/** Guard: must be candidate role */
function CandidateGuard({ children }: { children: React.ReactNode }) {
  const { user, loading, isDemo, role } = useAuth();
  if (loading) return <LoadingScreen />;
  if (!user && !isDemo) return <Navigate to="/candidate/login" replace />;
  if (role && role !== "candidate" && role !== "admin") return <Navigate to="/app/dashboard" replace />;
  return <>{children}</>;
}

/** Guard: must be internal (non-candidate) role */
function InternalGuard({ children }: { children: React.ReactNode }) {
  const { user, loading, isDemo, role } = useAuth();
  if (loading) return <LoadingScreen />;
  if (!user && !isDemo) return <Navigate to="/login" replace />;
  if (role === "candidate") return <Navigate to="/candidate/dashboard" replace />;
  return <>{children}</>;
}

function LoadingScreen() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-background">
      <Loader2 className="h-8 w-8 animate-spin text-accent" />
    </div>
  );
}

function AppRoutes() {
  const { user, loading, isDemo } = useAuth();

  if (loading) return <LoadingScreen />;

  return (
    <Routes>
      {/* Public routes */}
      <Route path="/" element={(user || isDemo) ? <Navigate to="/app/dashboard" replace /> : <Landing />} />
      <Route path="/login" element={(user || isDemo) ? <Navigate to="/app/dashboard" replace /> : <InternalLogin />} />
      <Route path="/candidate/signup" element={(user || isDemo) ? <Navigate to="/candidate/dashboard" replace /> : <CandidateSignup />} />
      <Route path="/candidate/login" element={(user || isDemo) ? <Navigate to="/candidate/dashboard" replace /> : <CandidateLogin />} />
      <Route path="/candidate/verify-otp" element={<CandidateVerifyOtp />} />
      <Route path="/auth" element={<Navigate to="/login" replace />} />
      <Route path="/reset-password" element={<ResetPassword />} />
      <Route path="/forbidden" element={<Forbidden />} />

      {/* Candidate portal — isolated layout + routes */}
      <Route path="/candidate/*" element={
        <CandidateGuard>
          <CandidateLayout>
            <Routes>
              <Route path="/dashboard" element={<CandidateDashboardPage />} />
              <Route path="/profile" element={<CandidateProfilePage />} />
              <Route path="/applications" element={<CandidateApplications />} />
              <Route path="/interviews" element={<CandidateInterviewsPage />} />
              <Route path="/interviews/:id" element={<CandidateInterviewsPage />} />
              <Route path="/documents" element={<CandidateDocuments />} />
              <Route path="/interview-room/:id" element={<CandidateInterviewRoom />} />
              <Route path="/ai-coach" element={<CandidateAICoach />} />
              <Route path="/notifications" element={<CandidateNotifications />} />
              <Route path="/settings" element={<CandidateSettingsPage />} />
              <Route path="*" element={<Navigate to="/candidate/dashboard" replace />} />
            </Routes>
          </CandidateLayout>
        </CandidateGuard>
      } />

      {/* Internal portal — isolated layout + routes */}
      <Route path="/app/*" element={
        <InternalGuard>
          <PersonaProvider>
            <AppLayout>
              <Routes>
                <Route path="/dashboard" element={<RoleRedirect />} />

                {/* HR Head */}
                <Route path="/hr-head/dashboard" element={<RoleRouteGuard><HRHeadDashboard /></RoleRouteGuard>} />
                <Route path="/hr-head/approvals" element={<RoleRouteGuard><HRHeadApprovals /></RoleRouteGuard>} />
                <Route path="/hr-head/market-intelligence" element={<RoleRouteGuard><HRHeadMarketIntelligence /></RoleRouteGuard>} />
                <Route path="/hr-head/feasibility" element={<RoleRouteGuard><HRHeadFeasibility /></RoleRouteGuard>} />
                <Route path="/hr-head/analytics" element={<RoleRouteGuard><HRHeadAnalytics /></RoleRouteGuard>} />
                <Route path="/hr-head/analytics/cost-per-hire" element={<RoleRouteGuard><HRHeadCostPerHire /></RoleRouteGuard>} />
                <Route path="/hr-head/pipeline" element={<RoleRouteGuard><HRHeadPipeline /></RoleRouteGuard>} />
                <Route path="/hr-head/governance" element={<RoleRouteGuard><HRHeadGovernance /></RoleRouteGuard>} />
                <Route path="/hr-head/audit" element={<RoleRouteGuard><HRHeadAudit /></RoleRouteGuard>} />
                <Route path="/hr-head/notifications" element={<RoleRouteGuard><Index /></RoleRouteGuard>} />

                {/* HR Team */}
                <Route path="/hr-team/cases" element={<RoleRouteGuard><HRTeamCases /></RoleRouteGuard>} />
                <Route path="/hr-team/cases/:caseId" element={<RoleRouteGuard><HRTeamCaseDetail /></RoleRouteGuard>} />
                <Route path="/hr-team/hr-rounds" element={<RoleRouteGuard><HRTeamHRRounds /></RoleRouteGuard>} />
                <Route path="/hr-team/offers" element={<RoleRouteGuard><HRTeamOffers /></RoleRouteGuard>} />
                <Route path="/hr-team/documents" element={<RoleRouteGuard><HRTeamDocuments /></RoleRouteGuard>} />
                <Route path="/hr-team/analytics" element={<RoleRouteGuard><HRTeamAnalytics /></RoleRouteGuard>} />
                <Route path="/hr-team/audit" element={<RoleRouteGuard><HRTeamAudit /></RoleRouteGuard>} />
                <Route path="/hr-team/templates" element={<RoleRouteGuard><HRTeamTemplates /></RoleRouteGuard>} />

                {/* Recruiter */}
                <Route path="/recruiter/dashboard" element={<RoleRouteGuard><RecruiterDashboard /></RoleRouteGuard>} />
                <Route path="/recruiter/requisitions" element={<RoleRouteGuard><Requisitions /></RoleRouteGuard>} />
                <Route path="/recruiter/requisitions/new" element={<RoleRouteGuard><RecruiterNewRequisition /></RoleRouteGuard>} />
                <Route path="/recruiter/candidates" element={<RoleRouteGuard><RecruiterCandidates /></RoleRouteGuard>} />
                <Route path="/recruiter/shortlist" element={<RoleRouteGuard><RecruiterShortlist /></RoleRouteGuard>} />
                <Route path="/recruiter/ai-shortlist" element={<RoleRouteGuard><RecruiterShortlist /></RoleRouteGuard>} />
                <Route path="/recruiter/scheduling" element={<RoleRouteGuard><Interviews /></RoleRouteGuard>} />
                <Route path="/recruiter/interviews/:id/room" element={<RoleRouteGuard><InterviewRoom /></RoleRouteGuard>} />
                <Route path="/recruiter/missing-info" element={<RoleRouteGuard><RecruiterMissingInfo /></RoleRouteGuard>} />
                <Route path="/recruiter/analytics" element={<RoleRouteGuard><RecruiterAnalytics /></RoleRouteGuard>} />
                <Route path="/recruiter/candidates/:candidateId" element={<RoleRouteGuard><RecruiterCandidateDetail /></RoleRouteGuard>} />

                {/* Panel */}
                <Route path="/panel/dashboard" element={<RoleRouteGuard><PanelDashboard /></RoleRouteGuard>} />
                <Route path="/panel/interviews" element={<RoleRouteGuard><PanelInterviews /></RoleRouteGuard>} />
                <Route path="/panel/monitor" element={<RoleRouteGuard><PanelMonitor /></RoleRouteGuard>} />
                <Route path="/panel/candidate/:id" element={<RoleRouteGuard><PanelCandidateBrief /></RoleRouteGuard>} />
                <Route path="/panel/interview/:interviewId" element={<RoleRouteGuard><PanelInterviewRoom /></RoleRouteGuard>} />
                <Route path="/panel/scorecard/:interviewId" element={<RoleRouteGuard><PanelScorecard /></RoleRouteGuard>} />
                <Route path="/panel/feedback" element={<RoleRouteGuard><PanelFeedbackList /></RoleRouteGuard>} />
                <Route path="/panel/history" element={<RoleRouteGuard><PanelHistory /></RoleRouteGuard>} />

                {/* Requirement Owner */}
                <Route path="/owner/dashboard" element={<RoleRouteGuard><OwnerDashboard /></RoleRouteGuard>} />
                <Route path="/owner/requisitions" element={<RoleRouteGuard><OwnerRequisitions /></RoleRouteGuard>} />
                <Route path="/owner/requisitions/new" element={<RoleRouteGuard><CreateRequisition /></RoleRouteGuard>} />
                <Route path="/owner/requisitions/:requisitionId" element={<RoleRouteGuard><OwnerRequisitionDetail /></RoleRouteGuard>} />
                <Route path="/owner/assessment/:candidateId" element={<RoleRouteGuard><OwnerCandidateAssessment /></RoleRouteGuard>} />
                <Route path="/owner/jd-builder" element={<RoleRouteGuard><OwnerJDBuilder /></RoleRouteGuard>} />
                <Route path="/owner/jd-library" element={<RoleRouteGuard><OwnerJDLibrary /></RoleRouteGuard>} />
                <Route path="/owner/skill-weights" element={<RoleRouteGuard><OwnerSkillWeights /></RoleRouteGuard>} />
                <Route path="/owner/panel-setup" element={<RoleRouteGuard><OwnerPanelSetup /></RoleRouteGuard>} />
                <Route path="/owner/approvals" element={<RoleRouteGuard><OwnerApprovalTracker /></RoleRouteGuard>} />
                <Route path="/owner/insights" element={<RoleRouteGuard><OwnerInsights /></RoleRouteGuard>} />

                {/* Admin */}
                <Route path="/admin/dashboard" element={<RoleRouteGuard><AdminDashboard /></RoleRouteGuard>} />
                <Route path="/admin/settings" element={<RoleRouteGuard><AdminGlobalSettings /></RoleRouteGuard>} />
                <Route path="/admin/users" element={<RoleRouteGuard><AdminUsersRoles /></RoleRouteGuard>} />
                <Route path="/admin/ai-settings" element={<RoleRouteGuard><AdminAISettings /></RoleRouteGuard>} />
                <Route path="/admin/integrations" element={<RoleRouteGuard><AdminIntegrations /></RoleRouteGuard>} />
                <Route path="/admin/branding" element={<RoleRouteGuard><AdminThemeBranding /></RoleRouteGuard>} />
                <Route path="/admin/audit" element={<RoleRouteGuard><AdminAudit /></RoleRouteGuard>} />
                <Route path="/admin/thresholds" element={<RoleRouteGuard><AdminBiasShield /></RoleRouteGuard>} />
                <Route path="/admin/workflows" element={<RoleRouteGuard><AdminWorkflows /></RoleRouteGuard>} />
                <Route path="/admin/messaging" element={<RoleRouteGuard><AdminMessaging /></RoleRouteGuard>} />
                <Route path="/admin/system-setup" element={<RoleRouteGuard><AdminSystemSetup /></RoleRouteGuard>} />

                {/* Legacy shared routes - redirect */}
                <Route path="/pipeline" element={<RoleRouteGuard><Pipeline /></RoleRouteGuard>} />
                <Route path="/requisitions" element={<RoleRouteGuard><Requisitions /></RoleRouteGuard>} />
                <Route path="/interviews" element={<RoleRouteGuard><Interviews /></RoleRouteGuard>} />

                <Route path="*" element={<NotFound />} />
              </Routes>
            </AppLayout>
          </PersonaProvider>
        </InternalGuard>
      } />

      {/* Legacy redirects */}
      <Route path="/dashboard" element={<Navigate to="/app/dashboard" replace />} />
      <Route path="/pipeline" element={<Navigate to="/app/pipeline" replace />} />
      <Route path="/requisitions" element={<Navigate to="/app/requisitions" replace />} />
      <Route path="/interviews" element={<Navigate to="/app/interviews" replace />} />

      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <LanguageProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <AuthProvider>
            <AppRoutes />
          </AuthProvider>
        </BrowserRouter>
      </LanguageProvider>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
