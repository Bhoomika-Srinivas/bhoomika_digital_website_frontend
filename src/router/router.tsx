import { createBrowserRouter, type RouteObject } from 'react-router-dom';
import RootLayout, { ComingSoon } from '@/layout/root-layout';
import { NotFound } from '@/layout/not-found';
import HomePage from '@/app-modules/home-management/pages/home-page';

/** Loads a page before showing it, so scroll positions are restored against the full page. */
const page = (load: () => Promise<{ default: React.ComponentType }>): RouteObject['lazy'] =>
  async () => ({ Component: (await load()).default });

export const router = createBrowserRouter([
  {
    path: '/',
    element: <RootLayout />,
    HydrateFallback: () => null,
    children: [
      { index: true,                                    element: <HomePage /> },
      { path: 'products',                               lazy: page(() => import('@/app-modules/products-management/pages/products-page')) },
      { path: 'solutions',                              lazy: page(() => import('@/app-modules/solutions-management/pages/solutions-page')) },
      { path: 'category/:categorySlug',                 lazy: page(() => import('@/app-modules/category-management/pages/category-page')) },
      { path: 'category/:categorySlug/:productSlug',    lazy: page(() => import('@/app-modules/product-management/pages/product-page')) },
      { path: 'cart',      element: <ComingSoon title="Your Cart" /> },
      { path: 'checkout',  element: <ComingSoon title="Checkout" /> },
      { path: 'orders',    element: <ComingSoon title="My Orders" /> },
      { path: 'about',     lazy: page(() => import('@/app-modules/about-management/pages/about-page')) },
      { path: 'contact',   lazy: page(() => import('@/app-modules/contact-management/pages/contact-page')) },
      { path: '*',         element: <NotFound /> },
    ],
  },
]);
