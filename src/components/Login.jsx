import { useState } from 'react';
import { useAuth } from '../contexts/AuthContext.jsx';
import ioclLogo from '../assets/iocl-logo.png';
import { useNavigate } from 'react-router-dom'; //new

export default function Login() {
  const { login } = useAuth();
  //const [selectedRole, setSelectedRole] = useState('');
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  const API_BASE = 'http://localhost:5000/api'; //new

  const roleDescription = {
    intern: 'Apply for gate pass and track approval status',
    lndc: 'Verify academic and internship details',
    security: 'Perform security verification',
    cisf: 'Grant final approval and generate gate pass',
  };

  //const isFormComplete = selectedRole && username && password;
  const isFormComplete = username && password;
  //old
  // const handleLogin = (e) => {
  //   e.preventDefault();
  //   if (!isFormComplete) return;
  //   login(selectedRole);
  // };

  //1st
  // const handleLogin = async (e) => {
  //   e.preventDefault();

  //   try {
  //     await login(username, password);

  //     // Get role from localStorage (set by AuthContext)
  //     const savedUser = JSON.parse(localStorage.getItem('user'));

  //     if (!savedUser) return;

  //     // Redirect based on role
  //     switch (savedUser.role) {
  //       case 'intern':
  //         navigate('/intern');
  //         break;
  //       case 'lndc':
  //         navigate('/lndc');
  //         break;
  //       case 'security':
  //         navigate('/security');
  //         break;
  //       case 'cisf':
  //         navigate('/cisf');
  //         break;
  //       default:
  //         navigate('/');
  //     }
  //   } catch (error) {
  //     alert('Invalid username or password');
  //   }
  // };

  //2nd
  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      const res = await fetch(`${API_BASE}/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, password }),
      });

      if (!res.ok) {
        throw new Error('Invalid credentials');
      }

      const data = await res.json();

      login(data.user, data.token);

      navigate(`/${data.user.role}`);
    } catch (err) {
      alert('Invalid username or password');
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-gray-100 flex flex-col">
      {/* ---------- MAIN CONTENT ---------- */}
      <div className="flex flex-1 items-center justify-center px-6">
        <div className="w-full max-w-lg">
          {/* ---------- LOGO & TITLE ---------- */}
          <div className="text-center mb-10">
            <img
              src={ioclLogo}
              alt="Indian Oil Corporation Limited"
              className="h-16 mx-auto mb-4"
            />
            <h1 className="text-2xl font-bold text-gray-900 mb-1">
              Digital Gate Pass System
            </h1>
          </div>

          {/* ---------- LOGIN FORM ---------- */}
          <form onSubmit={handleLogin} className="space-y-6">
            {/* Role selection */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Select Your Role
              </label>
              {/* <select
                value={selectedRole}
                onChange={(e) => setSelectedRole(e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                required
              >
                <option value="">-- Choose Role --</option>
                <option value="intern">Trainee</option>
                <option value="lndc">Learning & Development Centre</option>
                <option value="security">Security Office</option>
                <option value="cisf">CISF Office</option>
              </select>
              {selectedRole && (
                <p className="mt-2 text-sm text-gray-600">
                  {roleDescription[selectedRole]}
                </p>
              )} */}
            </div>

            {/* Username */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Username
              </label>
              <input
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                required
              />
            </div>

            {/* Password */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Password
              </label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                required
              />
            </div>

            {/* Login button */}
            <button
              type="submit"
              disabled={!isFormComplete}
              className={`w-full py-3 rounded-lg font-medium transition-colors ${
                isFormComplete
                  ? 'bg-blue-600 text-white hover:bg-blue-700'
                  : 'bg-gray-300 text-gray-500 cursor-not-allowed'
              }`}
            >
              Login
            </button>
          </form>
        </div>
      </div>

      {/* ---------- FOOTER ---------- */}
      <footer className="border-t border-gray-200 py-4 text-center text-xs text-gray-500 px-4">
        <p className="font-medium text-gray-700">
          Indian Oil Corporation Limited – Digboi Refinery
        </p>
        <p>
          Asia’s oldest operating oil refinery (commissioned in 1901), located in Assam.
        </p>
        <p>
          Prototype system developed for Trainee Onboarding.
        </p>
      </footer>
    </div>
  );
}
