import { Routes, Route, Navigate, useLocation } from "react-router-dom"
import Navbar from "./components/Navbar"
import Categories from "./components/Categories"
import FeaturedJobs from "./components/FeaturedJobs"
import CTA from "./components/CTA"
import Footer from "./components/Footer"
import Home from "./pages/Home"
import RemoteJobs from "./pages/RemoteJobs"
import Companies from "./pages/Companies"
import JobDetails from "./pages/JobDetails"
import PostJob from "./pages/PostJob"
import PostBattle from "./pages/PostBattle"
import ManageJobs from "./pages/ManageJobs";
import Applicants from "./pages/Applicants";
import ApplicantDetails from "./pages/ApplicantDetails";
import InterviewRoom from "./pages/InterviewRoom";
import Messages from "./pages/Messages";
import UserMessages from "./pages/UserMessages";
import Register from "./components/Register"
import Login from "./components/Login"
import UserProfile from "./pages/UserProfile"
import BusinessProfile from "./pages/BusinessProfile"
import UserProfileView from "./pages/UserProfileView"
import BusinessProfileView from "./pages/BusinessProfileView"
import ResumeBuilder from "./pages/ResumeBuilder";
import DailyChallenge from "./pages/DailyChallenge";
import PeerReview from "./pages/PeerReview";
import BlindBattles from "./pages/BlindBattles";
import Community from "./pages/Community";
import PostDetails from "./pages/PostDetails";
import AdminLayout from "./pages/admin/AdminLayout";
import AdminDashboard from "./pages/admin/AdminDashboard";
import AdminModeration from "./pages/admin/AdminModeration";
import AdminSupport from "./pages/admin/AdminSupport";
import SupportTicketDetails from "./pages/admin/SupportTicketDetails";
import AdminAnalytics from "./pages/admin/AdminAnalytics";
import AdminBroadcast from "./pages/admin/AdminBroadcast";
import AdminUsers from "./pages/admin/AdminUsers";
import AdminCompanies from "./pages/admin/AdminCompanies";
import AdminJobs from "./pages/admin/AdminJobs";
import AdminCompanyDetails from "./pages/admin/AdminCompanyDetails";
import AdminUserDetails from "./pages/admin/AdminUserDetails";
import AdminJobDetails from "./pages/admin/AdminJobDetails";
import AdminSettings from "./pages/admin/AdminSettings";
import AdminLogin from "./pages/admin/AdminLogin";
import UserApplications from "./pages/UserApplications";
import SavedJobs from "./pages/SavedJobs";
import PublicProfile from "./pages/PublicProfile";
import PublicCompanyProfile from "./pages/PublicCompanyProfile";
import RecruitmentSettings from "./pages/RecruitmentSettings";
import Onboarding from "./pages/Onboarding";
import Pricing from "./pages/Pricing";
import ForgotPassword from "./pages/ForgotPassword";
import ResetPassword from "./pages/ResetPassword";
import MockInterviewLanding from "./pages/mock-interview/MockInterviewLanding";
import InterviewSession from "./pages/mock-interview/InterviewSession";
import InterviewResults from "./pages/mock-interview/InterviewResults";
import { ToastProvider } from "./context/ToastContext";
import { PremiumProvider } from "./context/PremiumContext";
import { SavedJobsProvider } from "./context/SavedJobsContext";
import { ThemeProvider } from "./context/ThemeContext";
import { ApplicantsProvider } from "./context/ApplicantsContext";
import { KarmaProvider } from "./context/KarmaContext";
import { CommunityProvider } from "./context/CommunityContext";

// Legal Pages
import Privacy from "./pages/Privacy";
import Terms from "./pages/Terms";
import Security from "./pages/Security";

