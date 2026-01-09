import { useState, useEffect } from 'react';
import Layout from './Layout';
import {
  CheckCircle,
  XCircle,
  FileText,
  Eye,
  ShieldCheck,
  Download,
} from 'lucide-react';

/* ---------- Mock Data ---------- */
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
    gate_pass_id: 'GP-2025-0001',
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

  /* ---------- FINAL APPROVAL ---------- */
  const handleApprove = (appId) => {
    if (!remarks.trim()) {
      alert('Please enter remarks before final approval');
      return;
    }

    const confirmAction = window.confirm(
      'Are you sure you want to grant FINAL approval?'
    );
    if (!confirmAction) return;

    setLoading(true);

    setApplications((prev) =>
      prev.map((app) =>
        app.id === appId
          ? {
              ...app,
              status: 'cisf_approved',
              cisf_remarks: remarks,
            }
          : app
      )
    );

    setSelectedApp(null);
    setRemarks('');
    setLoading(false);
  };

  /* ---------- FINAL REJECT (NEW) ---------- */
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
              status: 'cisf_rejected',
              cisf_remarks: remarks,
            }
          : app
      )
    );

    setSelectedApp(null);
    setRemarks('');
    setLoading(false);
  };

  /* ---------- GATE PASS ID GENERATION ---------- */
  const generateGatePassId = () => {
    const year = new Date().getFullYear();
    const random = Math.floor(1000 + Math.random() * 9000);
    return `GP-${year}-${random}`;
  };

  const handleGenerateGatePass = (appId) => {
    const confirmAction = window.confirm(
      'Generate Gate Pass for this application?'
    );
    if (!confirmAction) return;

    const gatePassId = generateGatePassId();

    setLoading(true);

    setApplications((prev) =>
      prev.map((app) =>
        app.id === appId
          ? {
              ...app,
              status: 'gate_pass_generated',
              gate_pass_id: gatePassId,
            }
          : app
      )
    );

    alert(`Gate Pass Generated Successfully!\nID: ${gatePassId}`);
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

          <div className="space-y-3">
            {applications.map((app) => (
              <div
                key={app.id}
                onClick={() => {
                  setSelectedApp(app);
                  setRemarks('');
                }}
                className={`p-4 border rounded-lg cursor-pointer ${
                  selectedApp?.id === app.id
                    ? 'border-blue-500 bg-blue-50'
                    : 'border-gray-200 hover:border-gray-300'
                }`}
              >
                <div className="flex justify-between">
                  <div>
                    <p className="font-medium text-sm">{app.name}</p>
                    <p className="text-xs text-gray-600">
                      {app.department}
                    </p>

                    {app.status === 'security_approved' && (
                      <span className="text-xs text-yellow-700">
                        Pending Final Review
                      </span>
                    )}

                    {app.status === 'cisf_approved' && (
                      <span className="text-xs text-blue-700">
                        Approved
                      </span>
                    )}

                    {app.status === 'cisf_rejected' && (
                      <span className="text-xs text-red-700">
                        Rejected by CISF
                      </span>
                    )}

                    {app.status === 'gate_pass_generated' && (
                      <span className="text-xs text-green-700">
                        Gate Pass Ready
                      </span>
                    )}
                  </div>
                  <Eye className="w-4 h-4 text-gray-400" />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* ---------- Details Panel ---------- */}
        <div className="lg:col-span-2 bg-white rounded-lg shadow p-6">
          {selectedApp ? (
            <>
              <h3 className="text-xl font-semibold mb-2">
                {selectedApp.name}
              </h3>
              <p className="text-sm text-gray-600 mb-4">
                Application ID: {selectedApp.id.slice(0, 8)}
              </p>

              {selectedApp.gate_pass_id && (
                <p className="mb-4 text-sm font-semibold text-green-700">
                  Gate Pass ID: {selectedApp.gate_pass_id}
                </p>
              )}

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

              {/* ---------- Uploaded Documents (NEW) ---------- */}
              {selectedApp.status === 'security_approved' && (
                <div className="mb-6">
                  <p className="text-sm font-medium text-gray-700 mb-2">
                    Uploaded Documents
                  </p>
                  <div className="flex space-x-3">
                    <Doc name="Resume.pdf" />
                    <Doc name="ID_Proof.pdf" />
                  </div>
                </div>
              )}

              {/* ---------- Remarks + Actions ---------- */}
              {selectedApp.status === 'security_approved' && (
                <>
                  <textarea
                    value={remarks}
                    onChange={(e) => setRemarks(e.target.value)}
                    rows={4}
                    className="w-full mb-4 px-3 py-2 border rounded-md"
                    placeholder="Enter final approval / rejection remarks (mandatory)"
                  />

                  <div className="flex space-x-3">
                    <button
                      onClick={() => handleApprove(selectedApp.id)}
                      disabled={loading}
                      className="flex-1 flex items-center justify-center px-4 py-3 bg-blue-500 hover:bg-blue-600 text-white rounded-md transition-colors"
                    >
                      <CheckCircle className="w-5 h-5 mr-2" />
                      Grant Final Approval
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
                </>
              )}

              {selectedApp.status === 'cisf_approved' && (
                <button
                  onClick={() =>
                    handleGenerateGatePass(selectedApp.id)
                  }
                  className="w-full bg-blue-600 text-white py-3 rounded-md flex items-center justify-center"
                >
                  <Download className="w-5 h-5 mr-2" />
                  Generate Gate Pass
                </button>
              )}
            </>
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






//OLD CODE BELOW


// import { useState, useEffect } from 'react';
// import Layout from './Layout';
// import {
//   CheckCircle,
//   FileText,
//   Eye,
//   ShieldCheck,
//   Download,
// } from 'lucide-react';

// /* ---------- Mock Data ---------- */
// const mockApplications = [
//   {
//     id: 'a1b2c3d4e5',
//     name: 'Rahul Sharma',
//     email: 'rahul@example.com',
//     college: 'IIT Guwahati',
//     department: 'Computer Science',
//     duration_from: '2025-01-01',
//     duration_to: '2025-01-30',
//     status: 'security_approved',
//     lndc_remarks: 'Approved by L&DC',
//     security_remarks: 'Security clearance verified',
//   },
//   {
//     id: 'f6g7h8i9j0',
//     name: 'Ananya Singh',
//     email: 'ananya@example.com',
//     college: 'NIT Silchar',
//     department: 'Mechanical',
//     duration_from: '2025-01-05',
//     duration_to: '2025-02-05',
//     status: 'cisf_approved',
//   },
//   {
//     id: 'k1l2m3n4o5',
//     name: 'Vikram Patel',
//     email: 'vikram@example.com',
//     college: 'BITS Pilani',
//     department: 'Electrical',
//     duration_from: '2025-01-10',
//     duration_to: '2025-02-10',
//     status: 'gate_pass_generated',
//     gate_pass_id: 'GP-2025-0001',
//   },
// ];

// export default function CisfDashboard() {
//   const [applications, setApplications] = useState([]);
//   const [selectedApp, setSelectedApp] = useState(null);
//   const [remarks, setRemarks] = useState('');
//   const [loading, setLoading] = useState(false);

//   useEffect(() => {
//     setApplications(mockApplications);
//   }, []);

//   /* ---------- FINAL APPROVAL (WITH CONFIRM + MANDATORY REMARKS) ---------- */
//   const handleApprove = (appId) => {
//     if (!remarks.trim()) {
//       alert('Please enter remarks before final approval');
//       return;
//     }

//     const confirmAction = window.confirm(
//       'Are you sure you want to grant FINAL approval?'
//     );
//     if (!confirmAction) return;

//     setLoading(true);

//     setApplications((prev) =>
//       prev.map((app) =>
//         app.id === appId
//           ? {
//               ...app,
//               status: 'cisf_approved',
//               cisf_remarks: remarks,
//             }
//           : app
//       )
//     );

//     setSelectedApp(null);
//     setRemarks('');
//     setLoading(false);
//   };

//   /* ---------- GATE PASS ID GENERATION ---------- */
//   const generateGatePassId = () => {
//     const year = new Date().getFullYear();
//     const random = Math.floor(1000 + Math.random() * 9000);
//     return `GP-${year}-${random}`;
//   };

//   const handleGenerateGatePass = (appId) => {
//     const confirmAction = window.confirm(
//       'Generate Gate Pass for this application?'
//     );
//     if (!confirmAction) return;

//     const gatePassId = generateGatePassId();

//     setLoading(true);

//     setApplications((prev) =>
//       prev.map((app) =>
//         app.id === appId
//           ? {
//               ...app,
//               status: 'gate_pass_generated',
//               gate_pass_id: gatePassId,
//             }
//           : app
//       )
//     );

//     alert(`Gate Pass Generated Successfully!\nID: ${gatePassId}`);
//     setSelectedApp(null);
//     setLoading(false);
//   };

//   return (
//     <Layout title="CISF Office - Final Approval">
//       <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
//         {/* ---------- Applications List ---------- */}
//         <div className="lg:col-span-1 bg-white rounded-lg shadow p-6">
//           <h3 className="text-lg font-semibold mb-4 flex items-center">
//             <ShieldCheck className="w-5 h-5 mr-2 text-blue-600" />
//             Applications
//           </h3>

//           <div className="space-y-3">
//             {applications.map((app) => (
//               <div
//                 key={app.id}
//                 onClick={() => {
//                   setSelectedApp(app);
//                   setRemarks('');
//                 }}
//                 className={`p-4 border rounded-lg cursor-pointer ${
//                   selectedApp?.id === app.id
//                     ? 'border-blue-500 bg-blue-50'
//                     : 'border-gray-200 hover:border-gray-300'
//                 }`}
//               >
//                 <div className="flex justify-between">
//                   <div>
//                     <p className="font-medium text-sm">{app.name}</p>
//                     <p className="text-xs text-gray-600">
//                       {app.department}
//                     </p>

//                     {app.status === 'security_approved' && (
//                       <span className="text-xs text-yellow-700">
//                         Pending Final Review
//                       </span>
//                     )}

//                     {app.status === 'cisf_approved' && (
//                       <span className="text-xs text-blue-700">
//                         Approved
//                       </span>
//                     )}

//                     {app.status === 'gate_pass_generated' && (
//                       <span className="text-xs text-green-700">
//                         Gate Pass Ready
//                       </span>
//                     )}
//                   </div>
//                   <Eye className="w-4 h-4 text-gray-400" />
//                 </div>
//               </div>
//             ))}
//           </div>
//         </div>

//         {/* ---------- Details Panel ---------- */}
//         <div className="lg:col-span-2 bg-white rounded-lg shadow p-6">
//           {selectedApp ? (
//             <>
//               <h3 className="text-xl font-semibold mb-2">
//                 {selectedApp.name}
//               </h3>
//               <p className="text-sm text-gray-600 mb-4">
//                 Application ID: {selectedApp.id.slice(0, 8)}
//               </p>

//               {selectedApp.gate_pass_id && (
//                 <p className="mb-4 text-sm font-semibold text-green-700">
//                   Gate Pass ID: {selectedApp.gate_pass_id}
//                 </p>
//               )}

//               <div className="grid grid-cols-2 gap-4 mb-6">
//                 <Info label="Email" value={selectedApp.email} />
//                 <Info label="College" value={selectedApp.college} />
//                 <Info
//                   label="Department"
//                   value={selectedApp.department}
//                 />
//                 <Info
//                   label="Duration"
//                   value={`${new Date(
//                     selectedApp.duration_from
//                   ).toLocaleDateString()} - ${new Date(
//                     selectedApp.duration_to
//                   ).toLocaleDateString()}`}
//                 />
//               </div>

//               {selectedApp.status === 'security_approved' && (
//                 <>
//                   <textarea
//                     value={remarks}
//                     onChange={(e) => setRemarks(e.target.value)}
//                     rows={4}
//                     className="w-full mb-4 px-3 py-2 border rounded-md"
//                     placeholder="Enter final approval remarks (mandatory)"
//                   />
//                   <button
//                     onClick={() => handleApprove(selectedApp.id)}
//                     disabled={loading}
//                     className={`w-full py-3 rounded-md font-medium transition-colors ${
//                       loading
//                         ? 'bg-blue-300 text-white cursor-not-allowed'
//                         : 'bg-blue-500 hover:bg-blue-600 text-white'
//                     }`}
//                   >
//                     Grant Final Approval
//                   </button>
//                 </>
//               )}

//               {selectedApp.status === 'cisf_approved' && (
//                 <button
//                   onClick={() =>
//                     handleGenerateGatePass(selectedApp.id)
//                   }
//                   className="w-full bg-blue-600 text-white py-3 rounded-md flex items-center justify-center"
//                 >
//                   <Download className="w-5 h-5 mr-2" />
//                   Generate Gate Pass
//                 </button>
//               )}
//             </>
//           ) : (
//             <div className="flex flex-col items-center justify-center h-full text-gray-500">
//               <ShieldCheck className="w-16 h-16 mb-4 text-gray-300" />
//               <p>Select an application for final review</p>
//             </div>
//           )}
//         </div>
//       </div>
//     </Layout>
//   );
// }

// /* ---------- Helpers ---------- */
// function Info({ label, value }) {
//   return (
//     <div>
//       <p className="text-sm font-medium text-gray-700">{label}</p>
//       <p className="text-sm text-gray-900">{value}</p>
//     </div>
//   );
// }

// function Doc({ name }) {
//   return (
//     <div className="flex items-center px-3 py-2 bg-gray-100 rounded text-sm">
//       <FileText className="w-4 h-4 mr-2 text-gray-600" />
//       {name}
//     </div>
//   );
// }
