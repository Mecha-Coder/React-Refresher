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
import EditJobPage from "./pages/EditJobPage";


const App = () => {

  // 1) Add new job
  const addJob = async (newJob) => {
    const res = await fetch("http://localhost:8000/jobs", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(newJob),
    })
    return;
  }

  // 2) Delete Job
  const deleteJob = async (id) => {
    const res = await fetch(`http://localhost:8000/jobs/${id}`, {
      method: "DELETE",
    })
    return;
  }

  // 3) Edit job
  const editJob = async (id, editData) => {
    const res = await fetch(`http://localhost:8000/jobs/${id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(editData),
    })
    return;

  }

const router = createBrowserRouter(
  createRoutesFromElements(
    <Route path="/" element={<MainLayout />}>
      <Route index element={<HomePage />} />
      <Route path="/add-job" element={<AddJobPage addJobSubmit={addJob}/>} />
      <Route path="/jobs" element={<JobsPage/>} />
      <Route path="/job/:id" element={<JobPage deleteJob={deleteJob}/>} loader={jobLoader}/>
      <Route path="/edit-job/:id" element={<EditJobPage editJob={editJob}/>} loader={jobLoader}/>
      <Route path="*" element={<PageNotFound />} />
    </Route>
  )
);

  return (
    <RouterProvider router={router} />
  )
}

export default App

