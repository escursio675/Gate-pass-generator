// import { useState, useEffect } from 'react';
// import Layout from './Layout';
// import {
//   CheckCircle,
//   Clock,
//   Upload,
//   Download,
//   XCircle,
// } from 'lucide-react';
// import { useAuth } from '../contexts/AuthContext.jsx';

// const API_BASE = 'http://localhost:5000/api';

// export default function InternDashboard() {
//   const { user } = useAuth();

//   const [application, setApplication] = useState(null);
//   const [loading, setLoading] = useState(false);
//   const [fetching, setFetching] = useState(true);

//   const [formData, setFormData] = useState({
//     name: '',
//     email: '',
//     college: '',
//     department: '',
//     duration_from: '',
//     duration_to: '',
//     acceptanceLetter: null,
//     collegeId: null,
//     photo: null,
//   });

//   /* ---------- FETCH EXISTING APPLICATION ---------- */
//   useEffect(() => {
//     const fetchMyApplication = async () => {
//       try {
//         const token = localStorage.getItem('token');

//         const res = await fetch(`${API_BASE}/applications/me`, {
//           headers: {
//             Authorization: `Bearer ${token}`,
//           },
//         });

//         if (res.ok) {
//           const data = await res.json();
//           setApplication(data);
//         }
//       } catch (error) {
//         console.error('Failed to fetch application', error);
//       } finally {
//         setFetching(false);
//       }
//     };

//     fetchMyApplication();
//   }, []);

//   /* ---------- SUBMIT APPLICATION ---------- */
//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setLoading(true);

//     try {
//       const token = localStorage.getItem('token');
//       const payload = new FormData();

//       payload.append('name', formData.name);
//       payload.append('email', formData.email);
//       payload.append('college', formData.college);
//       payload.append('department', formData.department);
//       payload.append('duration_from', formData.duration_from);
//       payload.append('duration_to', formData.duration_to);

//       payload.append('acceptance_letter', formData.acceptanceLetter);
//       payload.append('college_id', formData.collegeId);
//       payload.append('photo', formData.photo);

//       const res = await fetch(`${API_BASE}/applications`, {
//         method: 'POST',
//         headers: {
//           Authorization: `Bearer ${token}`,
//         },
//         body: payload,
//       });

//       if (!res.ok) {
//         throw new Error('Failed to submit application');
//       }

//       const data = await res.json();
//       setApplication(data);
//     } catch (error) {
//       alert('Application submission failed');
//       console.error(error);
//     } finally {
//       setLoading(false);
//     }
//   };

//   /* ---------- STATUS BADGES ---------- */
//   const getStatusBadge = (status) => {
//     const config = {
//       submitted: {
//         label: 'Submitted',
//         color: 'bg-blue-200 text-blue-900',
//         icon: <Clock className="w-4 h-4" />,
//       },
//       lndc_rejected: {
//         label: 'Rejected by L&DC',
//         color: 'bg-red-200 text-red-900',
//         icon: <XCircle className="w-4 h-4" />,
//       },
//       security_rejected: {
//         label: 'Rejected by Security',
//         color: 'bg-red-200 text-red-900',
//         icon: <XCircle className="w-4 h-4" />,
//       },
//       cisf_rejected: {
//         label: 'Rejected by CISF',
//         color: 'bg-red-200 text-red-900',
//         icon: <XCircle className="w-4 h-4" />,
//       },
//       cisf_approved: {
//         label: 'Approved by CISF',
//         color: 'bg-blue-200 text-blue-900',
//         icon: <CheckCircle className="w-4 h-4" />,
//       },
//       gate_pass_generated: {
//         label: 'Gate Pass Generated',
//         color: 'bg-green-200 text-green-900',
//         icon: <CheckCircle className="w-4 h-4" />,
//       },
//     };

//     const s = config[status];

//     if (!s) {
//       return (
//         <span className="px-4 py-1.5 rounded-full text-sm bg-gray-200 text-gray-800">
//           Unknown Status
//         </span>
//       );
//     }

//     return (
//       <span
//         className={`inline-flex items-center px-4 py-1.5 rounded-full text-sm font-medium ${s.color}`}
//       >
//         {s.icon}
//         <span className="ml-2">{s.label}</span>
//       </span>
//     );
//   };

