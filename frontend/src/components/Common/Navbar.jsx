import { useSelector, useDispatch } from 'react-redux';
     import { logout } from '../../redux/slices/authSlice';
     import { Link, useNavigate } from 'react-router-dom';

     const Navbar = () => {
       const { token, user } = useSelector((state) => state.auth);
       const dispatch = useDispatch();
       const navigate = useNavigate();

       const handleLogout = () => {
         dispatch(logout());
         navigate('/login');
       };

       return (
         <nav className="bg-blue-600 p-4">
           <div className="container mx-auto flex justify-between items-center">
             <Link to="/" className="text-white text-xl font-bold">User App</Link>
             <div>
               {token ? (
                 <>
                   <Link to="/profile" className="text-white mr-4">Profile</Link>
                   {user?.role === 'admin' && (
                     <Link to="/admin" className="text-white mr-4">Admin</Link>
                   )}
                   <button onClick={handleLogout} className="text-white">Logout</button>
                 </>
               ) : (
                 <>
                   <Link to="/login" className="text-white mr-4">Login</Link>
                   <Link to="/register" className="text-white">Register</Link>
                 </>
               )}
             </div>
           </div>
         </nav>
       );
     };

     export default Navbar;