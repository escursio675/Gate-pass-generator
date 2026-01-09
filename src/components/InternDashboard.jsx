import { useState } from 'react';
import Layout from './Layout';
import {
  CheckCircle,
  Clock,
  Upload,
  Download,
  XCircle,
} from 'lucide-react';
import { useAuth } from '../contexts/AuthContext.jsx';

const API_BASE = 'http://localhost:5000/api';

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

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const payload = new FormData();

      payload.append('name', formData.name);
      payload.append('email', formData.email);
      payload.append('college', formData.college);
      payload.append('department', formData.department);
      payload.append('duration_from', formData.duration_from);
      payload.append('duration_to', formData.duration_to);

      payload.append('acceptance_letter', formData.acceptanceLetter);
      payload.append('college_id', formData.collegeId);
      payload.append('photo', formData.photo);

      const res = await fetch(
        'http://localhost:5000/api/applications',
        {
          method: 'POST',
          body: payload,
        }
      );

      if (!res.ok) {
        throw new Error('Failed to submit application');
      }

      const data = await res.json();
      setApplication(data);
    } catch (error) {
      alert('Application submission failed');
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  /* ---------- STATUS BADGES (UPDATED) ---------- */
  const getStatusBadge = (status) => {
    const config = {
      submitted: {
        label: 'Submitted',
        color: 'bg-blue-200 text-blue-900',
        icon: <Clock className="w-4 h-4" />,
      },
      lndc_rejected: {
        label: 'Rejected by L&DC',
        color: 'bg-red-200 text-red-900',
        icon: <XCircle className="w-4 h-4" />,
      },
      security_rejected: {
        label: 'Rejected by Security',
        color: 'bg-red-200 text-red-900',
        icon: <XCircle className="w-4 h-4" />,
      },
      cisf_rejected: {
        label: 'Rejected by CISF',
        color: 'bg-red-200 text-red-900',
        icon: <XCircle className="w-4 h-4" />,
      },
      cisf_approved: {
        label: 'Approved by CISF',
        color: 'bg-blue-200 text-blue-900',
        icon: <CheckCircle className="w-4 h-4" />,
      },
      gate_pass_generated: {
        label: 'Gate Pass Generated',
        color: 'bg-green-200 text-green-900',
        icon: <CheckCircle className="w-4 h-4" />,
      },
    };

    const s = config[status];

    // SAFETY CHECK HERE
    if (!s) {
      return (
        <span className="px-4 py-1.5 rounded-full text-sm bg-gray-200 text-gray-800">
          Unknown Status
        </span>
      );
    }

    return (
      <span
        className={`inline-flex items-center px-4 py-1.5 rounded-full text-sm font-medium ${s.color}`}
      >
        {s.icon}
        <span className="ml-2">{s.label}</span>
      </span>
    );
  };


  return (
    <Layout title="Trainee">
      <div className="min-h-screen bg-blue-50 px-6 md:px-10 py-8">

        {/* ---------- APPLICATION FORM ---------- */}
        {!application && (
          <form onSubmit={handleSubmit} className="space-y-20">

            <div className="text-xl font-semibold text-gray-900">
              <strong>
                Congratulations on being accepted as a Trainee at IOCL.
                Please fill out the following Onboarding Form:
              </strong>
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
                      className="w-full bg-white px-3 py-2 border border-gray-400 rounded-sm"
                    />
                  </div>
                ))}
              </div>
            </section>

            {/* DURATION */}
            <section>
              <h2 className="text-lg font-medium text-gray-900 mb-6">
                Internship Duration
              </h2>
              <hr className="border-gray-400 mb-10" />

              <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                <input
                  type="date"
                  required
                  value={formData.duration_from}
                  onChange={(e) =>
                    setFormData({ ...formData, duration_from: e.target.value })
                  }
                  className="border px-3 py-2"
                />
                <input
                  type="date"
                  required
                  value={formData.duration_to}
                  onChange={(e) =>
                    setFormData({ ...formData, duration_to: e.target.value })
                  }
                  className="border px-3 py-2"
                />
              </div>
            </section>

            {/* DOCUMENTS */}
            <section>
              <h2 className="text-lg font-medium text-gray-900 mb-6">
                Required Documents
              </h2>
              <hr className="border-gray-400 mb-10" />

              <div className="space-y-6">
                {/* Acceptance Letter */}
                <div className="bg-white border border-gray-400 p-6 flex justify-between">
                  <p>Acceptance Letter (PDF)</p>
                  <label className="text-blue-700 cursor-pointer">
                    <Upload className="inline w-4 h-4 mr-2" />
                    Upload
                    <input
                      type="file"
                      accept="application/pdf"
                      hidden
                      required
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          acceptanceLetter: e.target.files[0],
                        })
                      }
                    />
                  </label>
                </div>

                {/* College ID */}
                <div className="bg-white border border-gray-400 p-6 flex justify-between">
                  <p>College ID (PDF)</p>
                  <label className="text-blue-700 cursor-pointer">
                    <Upload className="inline w-4 h-4 mr-2" />
                    Upload
                    <input
                      type="file"
                      accept="application/pdf"
                      hidden
                      required
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          collegeId: e.target.files[0],
                        })
                      }
                    />
                  </label>
                </div>

                {/* Photograph */}
                <div className="bg-white border border-gray-400 p-6 flex justify-between">
                  <p>Passport Size Photograph (JPG / PNG)</p>
                  <label className="text-blue-700 cursor-pointer">
                    <Upload className="inline w-4 h-4 mr-2" />
                    Upload
                    <input
                      type="file"
                      accept="image/jpeg,image/png"
                      hidden
                      required
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          photo: e.target.files[0],
                        })
                      }
                    />
                  </label>
                </div>
              </div>
            </section>

            <button
              type="submit"
              disabled={loading}
              className={`px-14 py-2.5 text-white ${
                loading ? 'bg-gray-400 cursor-not-allowed' : 'bg-blue-700'
              }`}
            >
              {loading ? 'Submitting...' : 'Submit'}
            </button>
          </form>
        )}

        {/* ---------- APPLICATION STATUS VIEW ---------- */}
        {application && (
          <div className="bg-white border border-gray-400 p-8 space-y-8">
            <div className="flex justify-between items-center">
              <h2 className="text-lg font-medium text-gray-900">
                Application Overview
              </h2>
              {getStatusBadge(application.status)}
            </div>

            {/* ---------- SHOW REJECTION REMARKS (NEW) ---------- */}
            {application.status === 'lndc_rejected' && (
              <div className="p-4 bg-red-50 border border-red-200 rounded-md">
                <p className="font-medium text-red-900 mb-1">
                  Remarks from L&DC
                </p>
                <p className="text-sm text-red-800">
                  {application.lndc_remarks}
                </p>
              </div>
            )}

            {application.status === 'security_rejected' && (
              <div className="p-4 bg-red-50 border border-red-200 rounded-md">
                <p className="font-medium text-red-900 mb-1">
                  Remarks from Security Office
                </p>
                <p className="text-sm text-red-800">
                  {application.security_remarks}
                </p>
              </div>
            )}

            {application.status === 'cisf_rejected' && (
              <div className="p-4 bg-red-50 border border-red-200 rounded-md">
                <p className="font-medium text-red-900 mb-1">
                  Remarks from CISF
                </p>
                <p className="text-sm text-red-800">
                  {application.cisf_remarks}
                </p>
              </div>
            )}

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







//OLD CODE BELOW


// import { useState, useEffect } from 'react';
// import Layout from './Layout';
// import {
//   CheckCircle,
//   XCircle,
//   Clock,
//   FileText,
//   Upload,
//   Download,
// } from 'lucide-react';

// /* ---------- Mock Applications ---------- */
// const mockApplications = [
//   {
//     id: 'app1',
//     name: 'Rahul Sharma',
//     email: 'rahul@example.com',
//     college: 'IIT Guwahati',
//     department: 'Computer Science',
//     duration_from: '2025-01-01',
//     duration_to: '2025-01-30',
//     status: 'submitted',
//   },
//   {
//     id: 'app2',
//     name: 'Ananya Singh',
//     email: 'ananya@example.com',
//     college: 'NIT Silchar',
//     department: 'Mechanical',
//     duration_from: '2025-01-05',
//     duration_to: '2025-02-05',
//     status: 'security_approved',
//     security_remarks: 'Security clearance verified',
//   },
//   {
//     id: 'app3',
//     name: 'Vikram Patel',
//     email: 'vikram@example.com',
//     college: 'BITS Pilani',
//     department: 'Electrical',
//     duration_from: '2025-01-10',
//     duration_to: '2025-02-10',
//     status: 'gate_pass_generated',
//   },
// ];

// export default function InternDashboard() {
//   const [showForm, setShowForm] = useState(true);
//   const [applications, setApplications] = useState([]);
//   const [loading, setLoading] = useState(false);

//   const [formData, setFormData] = useState({
//     name: '',
//     email: '',
//     college: '',
//     duration_from: '',
//     duration_to: '',
//     department: '',
//   });

//   useEffect(() => {
//     setApplications(mockApplications);
//     if (mockApplications.length > 0) {
//       setShowForm(false);
//     }
//   }, []);

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     setLoading(true);

//     const newApplication = {
//       id: crypto.randomUUID(),
//       ...formData,
//       status: 'submitted',
//     };

//     setApplications((prev) => [newApplication, ...prev]);

//     setFormData({
//       name: '',
//       email: '',
//       college: '',
//       duration_from: '',
//       duration_to: '',
//       department: '',
//     });

//     setShowForm(false);
//     setLoading(false);
//   };

//   /* ---------- Status Badge ---------- */
//   const getStatusBadge = (status) => {
//     const config = {
//       submitted: {
//         label: 'Submitted',
//         color: 'bg-blue-100 text-blue-800',
//         icon: <Clock className="w-4 h-4" />,
//       },
//       lndc_approved: {
//         label: 'L&DC Approved',
//         color: 'bg-green-100 text-green-800',
//         icon: <CheckCircle className="w-4 h-4" />,
//       },
//       lndc_rejected: {
//         label: 'L&DC Rejected',
//         color: 'bg-red-100 text-red-800',
//         icon: <XCircle className="w-4 h-4" />,
//       },
//       security_approved: {
//         label: 'Security Approved',
//         color: 'bg-green-100 text-green-800',
//         icon: <CheckCircle className="w-4 h-4" />,
//       },
//       cisf_approved: {
//         label: 'CISF Approved',
//         color: 'bg-green-100 text-green-800',
//         icon: <CheckCircle className="w-4 h-4" />,
//       },
//       gate_pass_generated: {
//         label: 'Gate Pass Generated',
//         color: 'bg-green-100 text-green-800',
//         icon: <CheckCircle className="w-4 h-4" />,
//       },
//     };

//     const s = config[status] || config.submitted;

//     return (
//       <span
//         className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium ${s.color}`}
//       >
//         {s.icon}
//         <span className="ml-2">{s.label}</span>
//       </span>
//     );
//   };

//   /* ---------- Status Steps (IMPROVED – NO REDUNDANCY) ---------- */
//   const getStatusSteps = (status) => {
//     const steps = [
//       { key: 'submitted', label: 'Submitted' },
//       { key: 'lndc_approved', label: 'L&D' },
//       { key: 'security_approved', label: 'Security' },
//       { key: 'cisf_approved', label: 'CISF' },
//       { key: 'gate_pass_generated', label: 'Gate Pass' },
//     ];

//     const currentIndex = steps.findIndex((s) => s.key === status);

//     return steps.map((step, index) => {
//       const completed = index <= currentIndex;

//       return (
//         <div key={step.key} className="flex flex-col items-center">
//           <div className="flex items-center">
//             <div
//               className={`w-10 h-10 rounded-full flex items-center justify-center ${
//                 completed
//                   ? 'bg-green-500 text-white'
//                   : 'bg-gray-200 text-gray-400'
//               }`}
//             >
//               {completed ? (
//                 <CheckCircle className="w-5 h-5" />
//               ) : (
//                 index + 1
//               )}
//             </div>

//             {index < steps.length - 1 && (
//               <div
//                 className={`w-20 h-1 mx-2 ${
//                   completed ? 'bg-green-500' : 'bg-gray-200'
//                 }`}
//               />
//             )}
//           </div>

//           {/* Label below step */}
//           <span className="mt-1 text-xs text-gray-600">
//             {step.label}
//           </span>
//         </div>
//       );
//     });
//   };

//   return (
//     <Layout title="Intern Dashboard">
//       <div className="space-y-6">
//         {/* ---------- Application Form ---------- */}
//         {showForm && (
//           <div className="bg-white rounded-lg shadow p-6">
//             <h3 className="text-xl font-semibold mb-4 flex items-center">
//               <FileText className="w-5 h-5 mr-2 text-blue-600" />
//               Submit Onboarding Application
//             </h3>

//             <form onSubmit={handleSubmit} className="space-y-4">
//               <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//                 {['name', 'email', 'college', 'department'].map((field) => (
//                   <input
//                     key={field}
//                     required
//                     placeholder={field.replace('_', ' ')}
//                     value={formData[field]}
//                     onChange={(e) =>
//                       setFormData({ ...formData, [field]: e.target.value })
//                     }
//                     className="px-3 py-2 border rounded-md"
//                   />
//                 ))}

//                 <input
//                   type="date"
//                   required
//                   value={formData.duration_from}
//                   onChange={(e) =>
//                     setFormData({
//                       ...formData,
//                       duration_from: e.target.value,
//                     })
//                   }
//                   className="px-3 py-2 border rounded-md"
//                 />

//                 <input
//                   type="date"
//                   required
//                   value={formData.duration_to}
//                   onChange={(e) =>
//                     setFormData({
//                       ...formData,
//                       duration_to: e.target.value,
//                     })
//                   }
//                   className="px-3 py-2 border rounded-md"
//                 />
//               </div>

//               <div className="border-2 border-dashed rounded-md p-6 text-center">
//                 <Upload className="w-8 h-8 mx-auto text-gray-400 mb-2" />
//                 <p className="text-sm text-gray-600">
//                   Document upload placeholder
//                 </p>
//               </div>

//               <button
//                 type="submit"
//                 disabled={loading}
//                 className="w-full bg-blue-600 text-white py-3 rounded-md"
//               >
//                 {loading ? 'Submitting...' : 'Submit Application'}
//               </button>
//             </form>
//           </div>
//         )}

//         {/* ---------- Applications List ---------- */}
//         <div className="bg-white rounded-lg shadow p-6">
//           <div className="flex justify-between mb-4">
//             <h3 className="text-xl font-semibold">My Applications</h3>
//             {!showForm && (
//               <button
//                 onClick={() => setShowForm(true)}
//                 className="px-4 py-2 bg-blue-600 text-white rounded-md text-sm"
//               >
//                 New Application
//               </button>
//             )}
//           </div>

//           {applications.map((app) => (
//             <div
//               key={app.id}
//               className="border border-gray-200 rounded-lg p-6 mb-6"
//             >
//               <div className="flex justify-between mb-4">
//                 <div>
//                   <h4 className="font-semibold text-lg">{app.name}</h4>
//                   <p className="text-sm text-gray-600">{app.college}</p>
//                 </div>
//                 {getStatusBadge(app.status)}
//               </div>

//               <div className="flex justify-between mb-4">
//                 {getStatusSteps(app.status)}
//               </div>

//               {app.status === 'gate_pass_generated' && (
//                 <button className="flex items-center px-4 py-2 bg-green-600 text-white rounded-md">
//                   <Download className="w-4 h-4 mr-2" />
//                   Download Gate Pass
//                 </button>
//               )}
//             </div>
//           ))}
//         </div>
//       </div>
//     </Layout>
//   );
// }
