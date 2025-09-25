import { createBrowserRouter } from "react-router-dom";
import Home from "../components/Home";
import About from "../components/About";
import Tasks from "../components/Tasks";
import Completed from "../components/Completed";
import MainLayout from "../layout/MainLayout";
import { App } from "../App";
import TaskForm from "../components/TasksFrom";

export const Routes = createBrowserRouter([
  {
    path: "/",
    element: <App />,
  },
  {
    path: "/mainlayout",
    element: <MainLayout />,
    children: [
      {
        index: true,
        element: <Home />,
      },
      {
        path: "home",
        element: <Home />,
      },
      {
        path: "about",
        element: <About />,
      },
      {
        path: "tasks",
        element: <Tasks />,
      },
      {
        path: "completed",
        element: <Completed />,
      },
      {
        path: "taskform",
        element: <TaskForm />,
      },
    ],
  },
]);
