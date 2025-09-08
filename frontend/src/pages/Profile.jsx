import { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { updateProfile, clearError } from '../redux/slices/authSlice';
import { Link } from 'react-router-dom';

const Profile = () => {
  const dispatch = useDispatch();
  const { user, isLoading, error } = useSelector((state) => state.auth);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    profileImage: null,
  });
  const [preview, setPreview] = useState('');
  const [successMessage, setSuccessMessage] = useState('');

  useEffect(() => {
    dispatch(clearError());
    if (user) {
      setFormData({
        name: user.name || '',
        email: user.email || '',
        profileImage: null,
      });
      setPreview(user.profileImage || '');
    }
  }, [user, dispatch]);

  useEffect(() => {
    if (successMessage) {
      const timer = setTimeout(() => {
        setSuccessMessage('');
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, [successMessage]);

  const handleChange = (e) => {
    const { name, value, files } = e.target;
    if (name === 'profileImage') {
      const file = files[0];
      setFormData({ ...formData, profileImage: file });
      setPreview(URL.createObjectURL(file));
    } else {
      setFormData({ ...formData, [name]: value });
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const data = new FormData();
    data.append('name', formData.name);
    data.append('email', formData.email);
    if (formData.profileImage) {
      data.append('profileImage', formData.profileImage);
    } else {
      data.append('profileImage', preview);
    }

    dispatch(updateProfile(data)).then((result) => {
      if (!result.error) {
        setSuccessMessage('Profile picture updated!');
      }
    });
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100">
      <div className="bg-white p-8 rounded-lg shadow-lg w-full max-w-md">
        <h2 className="text-3xl font-bold mb-6 text-center text-gray-800">Profile</h2>
        {successMessage && (
          <div className="bg-green-500 text-white p-3 rounded-lg mb-4 text-center">
            {successMessage}
          </div>
        )}
        {error && <p className="text-red-500 mb-4 text-center">{error}</p>}
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-gray-700 font-medium mb-1">Name</label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <div>
            <label className="block text-gray-700 font-medium mb-1">Email</label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <div>
            <label className="block text-gray-700 font-medium mb-1">Profile Image</label>
            {preview && (
              <img
                src={preview.startsWith('http') || preview.startsWith('/uploads') ? preview : `http://localhost:5000${preview}`}
                alt="Profile Preview"
                className="w-32 h-32 object-cover rounded-full mx-auto mb-4"
              />
            )}
            <input
              type="file"
              name="profileImage"
              onChange={handleChange}
              className="w-full p-3 border rounded-lg"
              accept="image/jpeg,image/png"
            />
          </div>
          <button
            type="submit"
            className="w-full bg-blue-600 text-white p-3 rounded-lg hover:bg-blue-700 transition disabled:bg-blue-400"
            disabled={isLoading}
          >
            {isLoading ? 'Updating...' : 'Update Profile'}
          </button>
        </form>
        <p className="mt-4 text-center text-gray-600">
          Back to <Link to="/" className="text-blue-600 hover:underline">Home</Link>
        </p>
      </div>
    </div>
  );
};

export default Profile;