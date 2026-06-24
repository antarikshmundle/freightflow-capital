import {
  createRootRoute,
  createRoute,
  createRouter,
  RouterProvider,
  Outlet,
  Link,
  useNavigate,
} from '@tanstack/react-router';
import { Suspense, lazy } from 'react';
import Navigation from './components/layout/Navigation';
import Footer from './components/layout/Footer';

const Home = lazy(() => import('./pages/Home'));
const AIRiskEngine = lazy(() => import('./pages/AIRiskEngine'));
const FleetDashboard = lazy(() => import('./pages/FleetDashboard'));
const Investor = lazy(() => import('./pages/Investor'));
const Contact = lazy(() => import('./pages/Contact'));

function Layout() {
  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Navigation />
      <main className="flex-1">
        <Suspense
          fallback={
            <div className="flex items-center justify-center min-h-[60vh]">
              <div className="flex flex-col items-center gap-4">
                <div className="w-10 h-10 border-4 border-primary/30 border-t-primary rounded-full animate-spin" />
                <p className="text-muted-foreground text-sm font-medium">Loading...</p>
              </div>
            </div>
          }
        >
          <Outlet />
        </Suspense>
      </main>
      <Footer />
    </div>
  );
}

const rootRoute = createRootRoute({ component: Layout });

const indexRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/',
  component: Home,
});

const aiRiskRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/ai-risk-engine',
  component: AIRiskEngine,
});

const fleetDashboardRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/fleet-dashboard',
  component: FleetDashboard,
});

const investorRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/investor',
  component: Investor,
});

const contactRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/contact',
  component: Contact,
});

const routeTree = rootRoute.addChildren([
  indexRoute,
  aiRiskRoute,
  fleetDashboardRoute,
  investorRoute,
  contactRoute,
]);

const router = createRouter({ routeTree });

declare module '@tanstack/react-router' {
  interface Register {
    router: typeof router;
  }
}

export default function App() {
  return <RouterProvider router={router} />;
}
