import { createBrowserRouter, createRoutesFromElements, Route, RouterProvider } from 'react-router-dom'
import LoginPage from './components/Pages/LoginPage'
import LandingPage from './components/Pages/LandingPage';
// import ProductPage from './components/Pages/Product';
import UserDetails from './components/Pages/UserDetails';
import CheckoutPage from './components/Pages/Checkout';
// import VegetablesList from './components/Pages/Vegetables';
import CategoryPage from './components/Pages/ProductList';
import ProductList from './components/Pages/ProductList';
import CartPage from './components/Pages/Cart';

function App() {

  const router = createBrowserRouter([
    {
      path: "/",                 // Login page
      element: <LoginPage />,
    },
    {
      // path: "/login",            // Parent / layout route
      element: <UserDetails />,  // MUST render <Outlet />
      children: [
        {
          path: "landingPage",       // /login/landing
          element: <LandingPage />,
        },
        // {
        //   path: "category/:id",       // /login/product
        //   element: <ProductPage />,
        // },

        {
          path: "/category/:categoryName",       // /login/product
          element: <ProductList />,
        },
        {
          path: "/cartList",       // /login/product
          element: <CartPage />,
        },
        {
          path: "checkout",      // /login/checkout
          element: <CheckoutPage />,
        },
      ],
    },
  ]);

  // const router = createBrowserRouter([
  //   {
  //     path: "/",
  //     element: <LoginPage />,
  //   },
  //   {
  //     path: "/login",
  //     element: <UserDetails />,
  //     // errorElement: <ErrorPage />,
  //     children: [


  //       {
  //         path: "landingPage",
  //         element: <LandingPage />
  //       },
  //       {
  //         path: "product",
  //         element: <ProductPage />
  //       },
  //       {
  //         path: "checkout",
  //         element: <ProductPage />
  //       }
  //     ]
  //   }]);
  return (


    <>
      <RouterProvider router={router} />

    </>
  )
}

export default App
