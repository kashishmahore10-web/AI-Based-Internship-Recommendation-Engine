import React from 'react';
import { motion } from 'framer-motion';
import ProfileSummaryCard from './dashboard/ProfileSummaryCard';
import HighlightCards from './dashboard/HighlightCards';
import RecommendedInternships from './dashboard/RecommendedInternships';
import SkillGapAnalysis from './dashboard/SkillGapAnalysis';
import ProfileAnalytics from './dashboard/ProfileAnalytics';
import InternshipCategories from './dashboard/InternshipCategories';
import RecentActivity from './dashboard/RecentActivity';
import QuickActions from './dashboard/QuickActions';
import RecommendationInsights from './dashboard/RecommendationInsights';

const Dashboard = () => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="p-2 md:p-6 min-h-screen"
    >
      {/* Top Row: Profile Summary and Highlights */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
        <ProfileSummaryCard />
        <HighlightCards />
      </div>

      {/* Quick Actions */}
      <QuickActions />

      {/* Main Content: Recommendations and Skill Gap/Insights */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
        <div className="lg:col-span-2">
          <RecommendedInternships />
        </div>
        <div className="space-y-6">
          <SkillGapAnalysis />
          <RecommendationInsights />
        </div>
      </div>

      {/* Analytics and Categories */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        <ProfileAnalytics />
        <InternshipCategories />
      </div>

      {/* Recent Activity */}
      <RecentActivity />

    </motion.div>
  );
};

export default Dashboard;
