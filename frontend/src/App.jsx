import { Routes, Route } from 'react-router-dom';
     import Login from './pages/Login';
     import Home from './pages/Home';
     import Register from './pages/Register';
     import Profile from './pages/Profile';
     import AdminDashboard from './pages/AdminDashboard';
     import PrivateRoute from './components/Common/PrivateRoute';
     import Navbar from './components/Common/Navbar';

     function App() {
       return (
         <div className="min-h-screen bg-gray-100">
           <Navbar />
           <Routes>
             <Route path="/login" element={<Login />} />
             <Route path="/register" element={<Register />} />
             <Route
               path="/profile"
               element={
                 <PrivateRoute>
                   <Profile />
                 </PrivateRoute>
               }
             />
             <Route
               path="/admin"
               element={
                 <PrivateRoute adminOnly>
                   <AdminDashboard />
                 </PrivateRoute>
               }
             />
             <Route
               path="/"
               element={
                 <PrivateRoute>
                   <Home />
                 </PrivateRoute>
               }
             />
           </Routes>
         </div>
       );
     }

     export default App;