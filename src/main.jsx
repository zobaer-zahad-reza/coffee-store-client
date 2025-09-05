import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { createBrowserRouter } from "react-router";
import { RouterProvider } from "react-router/dom";
import MainLayout from './Layouts/MainLayout.jsx';
import AddCoffee from './Components/AddCoffee.jsx';
import Home from './Components/Home.jsx';
import UpdateCoffee from './Components/UpdateCoffee.jsx';
import CoffeeDetails from './Components/CoffeeDetails.jsx';

const router = createBrowserRouter([
  {
    path: "/",
    Component: MainLayout,
    children:[
      {
        index: true,
        loader: () => fetch('http://localhost:4000/coffees'),
        element: <Home />
      },
      {
        path:"addCoffee",
        Component: AddCoffee
      },
      {
        path: "updateCoffee/:id",
        loader: ({params}) => fetch(`http://localhost:4000/coffees/${params.id}`),
        Component: UpdateCoffee
      },
      {
        path: "coffees/:id",
        loader: ({params}) => fetch(`http://localhost:4000/coffees/${params.id}`),
        Component: CoffeeDetails
      }
    ]
  },
]);

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
)
