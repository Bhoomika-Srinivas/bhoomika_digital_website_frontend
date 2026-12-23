import { lazy, Suspense, type ReactNode } from 'react';
import { createBrowserRouter } from 'react-router-dom';
import RootLayout, { ComingSoon, NotFound } from '@/layout/root-layout';
import { FEATURES } from '@/config/features';
import HomePage from '@/app-modules/home-management/pages/home-page';
const CategoryPage = lazy(() => import('@/app-modules/category-management/pages/category-page'));
const ProductPage = lazy(() => import('@/app-modules/product-management/pages/product-page'));
const SolutionsPage = lazy(() => import('@/app-modules/solutions-management/pages/solutions-page'));
const ProductsPage = lazy(() => import('@/app-modules/products-management/pages/products-page'));
const AboutPage = lazy(() => import('@/app-modules/about-management/pages/about-page'));
const ContactPage = lazy(() => import('@/app-modules/contact-management/pages/contact-page'));

// Pages other than Home load on demand, so the first visit downloads less
const page = (node: ReactNode) => <Suspense fallback={<div className="min-h-[60vh]" />}>{node}</Suspense>;

export const router = createBrowserRouter([
  {
    path: '/',
    element: <RootLayout />,
    children: [
      { index: true,                                    element: <HomePage /> },
      { path: 'products',                               element: page(<ProductsPage />) },
      { path: 'solutions',                              element: page(<SolutionsPage />) },
      { path: 'category/:categorySlug',                 element: page(<CategoryPage />) },
      { path: 'category/:categorySlug/:productSlug',    element: page(<ProductPage />) },
      // Online shop pages: hidden until FEATURES.shop is switched on
      ...(FEATURES.shop
        ? [
            { path: 'cart',     element: <ComingSoon title="Your Cart" /> },
            { path: 'checkout', element: <ComingSoon title="Checkout" /> },
            { path: 'orders',   element: <ComingSoon title="My Orders" /> },
          ]
        : []),
      { path: 'about',     element: page(<AboutPage />) },
      { path: 'contact',   element: page(<ContactPage />) },
      { path: '*',         element: <NotFound /> },
    ],
  },
]);