//   if (fetching) {
//     return (
//       <Layout title="Trainee">
//         <div className="p-10 text-center text-gray-600">
//           Loading application...
//         </div>
//       </Layout>
//     );
//   }

//   return (
//     <Layout title="Trainee">
//       <div className="min-h-screen bg-blue-50 px-6 md:px-10 py-8">

//         {/* ---------- APPLICATION FORM ---------- */}
//         {!application && (
//           <form onSubmit={handleSubmit} className="space-y-20">
//             <div className="text-xl font-semibold text-gray-900">
//               <strong>
//                 Congratulations on being accepted as a Trainee at IOCL.
//                 Please fill out the following Onboarding Form:
//               </strong>
//             </div>

//             {/* PERSONAL DETAILS */}
//             <section>
//               <h2 className="text-lg font-medium text-gray-900 mb-6">
//                 Personal & Academic Details
//               </h2>
//               <hr className="border-gray-400 mb-10" />

//               <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
//                 {['name', 'email', 'college', 'department'].map((field) => (
//                   <div key={field}>
//                     <label className="block text-sm font-medium text-gray-800 mb-2">
//                       {field.charAt(0).toUpperCase() + field.slice(1)}
//                     </label>
//                     <input
//                       required
//                       value={formData[field]}
//                       onChange={(e) =>
//                         setFormData({ ...formData, [field]: e.target.value })
//                       }
//                       className="w-full bg-white px-3 py-2 border border-gray-400 rounded-sm"
//                     />
//                   </div>
//                 ))}
//               </div>
//             </section>

//             {/* DURATION */}
//             <section>
//               <h2 className="text-lg font-medium text-gray-900 mb-6">
//                 Internship Duration
//               </h2>
//               <hr className="border-gray-400 mb-10" />

//               <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
//                 <input
//                   type="date"
//                   required
//                   value={formData.duration_from}
//                   onChange={(e) =>
//                     setFormData({ ...formData, duration_from: e.target.value })
//                   }
//                   className="border px-3 py-2"
//                 />
//                 <input
//                   type="date"
//                   required
//                   value={formData.duration_to}
//                   onChange={(e) =>
//                     setFormData({ ...formData, duration_to: e.target.value })
//                   }
//                   className="border px-3 py-2"
//                 />
//               </div>
//             </section>

//             {/* DOCUMENTS */}
//             <section>
//               <h2 className="text-lg font-medium text-gray-900 mb-6">
//                 Required Documents
//               </h2>
//               <hr className="border-gray-400 mb-10" />

//               <div className="space-y-6">
//                 {[
//                   ['Acceptance Letter (PDF)', 'acceptanceLetter'],
//                   ['College ID (PDF)', 'collegeId'],
//                   ['Passport Size Photograph', 'photo'],
//                 ].map(([label, key]) => (
//                   <div
//                     key={key}
//                     className="bg-white border border-gray-400 p-6 flex justify-between"
//                   >
//                     <p>{label}</p>
//                     <label className="text-blue-700 cursor-pointer">
//                       <Upload className="inline w-4 h-4 mr-2" />
//                       Upload
//                       <input
//                         type="file"
//                         hidden
//                         required
//                         onChange={(e) =>
//                           setFormData({
//                             ...formData,
//                             [key]: e.target.files[0],
//                           })
//                         }
//                       />
//                     </label>
//                   </div>
//                 ))}
//               </div>
//             </section>

//             <button
//               type="submit"
//               disabled={loading}
//               className={`px-14 py-2.5 text-white ${
//                 loading ? 'bg-gray-400 cursor-not-allowed' : 'bg-blue-700'
//               }`}
//             >
//               {loading ? 'Submitting...' : 'Submit'}
//             </button>
//           </form>
//         )}

//         {/* ---------- APPLICATION STATUS VIEW ---------- */}
//         {application && (
//           <div className="bg-white border border-gray-400 p-8 space-y-8">
//             <div className="flex justify-between items-center">
//               <h2 className="text-lg font-medium text-gray-900">
//                 Application Overview
//               </h2>
//               {getStatusBadge(application.status)}
//             </div>

