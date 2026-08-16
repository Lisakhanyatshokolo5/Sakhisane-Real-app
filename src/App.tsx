import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AppProvider } from './context/AppContext';
import { PublicLayout, EntrepreneurLayout, SponsorLayout } from './layouts/Layouts';
import { Landing } from './pages/public/Landing';
import { About } from './pages/public/About';
import { HowItWorks } from './pages/public/HowItWorks';
import { ForEntrepreneurs } from './pages/public/ForEntrepreneurs';
import { ForSponsors } from './pages/public/ForSponsors';
import { Login } from './pages/public/Login';
import { Register } from './pages/public/Register';
import { SponsorRegister } from './pages/public/SponsorRegister';
import { EntrepreneurDashboard } from './pages/entrepreneur/Dashboard';
import { EntrepreneurProfile } from './pages/entrepreneur/Profile';
import { Learning } from './pages/entrepreneur/Learning';
import { CourseDetail } from './pages/entrepreneur/CourseDetail';
import { BusinessBuilder } from './pages/entrepreneur/BusinessBuilder';
import { AICoach } from './pages/entrepreneur/AICoach';
import { EntrepreneurMatches } from './pages/entrepreneur/Matches';
import { EntrepreneurConnections } from './pages/entrepreneur/Connections';
import { EntrepreneurMessages } from './pages/entrepreneur/Messages';
import { EntrepreneurNotifications } from './pages/entrepreneur/Notifications';
import { Settings } from './pages/Settings';
import { SponsorDashboard } from './pages/sponsor/Dashboard';
import { SponsorProfilePage } from './pages/sponsor/Profile';
import { Discover } from './pages/sponsor/Discover';
import { SponsorMatches } from './pages/sponsor/Matches';
import { EntrepreneurDetail } from './pages/sponsor/EntrepreneurDetail';
import { SponsorConnections } from './pages/sponsor/Connections';
import { SponsorMessages } from './pages/sponsor/Messages';
import { SponsorNotifications } from './pages/sponsor/Notifications';
import { SponsorImpact } from './pages/sponsor/Impact';

export default function App() {
  return (
    <AppProvider>
      <BrowserRouter>
        <Routes>
          {/* Public */}
          <Route element={<PublicLayout />}>
            <Route path="/" element={<Landing />} />
            <Route path="/about" element={<About />} />
            <Route path="/how-it-works" element={<HowItWorks />} />
            <Route path="/for-entrepreneurs" element={<ForEntrepreneurs />} />
            <Route path="/for-sponsors" element={<ForSponsors />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/register-sponsor" element={<SponsorRegister />} />
          </Route>

          {/* Entrepreneur */}
          <Route path="/entrepreneur" element={<EntrepreneurLayout />}>
            <Route index element={<Navigate to="/entrepreneur/dashboard" replace />} />
            <Route path="dashboard" element={<EntrepreneurDashboard />} />
            <Route path="profile" element={<EntrepreneurProfile />} />
            <Route path="learning" element={<Learning />} />
            <Route path="learning/:courseId" element={<CourseDetail />} />
            <Route path="business" element={<BusinessBuilder />} />
            <Route path="business/:section" element={<BusinessBuilder />} />
            <Route path="ai-coach" element={<AICoach />} />
            <Route path="matches" element={<EntrepreneurMatches />} />
            <Route path="connections" element={<EntrepreneurConnections />} />
            <Route path="messages" element={<EntrepreneurMessages />} />
            <Route path="notifications" element={<EntrepreneurNotifications />} />
            <Route path="settings" element={<Settings role="entrepreneur" />} />
          </Route>

          {/* Sponsor */}
          <Route path="/sponsor" element={<SponsorLayout />}>
            <Route index element={<Navigate to="/sponsor/dashboard" replace />} />
            <Route path="dashboard" element={<SponsorDashboard />} />
            <Route path="profile" element={<SponsorProfilePage />} />
            <Route path="discover" element={<Discover />} />
            <Route path="matches" element={<SponsorMatches />} />
            <Route path="entrepreneur/:id" element={<EntrepreneurDetail />} />
            <Route path="connections" element={<SponsorConnections />} />
            <Route path="messages" element={<SponsorMessages />} />
            <Route path="notifications" element={<SponsorNotifications />} />
            <Route path="impact" element={<SponsorImpact />} />
            <Route path="settings" element={<Settings role="sponsor" />} />
          </Route>

          {/* Fallback */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </AppProvider>
  );
}