import {BrowserRouter ,Routes,Route} from 'react-router-dom'
import{AuthProvider} from './context/AuthContext.jsx';
import PrivateRoute from './components/PrivateRoute.jsx';
import Navbar from './components/Navbar.jsx';
import Login from './pages/Login.jsx'
import Register from './pages/Register.jsx'
import Jobs from './pages/Jobs.jsx'
import JobDetail from './pages/JobDetail.jsx';
import Dashboard from './pages/Dashboard.jsx';
import PostJob from './pages/PostJob.jsx';
import Viewapplicants from './pages/Viewapplicants.jsx';
import Home from './pages/Home.jsx';

export default function app(){
  return(
    <AuthProvider>
      <BrowserRouter>
        <Navbar />
        <Routes>
          <Route path='/' element={<Home/>}/>
          <Route path='/login' element={<Login/>}/>
          <Route path='/register' element={<Register/>}></Route>
          <Route path='/jobs' element={<Jobs/>}></Route>
          <Route path='/jobs/:id' element={<JobDetail/>}></Route>
          <Route path='/dashboard' element={<PrivateRoute><Dashboard/></PrivateRoute>}></Route>
          <Route path='/jobs/post-job' element={<PrivateRoute><PostJob/></PrivateRoute>}></Route>
          <Route path='/applications/:id' element={<PrivateRoute><Viewapplicants/></PrivateRoute>}></Route>
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}