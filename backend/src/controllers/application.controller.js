// import Application from '../models/Application.js';

// /**
//  * @desc   Create a new internship application
//  * @route  POST /api/applications
//  * @access Private (Intern)
//  */
// export const createApplication = async (req, res) => {
//   try {
//     const {
//       name,
//       email,
//       college,
//       department,
//       duration_from,
//       duration_to,
//     } = req.body;

//     if (
//       !name ||
//       !email ||
//       !college ||
//       !department ||
//       !duration_from ||
//       !duration_to
//     ) {
//       return res.status(400).json({
//         message: 'Missing required fields',
//       });
//     }

//     if (!req.files) {
//       return res.status(400).json({
//         message: 'Documents are required',
//       });
//     }

//     const application = await Application.create({
//       intern: req.user._id, // LINK APPLICATION TO LOGGED-IN INTERN
//       name,
//       email,
//       college,
//       department,
//       duration_from,
//       duration_to,
//       documents: {
//         acceptance_letter: req.files.acceptance_letter[0].path,
//         college_id: req.files.college_id[0].path,
//         photo: req.files.photo[0].path,
//       },
//     });

//     res.status(201).json(application);
//   } catch (error) {
//     console.error('Create application error:', error.message);
//     res.status(500).json({
//       message: 'Server error',
//     });
//   }
// };

// /**
//  * @desc   Get logged-in intern's application
//  * @route  GET /api/applications/me
//  * @access Private (Intern)
//  */
// export const getMyApplication = async (req, res) => {
//   try {
//     const application = await Application.findOne({
//       intern: req.user._id,
//     }).sort({ createdAt: -1 });

//     if (!application) {
//       return res.status(404).json({
//         message: 'No application found for this intern',
//       });
//     }

//     res.status(200).json(application);
//   } catch (error) {
//     console.error('Get my application error:', error.message);
//     res.status(500).json({ message: 'Server error' });
//   }
// };

// /**
//  * @desc   Get applications by status (for L&DC / Security / CISF)
//  * @route  GET /api/applications
//  * @access Private
//  */
// export const getApplications = async (req, res) => {
//   try {
//     const { status } = req.query;

//     const filter = status ? { status } : {};

//     const applications = await Application.find(filter).sort({
//       createdAt: -1,
//     });

//     res.status(200).json(applications);
//   } catch (error) {
//     console.error('Get applications error:', error.message);
//     res.status(500).json({
//       message: 'Server error',
//     });
//   }
// };

// /**
//  * @desc   Update application status (approve / reject)
//  * @route  PATCH /api/applications/:id/status
//  * @access Private
//  */
// export const updateApplicationStatus = async (req, res) => {
//   try {
//     const { id } = req.params;
//     const { status, remarks } = req.body;

//     if (!status) {
//       return res.status(400).json({
//         message: 'Status is required',
//       });
//     }

//     const updateData = { status };

//     if (status.startsWith('lndc') && remarks) {
//       updateData.lndc_remarks = remarks;
//     }

//     if (status.startsWith('security') && remarks) {
//       updateData.security_remarks = remarks;
//     }

//     if (status.startsWith('cisf') && remarks) {
//       updateData.cisf_remarks = remarks;
//     }

//     const application = await Application.findByIdAndUpdate(
//       id,
//       updateData,
//       { new: true }
//     );

//     if (!application) {
//       return res.status(404).json({
//         message: 'Application not found',
//       });
//     }

//     res.status(200).json(application);
//   } catch (error) {
//     console.error('Update status error:', error.message);
//     res.status(500).json({
//       message: 'Server error',
//     });
//   }
// };



import Application from '../models/Application.js';

/**
 * @desc   Create a new internship application
 * @route  POST /api/applications
 * @access Private (Intern)
 */
export const createApplication = async (req, res) => {
  try {
    const {
      name,
      email,
      college,
      department,
      duration_from,
      duration_to,
    } = req.body;

    // ---------- BASIC VALIDATION ----------
    if (
      !name ||
      !email ||
      !college ||
      !department ||
      !duration_from ||
      !duration_to
    ) {
      return res.status(400).json({
        message: 'Missing required fields',
      });
    }

    if (!req.files) {
      return res.status(400).json({
        message: 'Documents are required',
      });
    }

    // ---------- PREVENT DUPLICATE APPLICATION ----------
    const existingApplication = await Application.findOne({
      intern: req.user._id,
    });

    if (existingApplication) {
      return res.status(400).json({
        message: 'Application already submitted',
      });
    }

    // ---------- CREATE APPLICATION ----------
    const application = await Application.create({
      intern: req.user._id,
      name,
      email,
      college,
      department,
      duration_from,
      duration_to,
      documents: {
        acceptance_letter: req.files.acceptance_letter[0].path,
        college_id: req.files.college_id[0].path,
        photo: req.files.photo[0].path,
      },
    });

    res.status(201).json(application);
  } catch (error) {
    console.error('Create application error:', error.message);
    res.status(500).json({
      message: 'Server error',
    });
  }
};

/**
 * @desc   Get logged-in intern's application
 * @route  GET /api/applications/me
 * @access Private (Intern)
 */
export const getMyApplication = async (req, res) => {
  try {
    const application = await Application.findOne({
      intern: req.user._id,
    }).sort({ createdAt: -1 });

    if (!application) {
      return res.status(404).json({
        message: 'No application found for this intern',
      });
    }

    res.status(200).json(application);
  } catch (error) {
    console.error('Get my application error:', error.message);
    res.status(500).json({
      message: 'Server error',
    });
  }
};

/**
 * @desc   Get applications by status
 * @route  GET /api/applications
 * @access Private (L&DC / Security / CISF)
 */
export const getApplications = async (req, res) => {
  try {
    const { status } = req.query;

    const filter = status ? { status } : {};

    const applications = await Application.find(filter)
      .populate('intern', 'username email')
      .sort({ createdAt: -1 });

    res.status(200).json(applications);
  } catch (error) {
    console.error('Get applications error:', error.message);
    res.status(500).json({
      message: 'Server error',
    });
  }
};

/**
 * @desc   Update application status (approve / reject)
 * @route  PATCH /api/applications/:id/status
 * @access Private (L&DC / Security / CISF)
 */
export const updateApplicationStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { status, remarks } = req.body;

    if (!status) {
      return res.status(400).json({
        message: 'Status is required',
      });
    }

    const updateData = { status };

    if (status.startsWith('lndc') && remarks) {
      updateData.lndc_remarks = remarks;
    }

    if (status.startsWith('security') && remarks) {
      updateData.security_remarks = remarks;
    }

    if (status.startsWith('cisf') && remarks) {
      updateData.cisf_remarks = remarks;
    }

    const application = await Application.findByIdAndUpdate(
      id,
      updateData,
      { new: true }
    );

    if (!application) {
      return res.status(404).json({
        message: 'Application not found',
      });
    }

    res.status(200).json(application);
  } catch (error) {
    console.error('Update status error:', error.message);
    res.status(500).json({
      message: 'Server error',
    });
  }
};
