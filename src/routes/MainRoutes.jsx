import { lazy } from 'react';
import { Navigate } from 'react-router-dom';

import Loadable from 'components/Loadable';
import DashboardLayout from 'layout/Dashboard';
import PrivateRoute from './PrivateRoute';

const DashboardDefault = Loadable(lazy(() => import('pages/dashboard/default')));
const Color = Loadable(lazy(() => import('pages/component-overview/color')));
const Typography = Loadable(lazy(() => import('pages/component-overview/typography')));
const Shadow = Loadable(lazy(() => import('pages/component-overview/shadows')));
const Members = Loadable(lazy(() => import('pages/utilities/members')));
const SamplePage = Loadable(lazy(() => import('pages/extra-pages/sample-page')));
const Unauthorized = Loadable(lazy(() => import('pages/extra-pages/unauthorized')));
const AllRoles = Loadable(lazy(() => import('pages/roles/AllRoles')));
const CreateDepartment = Loadable(lazy(() => import('pages/department/CreateDepartment')));
const AddEmployee = Loadable(lazy(() => import('pages/department/AddEmployee')));
const CreateWorkflow = Loadable(lazy(() => import('pages/workflow/CreateWorkflow')));
// const PendingApprovals = Loadable(lazy(() => import('pages/jobs/PendingApprovals')));
// const JobDetailingPage = Loadable(lazy(() => import('pages/jobs/JobDetailingPage')));
// const ApprovedJobs = Loadable(lazy(() => import('pages/jobs/ApprovedJobs')));
const JobDetails = Loadable(lazy(() => import('pages/jobs/JobDetailsModal')));
const JobManagementPage = Loadable(lazy(() => import('pages/jobs/JobManagementPage')));
const JobApprovals = Loadable(lazy(() => import('pages/jobs/JobApprovals')));
const RejectJobs = Loadable(lazy(() => import('pages/jobs/RejectJobs')));
const PublishedJobs = Loadable(lazy(() => import('pages/jobs/PublishedJobs')));
const ResumeCollection = Loadable(lazy(() => import('pages/jobs/ResumeCollection')));
const CandidateSelection = Loadable(lazy(() => import('pages/jobs/CandidateSelection')));
const Interview = Loadable(lazy(() => import('pages/jobs/Interview')));
const InterviewChat = Loadable(lazy(() => import('pages/jobs/InterviewChat')));
const InterviewSummary = Loadable(lazy(() => import('pages/jobs/InterviewSummary')));




const MainRoutes = {
  path: '/',
  element: <PrivateRoute allowedRoles={['admin', 'user','hr','HR','superadmin']} />, // wrap protected routes
  children: [
    {
      path: '/',
      element: <DashboardLayout />,
      children: [
        { path: '/', element: <Navigate to="/dashboard" /> },
        { path: 'dashboard', element: <DashboardDefault /> },
        { path: 'typography', element: <Typography /> },
        { path: 'color', element: <Color /> },
        { path: 'shadow', element: <Shadow /> },
        { path: 'sample-page', element: <SamplePage /> },
        { path: 'unauthorized', element: <Unauthorized /> },
        { path: 'members', element: <Members /> },
          { path: 'all-roles', element: <AllRoles /> },
        { path: 'create-department', element: <CreateDepartment /> },
        { path: 'add-employee', element: <AddEmployee /> },
        { path: 'create-workflow', element: <CreateWorkflow /> },
        // { path: 'pending-approvals', element: <PendingApprovals /> },
        // { path: 'job-detail/:jobId', element: <JobDetailingPage /> },
        // { path: 'approved-jobs', element: <ApprovedJobs /> },
        { path: 'job-creation', element: <JobManagementPage /> },
        { path: 'job-details/:jobId', element: <JobDetails /> },
        { path: 'approvals', element: <JobApprovals /> },
        { path: 'reject-jobs', element: <RejectJobs /> },
        { path: 'published-jobs', element: <PublishedJobs /> },
        { path: 'resume-collected', element: <ResumeCollection /> },
        { path: 'candidate-selection', element: <CandidateSelection /> },
        {path: 'interview',element: <Interview />},
        {path: 'interview/chat/:id',element: <InterviewChat />},
        {path: 'interview/summary/:id',element: <InterviewSummary />},



      ]
    }
  ]
};

export default MainRoutes;
