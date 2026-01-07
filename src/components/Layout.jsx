import { LogOut } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext.jsx';
import ioclLogo from '../assets/iocl-logo.png';

export default function Layout({ children, title }) {
  const { role, logout } = useAuth();

  const getRoleName = () => {
    switch (role) {
      case 'intern':
        return 'Intern Portal';
      case 'lndc':
        return 'Learning & Development Centre';
      case 'security':
        return 'Security Office';
      case 'cisf':
        return 'CISF Office';
      default:
        return '';
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      {/* ---------- HEADER ---------- */}
      <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            
            {/* Logo + Title */}
            <div className="flex items-center">
              <img
                src={ioclLogo}
                alt="Indian Oil Corporation Limited"
                className="h-10 w-auto mr-3"
              />
              <div>
                <h1 className="text-lg font-semibold text-gray-900">
                  Digital Intern Gate Pass System
                </h1>
                <p className="text-xs text-gray-500">
                  {getRoleName()} · Indian Oil Corporation Limited (IOCL)
                </p>
              </div>
            </div>

            {/* Logout */}
            <button
              onClick={logout}
              className="flex items-center px-4 py-2 text-sm font-medium text-gray-700 hover:text-gray-900 hover:bg-gray-100 rounded-md transition-colors"
            >
              <LogOut className="w-4 h-4 mr-2" />
              Logout
            </button>
          </div>
        </div>
      </header>

      {/* ---------- MAIN CONTENT ---------- */}
      <main className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-6">
          {title}
        </h2>
        {children}
      </main>

      {/* ---------- FOOTER ---------- */}
      <footer className="bg-white border-t text-center text-xs text-gray-500 py-3">
        © {new Date().getFullYear()} Indian Oil Corporation Limited · Digboi Refinery
      </footer>
    </div>
  );
}
