import { useState } from 'react';
import Layout from './Layout';
import {
  CheckCircle,
  Clock,
  Upload,
  Download,
} from 'lucide-react';
import { useAuth } from '../contexts/AuthContext.jsx';

export default function InternDashboard() {
  const { user } = useAuth();
  const [application, setApplication] = useState(null);
  const [loading, setLoading] = useState(false);

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    college: '',
    department: '',
    duration_from: '',
    duration_to: '',
    acceptanceLetter: null,
    collegeId: null,
    photo: null,
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);

    setApplication({
      ...formData,
      status: 'submitted',
    });

    setLoading(false);
  };

  const getStatusBadge = (status) => {
    const config = {
      submitted: {
        label: 'Submitted',
        color: 'bg-blue-200 text-blue-900',
        icon: <Clock className="w-4 h-4" />,
      },
      gate_pass_generated: {
        label: 'Gate Pass Generated',
        color: 'bg-green-200 text-green-900',
        icon: <CheckCircle className="w-4 h-4" />,
      },
    };

    const s = config[status];

    return (
      <span className={`inline-flex items-center px-4 py-1.5 rounded-full text-sm font-medium ${s.color}`}>
        {s.icon}
        <span className="ml-2">{s.label}</span>
      </span>
    );
  };

  return (
    <Layout title="Trainee">
      <div className="min-h-screen bg-blue-50 px-6 md:px-10 py-8">

        {!application && (
          <form onSubmit={handleSubmit} className="space-y-20">

            {/* NEW MESSAGE (ONLY CHANGE) */}
            <div className="text-xl font-semibold text-gray-900">
              <strong>Congatulations on being accepted as a Trainee at IOCL. Please fill out the following Onboarding Form:</strong>
            </div>

            {/* PERSONAL DETAILS */}
            <section>
              <h2 className="text-lg font-medium text-gray-900 mb-6">
                Personal & Academic Details
              </h2>
              <hr className="border-gray-400 mb-10" />

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {['name', 'email', 'college', 'department'].map((field) => (
                  <div key={field}>
                    <label className="block text-sm font-medium text-gray-800 mb-2">
                      {field.charAt(0).toUpperCase() + field.slice(1)}
                    </label>
                    <input
                      required
                      value={formData[field]}
                      onChange={(e) =>
                        setFormData({ ...formData, [field]: e.target.value })
                      }
                      className="w-full bg-white px-3 py-2 border border-gray-400 rounded-sm focus:outline-none focus:ring-1 focus:ring-blue-600"
                    />
                  </div>
                ))}
              </div>
            </section>

            {/* INTERNSHIP DURATION */}
            <section>
              <h2 className="text-lg font-medium text-gray-900 mb-6">
                Internship Duration
              </h2>
              <hr className="border-gray-400 mb-10" />

              <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                <div>
                  <label className="block text-sm font-medium text-gray-800 mb-2">
                    From
                  </label>
                  <input
                    type="date"
                    required
                    value={formData.duration_from}
                    onChange={(e) =>
                      setFormData({ ...formData, duration_from: e.target.value })
                    }
                    className="w-full bg-white px-3 py-2 border border-gray-400 rounded-sm"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-800 mb-2">
                    To
                  </label>
                  <input
                    type="date"
                    required
                    value={formData.duration_to}
                    onChange={(e) =>
                      setFormData({ ...formData, duration_to: e.target.value })
                    }
                    className="w-full bg-white px-3 py-2 border border-gray-400 rounded-sm"
                  />
                </div>
              </div>
            </section>

            {/* DOCUMENTS */}
            <section>
              <h2 className="text-lg font-medium text-gray-900 mb-6">
                Required Documents
              </h2>
              <hr className="border-gray-400 mb-10" />

              <div className="space-y-6">

                <div className="bg-white border border-gray-400 p-6 flex items-center justify-between">
                  <p className="text-sm text-gray-800">Acceptance Letter (PDF)</p>
                  <label className="flex items-center cursor-pointer text-blue-700">
                    <Upload className="w-4 h-4 mr-2" />
                    Upload
                    <input
                      type="file"
                      accept="application/pdf"
                      hidden
                      onChange={(e) =>
                        setFormData({ ...formData, acceptanceLetter: e.target.files[0] })
                      }
                    />
                  </label>
                </div>

                <div className="bg-white border border-gray-400 p-6 flex items-center justify-between">
                  <p className="text-sm text-gray-800">College ID (PDF)</p>
                  <label className="flex items-center cursor-pointer text-blue-700">
                    <Upload className="w-4 h-4 mr-2" />
                    Upload
                    <input
                      type="file"
                      accept="application/pdf"
                      hidden
                      onChange={(e) =>
                        setFormData({ ...formData, collegeId: e.target.files[0] })
                      }
                    />
                  </label>
                </div>

                <div className="bg-white border border-gray-400 p-6 flex items-center justify-between">
                  <p className="text-sm text-gray-800">Passport Size Photograph (JPG/PNG)</p>
                  <label className="flex items-center cursor-pointer text-blue-700">
                    <Upload className="w-4 h-4 mr-2" />
                    Upload
                    <input
                      type="file"
                      accept="image/png,image/jpeg"
                      hidden
                      onChange={(e) =>
                        setFormData({ ...formData, photo: e.target.files[0] })
                      }
                    />
                  </label>
                </div>

              </div>
            </section>

            <div>
              <button
                type="submit"
                disabled={loading}
                className="bg-blue-700 text-white px-14 py-2.5 text-sm font-medium hover:bg-blue-800"
              >
                {loading ? 'Submitting...' : 'Submit'}
              </button>
            </div>
          </form>
        )}

        {application && (
          <div className="bg-white border border-gray-400 p-8 space-y-8 w-full">
            <div className="flex justify-between items-center">
              <h2 className="text-lg font-medium text-gray-900">
                Application Overview
              </h2>
              {getStatusBadge(application.status)}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 text-gray-800">
              <p><strong>Name:</strong> {application.name}</p>
              <p><strong>Email:</strong> {application.email}</p>
              <p><strong>College:</strong> {application.college}</p>
              <p><strong>Department:</strong> {application.department}</p>
              <p>
                <strong>Duration:</strong>{' '}
                {application.duration_from} → {application.duration_to}
              </p>
            </div>

            {application.status === 'gate_pass_generated' && (
              <button className="flex items-center bg-green-700 text-white px-8 py-2">
                <Download className="w-4 h-4 mr-2" />
                Download Gate Pass
              </button>
            )}
          </div>
        )}
      </div>
    </Layout>
  );
}
