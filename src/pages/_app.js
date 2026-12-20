import '@/styles/global.css';
import PageLayout from './layout';
import ReduxProvider from '@/redux/ReduxProvider';
import DashboardLayout from './dashboard/layout';
import { useEffect } from 'react';

export default function MyApp({ Component, pageProps, router }) {
  const noLayoutPages = ['/login', '/register', '/forgot-password', '/otp', '/404', '/onboarding'];
  const isDynamicRoute = router.pathname.startsWith('/reset/') && router.pathname.endsWith('/password');
  const isNoLayoutPage = noLayoutPages.includes(router.pathname) || isDynamicRoute;
  const dashboardRoutes = ['/dashboard','/auth/callback', '/dashboard/products','/dashboard/platform', '/dashboard/orderlist', '/dashboard/analytics', '/dashboard/accountsettings', '/dashboard/helpandsupport'  , '/dashboard/linkaccount','/dashboard/overview'  , '/dashboard/totalsales' , '/dashboard/activelisting' , '/dashboard/orders' , '/dashboard/flipkart'];
  const isDashboardLayoutPage = dashboardRoutes.includes(router.pathname);
  useEffect(() => {
    fetch('https://admin.naturalganic.com/api/visitors', { method: 'POST' }).catch(err => console.error('Visitor API Error:', err));
  }, []);
  if (isNoLayoutPage) {
    return (
      <>
        <ReduxProvider>
          <Component {...pageProps} />
        </ReduxProvider>
      </>
    );
  } else if (isDashboardLayoutPage) {
    return (
      <>
        <ReduxProvider>
          <DashboardLayout>
            <Component {...pageProps} />
          </DashboardLayout>
        </ReduxProvider>
      </>
    );
  }
  return (
    <ReduxProvider>
      {isNoLayoutPage ? (
        <>
          <Component {...pageProps} />
        </>
      ) : (
        <PageLayout>
          <Component {...pageProps} />
        </PageLayout>
      )}
    </ReduxProvider>
  );
}
