import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import { GamesPage } from './Pages/GamesPage';
import { CreateGamePage } from './Pages/CreateGamePage';
import { Login } from './Pages/Login';
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import ProtectedRoute from './auth/protectedroute';

const router = createBrowserRouter([
  { path: "/Login", element: <Login /> },
  {
    path: "/",
    element: <ProtectedRoute />,
    children: [
      { path: "GamesPage", element: <GamesPage /> },
      { path: "CreateGamePage", element: <CreateGamePage /> }
    ]
  }
]);

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
);