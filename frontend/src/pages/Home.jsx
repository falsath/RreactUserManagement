import { useSelector } from 'react-redux';
     import { Link } from 'react-router-dom';

     const Home = () => {
       const { user } = useSelector((state) => state.auth);

       return (
         <div className="flex items-center justify-center min-h-screen bg-gray-100">
           <div className="bg-white p-8 rounded-lg shadow-lg w-full max-w-md text-center">
             {user ? (
               <>
                 <h2 className="text-3xl font-bold mb-4 text-gray-800">Welcome, {user.name}!</h2>
                 {user.profileImage && (
                   <img
                     src={`http://localhost:5000${user.profileImage}`}
                     alt="Profile"
                     className="w-24 h-24 rounded-full mx-auto mb-4 object-cover"
                     onError={(e) => console.error('Image load error:', e)}
                   />
                 )}
                 <p className="text-gray-600 mb-4">Your email is {user.email}.</p>
                 <Link
                   to="/profile"
                   className="inline-block bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition"
                 >
                   Go to Profile
                 </Link>
               </>
             ) : (
               <p className="text-gray-600">
                 Please <Link to="/login" className="text-blue-600 hover:underline">log in</Link> to view your details.
               </p>
             )}
           </div>
         </div>
       );
     };

     export default Home;