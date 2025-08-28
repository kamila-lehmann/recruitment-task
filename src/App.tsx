import "./App.css";
import { createBrowserRouter, RouterProvider } from "react-router";
import Layout from "./components/layout/Layout";
import EventsList from "./components/event/EventsList";
import SingleEvent from "./components/event/SingleEvent";
import EventCreate from "./components/event/EventCreate";
import CssBaseline from "@mui/material/CssBaseline";

const router = createBrowserRouter([
  {
    Component: Layout,
    children: [
      {
        path: "/events",
        Component: EventsList,
      },
      {
        path: "/events/:id",
        Component: SingleEvent,
      },
      {
        path: "/events/add",
        Component: EventCreate,
      },
      {
        path: "*",
        Component: EventsList,
      },
    ],
  },
]);

function App() {
  return (
    <>
      <CssBaseline />
      <RouterProvider router={router} />
    </>
  );
}

export default App;
