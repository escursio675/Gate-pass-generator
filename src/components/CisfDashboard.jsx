import { useState, useEffect } from 'react';
import Layout from './Layout';
import {
  CheckCircle,
  FileText,
  Eye,
  ShieldCheck,
  Download,
} from 'lucide-react';

/* ---------- Mock Data (replaces Supabase) ---------- */
const mockApplications = [
  {
    id: 'a1b2c3d4e5',
    name: 'Rahul Sharma',
    email: 'rahul@example.com',
    college: 'IIT Guwahati',
    department: 'Computer Science',
    duration_from: '2025-01-01',
    duration_to: '2025-01-30',
    status: 'security_approved',
    lndc_remarks: 'Approved by L&DC',
    security_remarks: 'Security clearance verified',
  },
  {
    id: 'f6g7h8i9j0',
    name: 'Ananya Singh',
    email: 'ananya@example.com',
    college: 'NIT Silchar',
    department: 'Mechanical',
    duration_from: '2025-01-05',
    duration_to: '2025-02-05',
    status: 'cisf_approved',
  },
  {
    id: 'k1l2m3n4o5',
    name: 'Vikram Patel',
    email: 'vikram@example.com',
    college: 'BITS Pilani',
    department: 'Electrical',
    duration_from: '2025-01-10',
    duration_to: '2025-02-10',
    status: 'gate_pass_generated',
  },
];

export default function CisfDashboard() {
  const [applications, setApplications] = useState([]);
  const [selectedApp, setSelectedApp] = useState(null);
  const [remarks, setRemarks] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    setApplications(mockApplications);
  }, []);

  const handleApprove = (appId) => {
    setLoading(true);

    setApplications((prev) =>
      prev.map((app) =>
        app.id === appId
          ? {
              ...app,
              status: 'cisf_approved',
              cisf_remarks: remarks || 'CISF final approval granted',
            }
          : app
      )
    );

    setSelectedApp(null);
    setRemarks('');
    setLoading(false);
  };

  const handleGenerateGatePass = (appId) => {
    setLoading(true);

    setApplications((prev) =>
      prev.map((app) =>
        app.id === appId
          ? { ...app, status: 'gate_pass_generated' }
          : app
      )
    );

    alert('Gate Pass generated successfully!');
    setSelectedApp(null);
    setLoading(false);
  };

  return (
    <Layout title="CISF Office - Final Approval">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* ---------- Applications List ---------- */}
        <div className="lg:col-span-1 bg-white rounded-lg shadow p-6">
          <h3 className="text-lg font-semibold mb-4 flex items-center">
            <ShieldCheck className="w-5 h-5 mr-2 text-blue-600" />
            Applications
          </h3>

          {applications.length === 0 ? (
            <p className="text-gray-500 text-sm">
              No applications available
            </p>
          ) : (
            <div className="space-y-3">
              {applications.map((app) => (
                <div
                  key={app.id}
                  onClick={() => {
                    setSelectedApp(app);
                    setRemarks('');
                  }}
                  className={`p-4 border rounded-lg cursor-pointer transition-colors ${
                    selectedApp?.id === app.id
                      ? 'border-blue-500 bg-blue-50'
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                >
                  <div className="flex items-start justify-between">
                    <div>
                      <p className="font-medium text-sm">{app.name}</p>
                      <p className="text-xs text-gray-600">
                        {app.department}
                      </p>

                      {app.status === 'security_approved' && (
                        <span className="inline-block mt-1 px-2 py-0.5 bg-yellow-100 text-yellow-800 text-xs rounded">
                          Pending Review
                        </span>
                      )}

                      {app.status === 'cisf_approved' && (
                        <span className="inline-block mt-1 px-2 py-0.5 bg-blue-100 text-blue-800 text-xs rounded">
                          Approved
                        </span>
                      )}

                      {app.status === 'gate_pass_generated' && (
                        <span className="inline-block mt-1 px-2 py-0.5 bg-green-100 text-green-800 text-xs rounded">
                          Gate Pass Ready
                        </span>
                      )}
                    </div>

                    <Eye className="w-4 h-4 text-gray-400" />
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* ---------- Details Panel ---------- */}
        <div className="lg:col-span-2 bg-white rounded-lg shadow p-6">
          {selectedApp ? (
            <div>
              <div className="flex items-start justify-between mb-6">
                <div>
                  <h3 className="text-xl font-semibold">
                    {selectedApp.name}
                  </h3>
                  <p className="text-sm text-gray-600">
                    Application ID: {selectedApp.id.slice(0, 8)}
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4 mb-6">
                <Info label="Email" value={selectedApp.email} />
                <Info label="College" value={selectedApp.college} />
                <Info
                  label="Department"
                  value={selectedApp.department}
                />
                <Info
                  label="Duration"
                  value={`${new Date(
                    selectedApp.duration_from
                  ).toLocaleDateString()} - ${new Date(
                    selectedApp.duration_to
                  ).toLocaleDateString()}`}
                />
              </div>

              <div className="mb-6">
                <p className="text-sm font-medium text-gray-700 mb-2">
                  Documents
                </p>
                <div className="flex space-x-3">
                  <Doc name="Resume.pdf" />
                  <Doc name="ID_Proof.pdf" />
                </div>
              </div>

              {selectedApp.status === 'security_approved' && (
                <>
                  <textarea
                    value={remarks}
                    onChange={(e) => setRemarks(e.target.value)}
                    rows={4}
                    className="w-full mb-4 px-3 py-2 border rounded-md"
                    placeholder="Enter final approval remarks..."
                  />
                  <button
                    onClick={() =>
                      handleApprove(selectedApp.id)
                    }
                    disabled={loading}
                    className="w-full flex items-center justify-center px-4 py-3 bg-green-600 text-white rounded-md"
                  >
                    <CheckCircle className="w-5 h-5 mr-2" />
                    Grant Final Approval
                  </button>
                </>
              )}

              {selectedApp.status === 'cisf_approved' && (
                <button
                  onClick={() =>
                    handleGenerateGatePass(selectedApp.id)
                  }
                  className="w-full flex items-center justify-center px-4 py-3 bg-blue-600 text-white rounded-md"
                >
                  <Download className="w-5 h-5 mr-2" />
                  Generate Gate Pass
                </button>
              )}
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center h-full text-gray-500">
              <ShieldCheck className="w-16 h-16 mb-4 text-gray-300" />
              <p>Select an application for final review</p>
            </div>
          )}
        </div>
      </div>
    </Layout>
  );
}

/* ---------- Small Helpers ---------- */
function Info({ label, value }) {
  return (
    <div>
      <p className="text-sm font-medium text-gray-700">{label}</p>
      <p className="text-sm text-gray-900">{value}</p>
    </div>
  );
}

function Doc({ name }) {
  return (
    <div className="flex items-center px-3 py-2 bg-gray-100 rounded text-sm">
      <FileText className="w-4 h-4 mr-2 text-gray-600" />
      {name}
    </div>
  );
}
