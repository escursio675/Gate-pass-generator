import { useState, useEffect } from 'react';
import Layout from './Layout';
import { CheckCircle, XCircle, FileText, Eye } from 'lucide-react';

/* ---------- Mock Applications ---------- */
const mockApplications = [
  {
    id: 'lndc1',
    name: 'Rahul Sharma',
    email: 'rahul@example.com',
    college: 'IIT Guwahati',
    department: 'Computer Science',
    duration_from: '2025-01-01',
    duration_to: '2025-01-30',
    created_at: '2024-12-20',
    status: 'submitted',
  },
  {
    id: 'lndc2',
    name: 'Ananya Singh',
    email: 'ananya@example.com',
    college: 'NIT Silchar',
    department: 'Mechanical',
    duration_from: '2025-01-05',
    duration_to: '2025-02-05',
    created_at: '2024-12-18',
    status: 'lndc_rejected',
    lndc_remarks: 'Incomplete documents',
  },
];

export default function LndcDashboard() {
  const [applications, setApplications] = useState([]);
  const [selectedApp, setSelectedApp] = useState(null);
  const [remarks, setRemarks] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    setApplications(
      mockApplications.filter((a) =>
        ['submitted', 'lndc_rejected'].includes(a.status)
      )
    );
  }, []);

  /* ---------- APPROVE WITH CONFIRMATION ---------- */
  const handleApprove = (appId) => {
    const confirmAction = window.confirm(
      'Are you sure you want to APPROVE this application?'
    );

    if (!confirmAction) return;

    setLoading(true);

    setApplications((prev) =>
      prev.map((app) =>
        app.id === appId
          ? {
              ...app,
              status: 'lndc_approved',
              lndc_remarks: remarks || 'Approved',
            }
          : app
      )
    );

    setSelectedApp(null);
    setRemarks('');
    setLoading(false);
  };

  /* ---------- REJECT WITH CONFIRMATION ---------- */
  const handleReject = (appId) => {
    if (!remarks.trim()) {
      alert('Please provide remarks for rejection');
      return;
    }

    const confirmAction = window.confirm(
      'Are you sure you want to REJECT this application?'
    );

    if (!confirmAction) return;

    setLoading(true);

    setApplications((prev) =>
      prev.map((app) =>
        app.id === appId
          ? {
              ...app,
              status: 'lndc_rejected',
              lndc_remarks: remarks,
            }
          : app
      )
    );

    setSelectedApp(null);
    setRemarks('');
    setLoading(false);
  };

  return (
    <Layout title="L&DC - Application Review">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* ---------- Applications List ---------- */}
        <div className="lg:col-span-1 bg-white rounded-lg shadow p-6">
          <h3 className="text-lg font-semibold mb-4">
            Pending Applications
          </h3>

          {applications.length === 0 ? (
            <p className="text-gray-500 text-sm">
              No pending applications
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
                  <div className="flex justify-between">
                    <div>
                      <p className="font-medium text-sm">{app.name}</p>
                      <p className="text-xs text-gray-600">
                        {app.college}
                      </p>
                      <p className="text-xs text-gray-500 mt-1">
                        {new Date(app.created_at).toLocaleDateString()}
                      </p>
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
              <div className="flex justify-between mb-6">
                <div>
                  <h3 className="text-xl font-semibold">
                    {selectedApp.name}
                  </h3>
                  <p className="text-sm text-gray-600">
                    Application ID:{' '}
                    {selectedApp.id.slice(0, 8)}
                  </p>
                </div>
                <span className="px-3 py-1 bg-blue-100 text-blue-800 text-sm rounded-full">
                  Pending Review
                </span>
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
                  Uploaded Documents
                </p>
                <div className="flex space-x-3">
                  <Doc name="Resume.pdf" />
                  <Doc name="ID_Proof.pdf" />
                </div>
              </div>

              <div className="mb-6">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Remarks
                </label>
                <textarea
                  value={remarks}
                  onChange={(e) => setRemarks(e.target.value)}
                  rows={4}
                  className="w-full px-3 py-2 border rounded-md"
                  placeholder="Enter remarks for this application..."
                />
              </div>

              <div className="flex space-x-3">
                <button
                  onClick={() => handleApprove(selectedApp.id)}
                  disabled={loading}
                  className="flex-1 flex items-center justify-center px-4 py-3 bg-blue-500 hover:bg-blue-600 text-white rounded-md transition-colors"
                >
                  <CheckCircle className="w-5 h-5 mr-2" />
                  Approve Application
                </button>

                <button
                  onClick={() => handleReject(selectedApp.id)}
                  disabled={loading}
                  className="flex-1 flex items-center justify-center px-4 py-3 bg-red-50 text-red-700 border border-red-200 hover:bg-red-100 rounded-md transition-colors"
                >
                  <XCircle className="w-5 h-5 mr-2" />
                  Reject Application
                </button>
              </div>
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center h-full text-gray-500">
              <FileText className="w-16 h-16 mb-4 text-gray-300" />
              <p>Select an application to review</p>
            </div>
          )}
        </div>
      </div>
    </Layout>
  );
}

/* ---------- Helpers ---------- */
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