//             {application.status === 'lndc_rejected' && (
//               <div className="p-4 bg-red-50 border border-red-200 rounded-md">
//                 <p className="font-medium text-red-900 mb-1">
//                   Remarks from L&DC
//                 </p>
//                 <p className="text-sm text-red-800">
//                   {application.lndc_remarks}
//                 </p>
//               </div>
//             )}

//             {application.status === 'security_rejected' && (
//               <div className="p-4 bg-red-50 border border-red-200 rounded-md">
//                 <p className="font-medium text-red-900 mb-1">
//                   Remarks from Security Office
//                 </p>
//                 <p className="text-sm text-red-800">
//                   {application.security_remarks}
//                 </p>
//               </div>
//             )}

//             {application.status === 'cisf_rejected' && (
//               <div className="p-4 bg-red-50 border border-red-200 rounded-md">
//                 <p className="font-medium text-red-900 mb-1">
//                   Remarks from CISF
//                 </p>
//                 <p className="text-sm text-red-800">
//                   {application.cisf_remarks}
//                 </p>
//               </div>
//             )}

//             {application.status === 'gate_pass_generated' && (
//               <button className="flex items-center bg-green-700 text-white px-8 py-2">
//                 <Download className="w-4 h-4 mr-2" />
//                 Download Gate Pass
//               </button>
//             )}
//           </div>
//         )}
//       </div>
//     </Layout>
//   );
// }







import { useState, useEffect } from 'react';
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
  const [fetching, setFetching] = useState(true);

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

  /* ===============================
     FETCH EXISTING APPLICATION
     =============================== */
  useEffect(() => {
    const fetchMyApplication = async () => {
      try {
        const token = localStorage.getItem('token');

        const res = await fetch(`${API_BASE}/applications/me`, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        if (res.status === 404) {
          setApplication(null);
          return;
        }

        if (!res.ok) {
          throw new Error('Failed to fetch application');
        }

        const data = await res.json();
        setApplication(data);
      } catch (error) {
        console.error(error);
      } finally {
        setFetching(false);
      }
    };

    fetchMyApplication();
  }, []);

  /* ===============================
     SUBMIT APPLICATION
     =============================== */
  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const token = localStorage.getItem('token');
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

      const res = await fetch(`${API_BASE}/applications`, {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${token}`,
        },
        body: payload,
      });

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

  /* ===============================
     STATUS BADGE
     =============================== */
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
    if (!s) return null;

    return (
      <span className={`inline-flex items-center px-4 py-1.5 rounded-full text-sm font-medium ${s.color}`}>
        {s.icon}
        <span className="ml-2">{s.label}</span>
      </span>
    );
  };

  /* ===============================
     RENDER
     =============================== */
  return (
    <Layout title="Trainee">
      <div className="min-h-screen bg-blue-50 px-6 md:px-10 py-8">

        {fetching && (
          <p className="text-gray-600">Loading application...</p>
        )}

        {!fetching && !application && (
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
                {[
                  ['Acceptance Letter (PDF)', 'acceptanceLetter'],
                  ['College ID (PDF)', 'collegeId'],
                  ['Passport Size Photograph', 'photo'],
                ].map(([label, key]) => (
                  <div
                    key={key}
                    className="bg-white border border-gray-400 p-6 flex justify-between"
                  >
                    <p>{label}</p>
                    <label className="text-blue-700 cursor-pointer">
                      <Upload className="inline w-4 h-4 mr-2" />
                      Upload
                      <input
                        type="file"
                        hidden
                        required
                        onChange={(e) =>
                          setFormData({
                            ...formData,
                            [key]: e.target.files[0],
                          })
                        }
                      />
                    </label>
                  </div>
                ))}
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

        {!fetching && application && (
          <div className="bg-white border border-gray-400 p-8 space-y-8">
            <div className="flex justify-between items-center">
              <h2 className="text-lg font-medium text-gray-900">
                Application Overview
              </h2>
              {getStatusBadge(application.status)}
            </div>

            {application.lndc_remarks && (
              <p><strong>L&DC Remarks:</strong> {application.lndc_remarks}</p>
            )}
            {application.security_remarks && (
              <p><strong>Security Remarks:</strong> {application.security_remarks}</p>
            )}
            {application.cisf_remarks && (
              <p><strong>CISF Remarks:</strong> {application.cisf_remarks}</p>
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
