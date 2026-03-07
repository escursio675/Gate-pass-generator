import { useState, useEffect } from 'react';
import Layout from './Layout';
import { CheckCircle, XCircle, FileText, Eye, Shield } from 'lucide-react';

function DocumentLink({ label, path }) {
  if (!path) return null;

  return (
    <a
      href={`${FILE_BASE}/${path}`}
      target="_blank"
      rel="noopener noreferrer"
      className="flex items-center px-3 py-2 bg-gray-100 rounded text-sm hover:bg-gray-200"
    >
      <span className="mr-2">📄</span>
      {label}
    </a>
  );
}

const API_BASE = 'http://localhost:5000/api';
const FILE_BASE = 'http://localhost:5000';

/* ---------------- COMPONENT ---------------- */

export default function SecurityDashboard() {
  const [applications, setApplications] = useState([]);
  const [selectedApp, setSelectedApp] = useState(null);
  const [remarks, setRemarks] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const fetchApplications = async () => {
      try {
        const resApproved = await fetch(
          `${API_BASE}/applications?status=lndc_approved`
        );
        const resRejected = await fetch(
          `${API_BASE}/applications?status=security_rejected`
        );

        const approved = await resApproved.json();
        const rejected = await resRejected.json();

        setApplications([...approved, ...rejected]);
      } catch (error) {
        console.error('Failed to fetch applications', error);
      }
    };

    fetchApplications();
  }, []);

  /* ---------- APPROVE WITH CONFIRMATION ---------- */
  const handleApprove = async (appId) => {
    if (!window.confirm('Approve and forward to CISF?')) return;

    setLoading(true);

    try {
      await fetch(`${API_BASE}/applications/${appId}/status`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          status: 'security_approved',
          remarks: remarks || 'Security clearance verified',
        }),
      });

      setApplications((prev) =>
        prev.filter((app) => app._id !== appId)
      );
    } catch (error) {
      console.error('Approve failed', error);
    }

    setSelectedApp(null);
    setRemarks('');
    setLoading(false);
  };

  /* ---------- REJECT WITH CONFIRMATION ---------- */
  const handleReject = async (appId) => {
    if (!remarks.trim()) {
      alert('Please provide remarks');
      return;
    }

    if (!window.confirm('Reject this application?')) return;

    setLoading(true);

    try {
      await fetch(`${API_BASE}/applications/${appId}/status`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          status: 'security_rejected',
          remarks,
        }),
      });
    } catch (error) {
      console.error('Reject failed', error);
    }

    setSelectedApp(null);
    setRemarks('');
    setLoading(false);
  };

  return (
    <Layout title="Security Office - Verification">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* LEFT PANEL */}
        <div className="lg:col-span-1 bg-white rounded-lg shadow p-6">
          <h3 className="text-lg font-semibold mb-4 flex items-center">
            <Shield className="w-5 h-5 mr-2 text-blue-600" />
            Approved by L&DC
          </h3>

          {applications.length === 0 ? (
            <p className="text-gray-500 text-sm">No applications pending</p>
          ) : (
            <div className="space-y-3">
              {applications.map((app) => (
                <div
                  key={app._id}
                  onClick={() => {
                    setSelectedApp(app);
                    setRemarks('');
                  }}
                  className={`p-4 border rounded-lg cursor-pointer transition-colors ${
                    selectedApp?._id === app._id
                      ? 'border-blue-500 bg-blue-50'
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                >
                  <div className="flex items-start justify-between">
                    <div>
                      <p className="font-medium text-sm">{app.name}</p>
                      <p className="text-xs text-gray-600">{app.department}</p>
                      <p className="text-xs text-gray-500 mt-1">
                        L&DC Approved:{' '}
                        {new Date(app.lndc_reviewed_at).toLocaleDateString()}
                      </p>
                    </div>
                    <Eye className="w-4 h-4 text-gray-400" />
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* RIGHT PANEL */}
        <div className="lg:col-span-2 bg-white rounded-lg shadow p-6">
          {selectedApp ? (
            <div>
              <div className="flex items-start justify-between mb-6">
                <div>
                  <h3 className="text-xl font-semibold">{selectedApp.name}</h3>
                  <p className="text-sm text-gray-600">
                    Application ID: {selectedApp._id.slice(0, 8)}
                  </p>
                </div>
                <span className="px-3 py-1 bg-green-100 text-green-800 text-sm rounded-full">
                  L&DC Approved
                </span>
              </div>

              <div className="grid grid-cols-2 gap-4 mb-6">
                <Info label="Email" value={selectedApp.email} />
                <Info label="College" value={selectedApp.college} />
                <Info label="Department" value={selectedApp.department} />
                <Info
                  label="Duration"
                  value={`${new Date(
                    selectedApp.duration_from
                  ).toLocaleDateString()} - ${new Date(
                    selectedApp.duration_to
                  ).toLocaleDateString()}`}
                />
              </div>

              {selectedApp.lndc_remarks && (
                <div className="mb-6 p-4 bg-green-50 border border-green-200 rounded-lg">
                  <p className="text-sm font-medium text-green-900 mb-1">
                    L&DC Remarks
                  </p>
                  <p className="text-sm text-green-800">
                    {selectedApp.lndc_remarks}
                  </p>
                </div>
              )}

              <div className="mb-6">
                <p className="text-sm font-medium text-gray-700 mb-2">
                  Uploaded Documents
                </p>
                <div className="flex space-x-3">
                  <DocumentLink
                    label="Acceptance Letter"
                    path={selectedApp?.documents?.acceptance_letter}
                  />
                  <DocumentLink
                    label="College ID"
                    path={selectedApp?.documents?.college_id}
                  />
                  <DocumentLink
                    label="Photograph"
                    path={selectedApp?.documents?.photo}
                  />
                </div>
              </div>

              <div className="mb-6">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Security Verification Remarks
                </label>
                <textarea
                  value={remarks}
                  onChange={(e) => setRemarks(e.target.value)}
                  rows={4}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500"
                  placeholder="Enter security verification remarks..."
                />
              </div>

              <div className="flex space-x-3">
                <button
                  onClick={() => handleApprove(selectedApp._id)}
                  disabled={loading}
                  className="flex-1 flex items-center justify-center px-4 py-3 bg-blue-500 hover:bg-blue-600 text-white rounded-md transition-colors"
                >
                  <CheckCircle className="w-5 h-5 mr-2" />
                  Approve - Forward to CISF
                </button>

                <button
                  onClick={() => handleReject(selectedApp._id)}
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
              <Shield className="w-16 h-16 mb-4 text-gray-300" />
              <p>Select an application for security verification</p>
            </div>
          )}
        </div>
      </div>
    </Layout>
  );
}

/* ---------------- SMALL UI HELPERS ---------------- */

function Info({ label, value }) {
  return (
    <div>
      <p className="text-sm font-medium text-gray-700">{label}</p>
      <p className="text-sm text-gray-900">{value}</p>
    </div>
  );
}

function Doc({ label }) {
  return (
    <div className="flex items-center px-3 py-2 bg-gray-100 rounded text-sm">
      <FileText className="w-4 h-4 mr-2 text-gray-600" />
      {label}
    </div>
  );
}
