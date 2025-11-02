import {
	Route,
	createBrowserRouter,
	createRoutesFromElements,
	RouterProvider,
} from "react-router-dom"

// Layout
import MainLayout from "./layout/MainLayout";


// Pages
import HomePage from "./pages/HomePage";
import JobsPage from "./pages/JobsPage";
import PageNotFound from "./pages/PageNotFound";
import JobPage, {jobLoader} from "./pages/JobPage";
import AddJobPage from "./pages/AddJobPage";

const router = createBrowserRouter(
  createRoutesFromElements(
    <Route path="/" element={<MainLayout />}>
      <Route index element={<HomePage />} />
      <Route path="/add-job" element={<AddJobPage/>} />
      <Route path="/jobs" element={<JobsPage/>} />
      <Route path="/job/:id" element={<JobPage />} loader={jobLoader}/>
      <Route path="*" element={<PageNotFound />} />
    </Route>
  )
);

const App = () => {
  return (
    <RouterProvider router={router} />
  )
}

export default App

