// assets
import {
  TeamOutlined,
  BarcodeOutlined,
  BgColorsOutlined,
  FontSizeOutlined
} from '@ant-design/icons';
import WorkOutlineIcon from '@mui/icons-material/WorkOutline';
import ApartmentIcon from '@mui/icons-material/Apartment';   
import GroupAddIcon from '@mui/icons-material/GroupAdd';
import AssignmentIcon from '@mui/icons-material/Assignment';
import PendingActionsIcon from '@mui/icons-material/PendingActions';
import CheckCircleOutlineIcon from '@mui/icons-material/CheckCircleOutline';
import CancelOutlinedIcon from '@mui/icons-material/CancelOutlined';
import DescriptionOutlinedIcon from '@mui/icons-material/DescriptionOutlined';
import SupervisorAccountIcon from '@mui/icons-material/SupervisorAccount';
import PeopleAltOutlinedIcon from '@mui/icons-material/PeopleAltOutlined';
import VideoCallOutlinedIcon from '@mui/icons-material/VideoCallOutlined';



// icons
const icons = {
  FontSizeOutlined,
  BgColorsOutlined,
  BarcodeOutlined,
  TeamOutlined
};

// ==============================|| MENU ITEMS - UTILITIES ||============================== //

// const utilities = {
//   id: 'utilities',
//   title: 'Menus',
//   type: 'group',
//   children: [

// {
//   id: 'job-creation',
//   title: 'Job Creation',
//   type: 'item',
//   url: '/job-creation',
//   icon: WorkOutlineIcon // you can change this to any suitable icon
// },
// {
//   id: 'approvals',
//   title: 'Approved Jobs',
//   type: 'item',
//   url: '/approvals',
//   icon: CheckCircleOutlineIcon // you can change this to any suitable icon
// },
// {
//   id: 'rejectJobs',
//   title: 'Rejected Jobs',
//   type: 'item',
//   url: '/reject-jobs',
//   icon: CancelOutlinedIcon // you can pick another icon if you prefer
// },

// {
//   id: 'publishedJobs',
//   title: 'Published Jobs',
//   type: 'item',
//   url: '/published-jobs',
//   icon: CheckCircleOutlineIcon // you can choose another icon if you prefer
// },

// {
//   id: 'resumeCollected',
//   title: 'Resume Collection',
//   type: 'item',
//   url: '/resume-collected',
//   icon: DescriptionOutlinedIcon // you can pick another icon if you prefer
// },
// {
//   id: 'candidateSelection',
//   title: 'Candidate Selection',
//   type: 'item',
//   url: '/candidate-selection',
//   icon: PeopleAltOutlinedIcon // you can change the icon if you prefer
// },

// {
//   id: 'interview',
//   title: 'Interview',
//   type: 'item',
//   url: '/interview',
//   icon: VideoCallOutlinedIcon // you can replace with another suitable icon if you prefer
// }

//   ]

  
// };

// export default utilities;

const utilities = {
  id: 'utilities',
  title: 'Menus',
  type: 'group',
  children: [
    // ------------------------------
    // Job Creation & Publish Section
    // ------------------------------
    {
      id: 'jobCreationHeading',
      title: (
        <span style={{ 
          fontWeight: 'bold', 
          color: '#1976d2', 
          textTransform: 'uppercase' 
        }}>
          Job Creation & Publish
        </span>
      ),
      type: 'item',
      url: '/#',
      icon: null
    },
    {
      id: 'job-creation',
      title: 'Job Creation',
      type: 'item',
      url: '/job-creation',
      icon: WorkOutlineIcon
    },
    {
      id: 'approvals',
      title: 'Approved Jobs',
      type: 'item',
      url: '/approvals',
      icon: CheckCircleOutlineIcon
    },
    {
      id: 'rejectJobs',
      title: 'Rejected Jobs',
      type: 'item',
      url: '/reject-jobs',
      icon: CancelOutlinedIcon
    },
    {
      id: 'publishedJobs',
      title: 'Published Jobs',
      type: 'item',
      url: '/published-jobs',
      icon: CheckCircleOutlineIcon
    },

    // ---------------------------------------
    // Candidate Selection & Shortlisting
    // ---------------------------------------
    {
      id: 'candidateSelectionHeading',
      title: (
        <span style={{ 
          fontWeight: 'bold', 
          color: '#1976d2', 
          textTransform: 'uppercase' 
        }}>
           Selection & Shortlisting
        </span>
      ),
      type: 'item',
      url: '/#',
      icon: null
    },
    {
      id: 'resumeCollected',
      title: 'Resume Collection',
      type: 'item',
      url: '/resume-collected',
      icon: DescriptionOutlinedIcon
    },
    {
      id: 'candidateSelection',
      title: 'Applied Candidates',
      type: 'item',
      url: '/candidate-selection',
      icon: PeopleAltOutlinedIcon
    },

    // -------------------------------
    // Interview Scheduling
    // -------------------------------
    {
      id: 'interviewHeading',
      title: (
        <span style={{ 
          fontWeight: 'bold', 
          color: '#1976d2', 
          textTransform: 'uppercase' 
        }}>
          Interview Scheduling
        </span>
      ),
      type: 'item',
      url: '/#',
      icon: null
    },
    {
      id: 'interview',
      title: 'Interview',
      type: 'item',
      url: '/interview',
      icon: VideoCallOutlinedIcon
    }
  ]
};

export default utilities;

