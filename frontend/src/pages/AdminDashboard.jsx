import { useEffect, useState } from 'react';
     import { useDispatch, useSelector } from 'react-redux';
     import { fetchUsers, createUser, updateUser, deleteUser } from '../redux/slices/userSlice';
     import { Link } from 'react-router-dom';

     const AdminDashboard = () => {
       const dispatch = useDispatch();
       const { users, isLoading, error } = useSelector((state) => state.users);
       const { user: currentUser } = useSelector((state) => state.auth);

       const [showCreateForm, setShowCreateForm] = useState(false);
       const [editUser, setEditUser] = useState(null);
       const [createFormData, setCreateFormData] = useState({
         name: '',
         email: '',
         password: '',
         role: 'user',
       });
       const [editFormData, setEditFormData] = useState({ name: '', email: '', role: '' });

       useEffect(() => {
         if (currentUser && currentUser.role === 'admin') {
           console.log('Admin user details:', { id: currentUser.id, email: currentUser.email, role: currentUser.role });
           console.log('Fetching users');
           dispatch(fetchUsers());
         }
       }, [dispatch, currentUser]);

       const handleCreateChange = (e) => {
         setCreateFormData({ ...createFormData, [e.target.name]: e.target.value });
       };

       const handleEditChange = (e) => {
         setEditFormData({ ...editFormData, [e.target.name]: e.target.value });
       };

       const handleCreateSubmit = (e) => {
         e.preventDefault();
         console.log('Creating user:', createFormData);
         dispatch(createUser(createFormData)).then((result) => {
           if (!result.error) {
             setShowCreateForm(false);
             setCreateFormData({ name: '', email: '', password: '', role: 'user' });
           }
         });
       };

       const handleEditSubmit = (e) => {
         e.preventDefault();
         console.log('Updating user:', editUser._id, editFormData);
         dispatch(updateUser({ id: editUser._id, userData: editFormData })).then((result) => {
           if (!result.error) {
             setEditUser(null);
           }
         });
       };

       const handleDelete = (id) => {
         if (window.confirm('Are you sure you want to delete this user?')) {
           console.log('Deleting user:', id);
           dispatch(deleteUser(id));
         }
       };

       return (
         <div className="flex items-center justify-center min-h-screen bg-gray-100">
           <div className="bg-white p-8 rounded-lg shadow-lg w-full max-w-4xl">
             <h2 className="text-3xl font-bold mb-6 text-center text-gray-800">Admin Dashboard</h2>
             {error && <p className="text-red-500 mb-4 text-center">Error: {error}</p>}

             {/* Create User Button */}
             <div className="mb-6 text-center">
               <button
                 onClick={() => setShowCreateForm(true)}
                 className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition"
               >
                 Create New User
               </button>
             </div>

             {/* Create User Form */}
             {showCreateForm && (
               <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
                 <div className="bg-white p-6 rounded-lg shadow-lg w-full max-w-md">
                   <h3 className="text-2xl font-bold mb-4 text-gray-800">Create User</h3>
                   <form onSubmit={handleCreateSubmit} className="space-y-4">
                     <div>
                       <label className="block text-gray-700 font-medium mb-1">Name</label>
                       <input
                         type="text"
                         name="name"
                         value={createFormData.name}
                         onChange={handleCreateChange}
                         className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                         required
                       />
                     </div>
                     <div>
                       <label className="block text-gray-700 font-medium mb-1">Email</label>
                       <input
                         type="email"
                         name="email"
                         value={createFormData.email}
                         onChange={handleCreateChange}
                         className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                         required
                       />
                     </div>
                     <div>
                       <label className="block text-gray-700 font-medium mb-1">Password</label>
                       <input
                         type="password"
                         name="password"
                         value={createFormData.password}
                         onChange={handleCreateChange}
                         className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                         required
                       />
                     </div>
                     <div>
                       <label className="block text-gray-700 font-medium mb-1">Role</label>
                       <select
                         name="role"
                         value={createFormData.role}
                         onChange={handleCreateChange}
                         className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                       >
                         <option value="user">User</option>
                         <option value="admin">Admin</option>
                       </select>
                     </div>
                     <div className="flex justify-end space-x-2">
                       <button
                         type="button"
                         onClick={() => setShowCreateForm(false)}
                         className="bg-gray-500 text-white px-4 py-2 rounded-lg hover:bg-gray-600 transition"
                       >
                         Cancel
                       </button>
                       <button
                         type="submit"
                         className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition disabled:bg-blue-400"
                         disabled={isLoading}
                       >
                         {isLoading ? 'Creating...' : 'Create'}
                       </button>
                     </div>
                   </form>
                 </div>
               </div>
             )}

             {/* Edit User Form */}
             {editUser && (
               <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
                 <div className="bg-white p-6 rounded-lg shadow-lg w-full max-w-md">
                   <h3 className="text-2xl font-bold mb-4 text-gray-800">Edit User</h3>
                   <form onSubmit={handleEditSubmit} className="space-y-4">
                     <div>
                       <label className="block text-gray-700 font-medium mb-1">Name</label>
                       <input
                         type="text"
                         name="name"
                         value={editFormData.name}
                         onChange={handleEditChange}
                         className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                         required
                       />
                     </div>
                     <div>
                       <label className="block text-gray-700 font-medium mb-1">Email</label>
                       <input
                         type="email"
                         name="email"
                         value={editFormData.email}
                         onChange={handleEditChange}
                         className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                         required
                       />
                     </div>
                     <div>
                       <label className="block text-gray-700 font-medium mb-1">Role</label>
                       <select
                         name="role"
                         value={editFormData.role}
                         onChange={handleEditChange}
                         className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                       >
                         <option value="user">User</option>
                         <option value="admin">Admin</option>
                       </select>
                     </div>
                     <div className="flex justify-end space-x-2">
                       <button
                         type="button"
                         onClick={() => setEditUser(null)}
                         className="bg-gray-500 text-white px-4 py-2 rounded-lg hover:bg-gray-600 transition"
                       >
                         Cancel
                       </button>
                       <button
                         type="submit"
                         className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition disabled:bg-blue-400"
                         disabled={isLoading}
                       >
                         {isLoading ? 'Updating...' : 'Update'}
                       </button>
                     </div>
                   </form>
                 </div>
               </div>
             )}

             {/* Users Table */}
             {isLoading && !showCreateForm && !editUser ? (
               <p className="text-center text-gray-600">Loading users...</p>
             ) : (
               <div className="overflow-x-auto">
                 <table className="w-full table-auto">
                   <thead>
                     <tr className="bg-gray-200">
                       <th className="px-4 py-2 text-left text-gray-700">Name</th>
                       <th className="px-4 py-2 text-left text-gray-700">Email</th>
                       <th className="px-4 py-2 text-left text-gray-700">Role</th>
                       <th className="px-4 py-2 text-left text-gray-700">Actions</th>
                     </tr>
                   </thead>
                   <tbody>
                     {users && users.length > 0 ? (
                       users.map((user) => (
                         <tr key={user._id} className="border-b">
                           <td className="px-4 py-2">{user.name}</td>
                           <td className="px-4 py-2">{user.email}</td>
                           <td className="px-4 py-2">{user.role}</td>
                           <td className="px-4 py-2 space-x-2">
                             <button
                               onClick={() => {
                                 setEditFormData({ name: user.name, email: user.email, role: user.role });
                                 setEditUser(user);
                               }}
                               className="bg-yellow-500 text-white px-3 py-1 rounded-lg hover:bg-yellow-600 transition"
                               disabled={isLoading}
                             >
                               Edit
                             </button>
                             <button
                               onClick={() => handleDelete(user._id)}
                               className="bg-red-600 text-white px-3 py-1 rounded-lg hover:bg-red-700 transition"
                               disabled={user.role === 'admin' || isLoading}
                             >
                               Delete
                             </button>
                           </td>
                         </tr>
                       ))
                     ) : (
                       <tr>
                         <td colSpan="4" className="px-4 py-2 text-center text-gray-600">
                           No users found
                         </td>
                       </tr>
                     )}
                   </tbody>
                 </table>
               </div>
             )}

             <p className="mt-4 text-center text-gray-600">
               Back to <Link to="/" className="text-blue-600 hover:underline">Home</Link>
             </p>
           </div>
         </div>
       );
     };

     export default AdminDashboard;