export default function App() {
  const location = useLocation();
  const isAdminRoute = location.pathname.startsWith("/admin");

  return (
    <ToastProvider>
      <ThemeProvider>
        <ApplicantsProvider>
          <PremiumProvider>
            <SavedJobsProvider>
              <KarmaProvider>
                <CommunityProvider>
                  {!isAdminRoute && <Navbar />}
                  <Routes>
                    <Route path="/" element={<Home />} />
                    <Route path="/categories" element={<Categories />} />
                    <Route path="/remote-jobs" element={<RemoteJobs />} />
                    <Route path="/cta" element={<CTA />} />
                    <Route path="/companies" element={<Companies />} />
                    <Route path="/remote-jobs/:id" element={<JobDetails />} />
                    <Route path="/job/:id" element={<JobDetails />} />
                    <Route path="/post-job" element={<PostJob />} />
                    <Route path="/pricing" element={<Pricing />} />
                    <Route path="/featured-jobs" element={<FeaturedJobs />} />
                    <Route path="/register" element={<Register />} />
                    <Route path="/onboarding" element={<Onboarding />} />
                    <Route path="/login" element={<Login />} />
                    <Route path="/forgot-password" element={<ForgotPassword />} />
                    <Route path="/reset-password" element={<ResetPassword />} />
                    <Route path="/user/profile" element={<UserProfile />} />
                    <Route path="/user/applications" element={<UserApplications />} />
                    <Route path="/user-messages" element={<UserMessages />} />
                    <Route path="/user/saved-jobs" element={<SavedJobs />} />
                    <Route path="/p/:id" element={<PublicProfile />} />
                    <Route path="/c/:id" element={<PublicCompanyProfile />} />
                    <Route path="/company/profile" element={<BusinessProfile />} />
                    <Route path="/profile/view" element={<UserProfileView />} />
                    <Route path="/company/view" element={<BusinessProfileView />} />
                    <Route path="/post-job" element={<PostJob />} />
                    <Route path="/company/post-battle" element={<PostBattle />} />
                    <Route path="/manage-jobs" element={<ManageJobs />} />
                    <Route path="/applicants" element={<Applicants />} />
                    <Route path="/applicants/:jobId" element={<Applicants />} />
                    <Route path="/applicants/details/:id" element={<ApplicantDetails />} />
                    <Route path="/interview/:id" element={<InterviewRoom />} />
                    <Route path="/user/resume-builder" element={<ResumeBuilder />} />
                    <Route path="/user/daily-challenge" element={<DailyChallenge />} />
                    <Route path="/user/peer-review" element={<PeerReview />} />
                    <Route path="/user/blind-battles" element={<BlindBattles />} />
                    <Route path="/community" element={<Community />} />
                    <Route path="/community/post/:id" element={<PostDetails />} />
                    <Route path="/messages" element={<Messages />} />
                    <Route path="/messsages" element={<Messages />} />
                    <Route path="/settings" element={<RecruitmentSettings />} />

                    {/* Legal Routes */}
                    <Route path="/privacy" element={<Privacy />} />
                    <Route path="/terms" element={<Terms />} />
                    <Route path="/security" element={<Security />} />

                    {/* Mock Interview Routes */}
                    <Route path="/mock-interview" element={<MockInterviewLanding />} />
                    <Route path="/mock-interview/session" element={<InterviewSession />} />
                    <Route path="/mock-interview/results" element={<InterviewResults />} />

                    {/* Admin Routes */}
                    <Route path="/admin/login" element={<AdminLogin />} />
                    <Route path="/admin" element={<AdminLayout />}>
                      <Route index element={<Navigate to="dashboard" replace />} />
                      <Route path="dashboard" element={<AdminDashboard />} />
                      <Route path="moderation" element={<AdminModeration />} />
                      <Route path="support" element={<AdminSupport />} />
                      <Route path="support/:id" element={<SupportTicketDetails />} />
                      <Route path="analytics" element={<AdminAnalytics />} />
                      <Route path="broadcast" element={<AdminBroadcast />} />
                      <Route path="users" element={<AdminUsers />} />
                      <Route path="users/:id" element={<AdminUserDetails />} />
                      <Route path="companies" element={<AdminCompanies />} />
                      <Route path="companies/:id" element={<AdminCompanyDetails />} />
                      <Route path="jobs" element={<AdminJobs />} />
                      <Route path="jobs/:id" element={<AdminJobDetails />} />                    </Route>
                  </Routes>
                  {!isAdminRoute && <Footer />}
                </CommunityProvider>
              </KarmaProvider>
            </SavedJobsProvider>
          </PremiumProvider>
        </ApplicantsProvider>
      </ThemeProvider>
    </ToastProvider>
  )
}