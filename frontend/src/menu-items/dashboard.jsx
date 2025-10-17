// assets
import { DashboardOutlined } from '@ant-design/icons';

// icons
const icons = {
  DashboardOutlined
};

// ==============================|| MENU ITEMS - DASHBOARD ||============================== //

const dashboard = {
  id: 'group-dashboard',
  title: 'Navigation',
  type: 'group',
  children: [
    {
      id: 'dashboard',
      title: 'Dashboard',
      type: 'item',
      url: '/admin',
      icon: icons.DashboardOutlined,
      breadcrumbs: false
    },
    {
      id: 'studentMarks',
      title: 'Student Marks',
      type: 'item',
      url: '/admin/studentResults',
      icon: icons.DashboardOutlined,
      breadcrumbs: false
    },
    {
      id: 'districtsCourses',
      title: 'Districts & Courses',
      type: 'item',
      url: '/admin/districtsCourses',
      icon: icons.DashboardOutlined,
      breadcrumbs: false
    },
    {
      id: 'streamsCourses',
      title: 'Streams & Courses',
      type: 'item',
      url: '/admin/streamsCourses',
      icon: icons.DashboardOutlined,
      breadcrumbs: false
    },
    {
      id: 'universitiesCourses',
      title: 'Universities & Courses',
      type: 'item',
      url: '/admin/universitiesCourses',
      icon: icons.DashboardOutlined,
      breadcrumbs: false
    }
  ]
};

export default dashboard;
