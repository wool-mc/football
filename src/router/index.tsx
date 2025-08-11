import { createBrowserRouter } from 'react-router-dom';

import Layout from '@/components/Layout/Layout';
import LeaguesList from '@/pages/LeaguesList';
import MatchesCalendar from '@/pages/MatchesCalendar';
import TeamsList from '@/pages/TeamsList';

const router = createBrowserRouter([
  {
    path: '/',
    element: <Layout />,
    children: [
      {
        path: '/',
        element: <LeaguesList />,
      },
      {
        path: '/teams',
        element: <TeamsList />,
      },
      {
        path: '/:source/:id/matches/',
        element: <MatchesCalendar />,
      },
    ],
  },
]);

export default router;
