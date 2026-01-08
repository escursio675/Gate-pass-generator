import { useState } from 'react';
import { useAuth } from '../contexts/AuthContext.jsx';
import ioclLogo from '../assets/iocl-logo.png';
import { userCredentials } from '../assets/userCredentials';

export default function Login() {
  const { login } = useAuth();
  const [selectedRole, setSelectedRole] = useState('');
  const [userId, setUserId] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');


  // Role descriptions
  const roleDescription = {
    intern: 'Apply for gate pass and track approval status',
    lndc: 'Verify academic and internship details',
    security: 'Perform security verification',
    cisf: 'Grant final approval and generate gate pass',
  };

  const handleLogin = (e) => {
    e.preventDefault();
    setError('');

    if (!selectedRole) return;

    const usersForRole = userCredentials[selectedRole];

    if (!usersForRole) {
      setError('Invalid role selected');
      return;
    }

    const validUser = usersForRole.find(
      (user) => user.id === userId && user.password === password
    );

    if (!validUser) {
      setError('Invalid ID or Password');
      return;
    }

    // Store logged-in user (frontend only)
    localStorage.setItem(
      'loggedInUser',
      JSON.stringify({
        role: selectedRole,
        ...validUser,
      })
    );

    login(selectedRole);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-gray-100 flex items-center justify-center p-4">
      <div className="bg-white rounded-lg shadow-xl p-8 w-full max-w-md">
        
        {/* ---------- LOGO & TITLE ---------- */}
        <div className="text-center mb-8">
          <img
            src={ioclLogo}
            alt="Indian Oil Corporation Limited"
            className="h-16 mx-auto mb-4"
          />
          <h1 className="text-2xl font-bold text-gray-900 mb-1">
            Digital Intern Gate Pass System
          </h1>
          <p className="text-gray-600 text-sm">
            Indian Oil Corporation Limited (IOCL)
          </p>
        </div>

        {/* ---------- LOGIN FORM ---------- */}
        <form onSubmit={handleLogin}>
          <div className="mb-6">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Select Your Role
            </label>

            <select
              value={selectedRole}
              onChange={(e) => setSelectedRole(e.target.value)}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              required
            >
              <option value="">-- Choose Role --</option>
              <option value="intern">Intern</option>
              <option value="lndc">Learning & Development Centre</option>
              <option value="security">Security Office</option>
              <option value="cisf">CISF Office</option>
            </select>

            {/* Role-based Credentials */}
            {selectedRole && (
              <div className="mb-6 space-y-4">
                <input
                  type="text"
                  placeholder={`${selectedRole.toUpperCase()} ID`}
                  value={userId}
                  onChange={(e) => setUserId(e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                  required
                />

                <input
                  type="password"
                  placeholder="Password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                  required
                />

                {error && (
                  <p className="text-sm text-red-600">{error}</p>
                )}
              </div>
            )}

            {/* Role description */}
            {selectedRole && (
              <p className="mt-2 text-sm text-gray-600">
                {roleDescription[selectedRole]}
              </p>
            )}
          </div>

          {/* Login button */}
          <button
            type="submit"
            disabled={!selectedRole}
            className={`w-full py-3 rounded-lg font-medium transition-colors ${
              selectedRole
                ? 'bg-blue-600 text-white hover:bg-blue-700'
                : 'bg-gray-300 text-gray-500 cursor-not-allowed'
            }`}
          >
            Login to Dashboard
          </button>
        </form>

        {/* ---------- FOOTER (UPDATED – STEP 2) ---------- */}
        <div className="mt-6 pt-6 border-t border-gray-200 text-center text-xs text-gray-500 space-y-2">
          <p className="font-medium text-gray-700">
            Indian Oil Corporation Limited – Digboi Refinery
          </p>
          <p>
            Asia’s oldest operating oil refinery (commissioned in 1901), located in Assam.
          </p>
          <p>
            Prototype system developed for intern onboarding and access management.
          </p>
        </div>
      </div>
    </div>
  );
}
