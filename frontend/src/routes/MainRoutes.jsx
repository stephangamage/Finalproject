import { lazy } from 'react';

import Loadable from 'components/Loadable';
import Dashboard from 'layout/Dashboard';
import StudentResults from 'pages/extra-pages/StudentResults';
import University from 'pages/extra-pages/University';
import StudentDashboard from 'pages/extra-pages/StudentDashboard';
import Zscore from 'pages/extra-pages/Zscore';
import Unis from 'pages/extra-pages/Unis';
import Login from 'pages/extra-pages/LoginPage';
import Profile from 'pages/extra-pages/Profile';
import Register from 'pages/extra-pages/RegisterPage';
import ForgotPassword from 'pages/extra-pages/ForgotPassword';
import UniversityInfo from 'pages/extra-pages/UniversityInfo';
import UpdateProfile from 'pages/extra-pages/UpdateProfile';
import CheckResults from 'pages/extra-pages/CheckResults';

const DashboardDefault = Loadable(lazy(() => import('pages/dashboard/index')));

const DistrictCourse = Loadable(lazy(() => import('pages/extra-pages/DistrictCourse')));
const StreamCourse = Loadable(lazy(() => import('pages/extra-pages/StreamCourse')));
const UniversityCourse = Loadable(lazy(() => import('pages/extra-pages/UniversityCourse')));
const SamplePage = Loadable(lazy(() => import('pages/extra-pages/sample-page')));

const MainRoutes = {
  path: '/',
  children: [
    {
      path: 'StudentDashboard',
      element: <StudentDashboard />
    },
    {
      path: 'University',
      element: <University />
    },
    {
      path: 'zscore',
      element: <Zscore />
    },
    {
      path: 'unis',
      element: <Unis />
    },
    {
      path: '/',
      element: <Login />
    },
    {
      path: 'Profile',
      element: <Profile />
    },
    {
      path: 'Register',
      element: <Register />
    },
    {
      path: 'ForgotPassword',
      element: <ForgotPassword />
    },
    {
      path: 'UniversityInfo',
      element: <UniversityInfo />
    },
    {
      path: 'Update-Profile',
      element: <UpdateProfile />
    },
    {
      path: 'CheckResults',
      element: <CheckResults />
    },
    {
      path: 'admin',
      element: <Dashboard />,
      children: [
        {
          path: '',
          element: <DashboardDefault />
        },
        {
          path: 'studentResults',
          element: <StudentResults />
        },
        {
          path: 'districtsCourses',
          element: <DistrictCourse />
        },
        {
          path: 'streamsCourses',
          element: <StreamCourse />
        },
        {
          path: 'universitiesCourses',
          element: <UniversityCourse />
        }
      ]
    }
  ]
};

export default MainRoutes;
