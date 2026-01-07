import { useState, useEffect } from 'react';
import Layout from './Layout';
import {
  CheckCircle,
  XCircle,
  Clock,
  FileText,
  Upload,
  Download,
} from 'lucide-react';

/* ---------- Mock Applications ---------- */
const mockApplications = [
  {
    id: 'app1',
    name: 'Rahul Sharma',
    email: 'rahul@example.com',
    college: 'IIT Guwahati',
    department: 'Computer Science',
    duration_from: '2025-01-01',
    duration_to: '2025-01-30',
    status: 'submitted',
  },
  {
    id: 'app2',
    name: 'Ananya Singh',
    email: 'ananya@example.com',
    college: 'NIT Silchar',
    department: 'Mechanical',
    duration_from: '2025-01-05',
    duration_to: '2025-02-05',
    status: 'security_approved',
    security_remarks: 'Security clearance verified',
  },
  {
    id: 'app3',
    name: 'Vikram Patel',
    email: 'vikram@example.com',
    college: 'BITS Pilani',
    department: 'Electrical',
    duration_from: '2025-01-10',
    duration_to: '2025-02-10',
    status: 'gate_pass_generated',
  },
];

export default function InternDashboard() {
  const [showForm, setShowForm] = useState(true);
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(false);

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    college: '',
    duration_from: '',
    duration_to: '',
    department: '',
  });

  useEffect(() => {
    setApplications(mockApplications);
    if (mockApplications.length > 0) {
      setShowForm(false);
    }
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);

    const newApplication = {
      id: crypto.randomUUID(),
      ...formData,
      status: 'submitted',
    };

    setApplications((prev) => [newApplication, ...prev]);

    setFormData({
      name: '',
      email: '',
      college: '',
      duration_from: '',
      duration_to: '',
      department: '',
    });

    setShowForm(false);
    setLoading(false);
  };

  /* ---------- Status Badge ---------- */
  const getStatusBadge = (status) => {
    const config = {
      submitted: {
        label: 'Submitted',
        color: 'bg-blue-100 text-blue-800',
        icon: <Clock className="w-4 h-4" />,
      },
      lndc_approved: {
        label: 'L&DC Approved',
        color: 'bg-green-100 text-green-800',
        icon: <CheckCircle className="w-4 h-4" />,
      },
      lndc_rejected: {
        label: 'L&DC Rejected',
        color: 'bg-red-100 text-red-800',
        icon: <XCircle className="w-4 h-4" />,
      },
      security_approved: {
        label: 'Security Approved',
        color: 'bg-green-100 text-green-800',
        icon: <CheckCircle className="w-4 h-4" />,
      },
      cisf_approved: {
        label: 'CISF Approved',
        color: 'bg-green-100 text-green-800',
        icon: <CheckCircle className="w-4 h-4" />,
      },
      gate_pass_generated: {
        label: 'Gate Pass Generated',
        color: 'bg-green-100 text-green-800',
        icon: <CheckCircle className="w-4 h-4" />,
      },
    };

    const s = config[status] || config.submitted;

    return (
      <span
        className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium ${s.color}`}
      >
        {s.icon}
        <span className="ml-2">{s.label}</span>
      </span>
    );
  };

  /* ---------- Status Steps (IMPROVED – NO REDUNDANCY) ---------- */
  const getStatusSteps = (status) => {
    const steps = [
      { key: 'submitted', label: 'Submitted' },
      { key: 'lndc_approved', label: 'L&D' },
      { key: 'security_approved', label: 'Security' },
      { key: 'cisf_approved', label: 'CISF' },
      { key: 'gate_pass_generated', label: 'Gate Pass' },
    ];

    const currentIndex = steps.findIndex((s) => s.key === status);

    return steps.map((step, index) => {
      const completed = index <= currentIndex;

      return (
        <div key={step.key} className="flex flex-col items-center">
          <div className="flex items-center">
            <div
              className={`w-10 h-10 rounded-full flex items-center justify-center ${
                completed
                  ? 'bg-green-500 text-white'
                  : 'bg-gray-200 text-gray-400'
              }`}
            >
              {completed ? (
                <CheckCircle className="w-5 h-5" />
              ) : (
                index + 1
              )}
            </div>

            {index < steps.length - 1 && (
              <div
                className={`w-20 h-1 mx-2 ${
                  completed ? 'bg-green-500' : 'bg-gray-200'
                }`}
              />
            )}
          </div>

          {/* Label below step */}
          <span className="mt-1 text-xs text-gray-600">
            {step.label}
          </span>
        </div>
      );
    });
  };

  return (
    <Layout title="Intern Dashboard">
      <div className="space-y-6">
        {/* ---------- Application Form ---------- */}
        {showForm && (
          <div className="bg-white rounded-lg shadow p-6">
            <h3 className="text-xl font-semibold mb-4 flex items-center">
              <FileText className="w-5 h-5 mr-2 text-blue-600" />
              Submit Onboarding Application
            </h3>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {['name', 'email', 'college', 'department'].map((field) => (
                  <input
                    key={field}
                    required
                    placeholder={field.replace('_', ' ')}
                    value={formData[field]}
                    onChange={(e) =>
                      setFormData({ ...formData, [field]: e.target.value })
                    }
                    className="px-3 py-2 border rounded-md"
                  />
                ))}

                <input
                  type="date"
                  required
                  value={formData.duration_from}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      duration_from: e.target.value,
                    })
                  }
                  className="px-3 py-2 border rounded-md"
                />

                <input
                  type="date"
                  required
                  value={formData.duration_to}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      duration_to: e.target.value,
                    })
                  }
                  className="px-3 py-2 border rounded-md"
                />
              </div>

              <div className="border-2 border-dashed rounded-md p-6 text-center">
                <Upload className="w-8 h-8 mx-auto text-gray-400 mb-2" />
                <p className="text-sm text-gray-600">
                  Document upload placeholder
                </p>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full bg-blue-600 text-white py-3 rounded-md"
              >
                {loading ? 'Submitting...' : 'Submit Application'}
              </button>
            </form>
          </div>
        )}

        {/* ---------- Applications List ---------- */}
        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex justify-between mb-4">
            <h3 className="text-xl font-semibold">My Applications</h3>
            {!showForm && (
              <button
                onClick={() => setShowForm(true)}
                className="px-4 py-2 bg-blue-600 text-white rounded-md text-sm"
              >
                New Application
              </button>
            )}
          </div>

          {applications.map((app) => (
            <div
              key={app.id}
              className="border border-gray-200 rounded-lg p-6 mb-6"
            >
              <div className="flex justify-between mb-4">
                <div>
                  <h4 className="font-semibold text-lg">{app.name}</h4>
                  <p className="text-sm text-gray-600">{app.college}</p>
                </div>
                {getStatusBadge(app.status)}
              </div>

              <div className="flex justify-between mb-4">
                {getStatusSteps(app.status)}
              </div>

              {app.status === 'gate_pass_generated' && (
                <button className="flex items-center px-4 py-2 bg-green-600 text-white rounded-md">
                  <Download className="w-4 h-4 mr-2" />
                  Download Gate Pass
                </button>
              )}
            </div>
          ))}
        </div>
      </div>
    </Layout>
  );
}
