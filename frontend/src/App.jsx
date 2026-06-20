import { BrowserRouter, Routes, Route } from 'react-router-dom';

import MainLayout from './components/layout/MainLayout';
import DashboardLayout from './components/layout/DashboardLayout';
import ProtectedRoute from './components/ProtectedRoute';

import Home from './pages/public/Home';
import PropertyList from './pages/public/PropertyList';
import PropertyDetail from './pages/public/PropertyDetail';
import Compare from './pages/public/Compare';
import About from './pages/public/About';
import Investments from './pages/public/Investments';
import Blog from './pages/public/Blog';
import BlogDetail from './pages/public/BlogDetail';
import Contact from './pages/public/Contact';

import Login from './pages/auth/Login';
import Register from './pages/auth/Register';

import Account from './pages/user/Account';

import AdminDashboard from './pages/admin/AdminDashboard';
import AdminProperties from './pages/admin/AdminProperties';
import AdminUsers from './pages/admin/AdminUsers';
import AdminInquiries from './pages/admin/AdminInquiries';
import AdminInspections from './pages/admin/AdminInspections';
import AdminAnalytics from './pages/admin/AdminAnalytics';

import AgentDashboard from './pages/agent/AgentDashboard';
import AgentProperties from './pages/agent/AgentProperties';
import AgentInquiries from './pages/agent/AgentInquiries';
import AgentInspections from './pages/agent/AgentInspections';

import NotFound from './pages/NotFound';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        <Route element={<MainLayout />}>
          <Route path="/" element={<Home />} />
          <Route path="/properties" element={<PropertyList />} />
          <Route path="/properties/:slug" element={<PropertyDetail />} />
          <Route path="/compare" element={<Compare />} />
          <Route path="/about" element={<About />} />
          <Route path="/investments" element={<Investments />} />
          <Route path="/blog" element={<Blog />} />
          <Route path="/blog/:slug" element={<BlogDetail />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/account" element={<ProtectedRoute><Account /></ProtectedRoute>} />
          <Route path="/account/favorites" element={<ProtectedRoute><Account /></ProtectedRoute>} />
        </Route>

        <Route element={<ProtectedRoute roles={['ADMIN']}><DashboardLayout variant="admin" /></ProtectedRoute>}>
          <Route path="/admin" element={<AdminDashboard />} />
          <Route path="/admin/properties" element={<AdminProperties />} />
          <Route path="/admin/users" element={<AdminUsers />} />
          <Route path="/admin/inquiries" element={<AdminInquiries />} />
          <Route path="/admin/inspections" element={<AdminInspections />} />
          <Route path="/admin/analytics" element={<AdminAnalytics />} />
        </Route>

        <Route element={<ProtectedRoute roles={['AGENT']}><DashboardLayout variant="agent" /></ProtectedRoute>}>
          <Route path="/agent" element={<AgentDashboard />} />
          <Route path="/agent/properties" element={<AgentProperties />} />
          <Route path="/agent/inquiries" element={<AgentInquiries />} />
          <Route path="/agent/inspections" element={<AgentInspections />} />
        </Route>

        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  );
}
