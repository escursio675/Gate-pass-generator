import mongoose from 'mongoose';

const applicationSchema = new mongoose.Schema(
  {
    /* ---------- LINK TO INTERN USER ---------- */
    intern: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },

    /* ---------- INTERN BASIC DETAILS ---------- */
    name: {
      type: String,
      required: true,
      trim: true,
    },

    email: {
      type: String,
      required: true,
      lowercase: true,
    },

    college: {
      type: String,
      required: true,
    },

    department: {
      type: String,
      required: true,
    },

    /* ---------- INTERNSHIP DURATION ---------- */
    duration_from: {
      type: Date,
      required: true,
    },

    duration_to: {
      type: Date,
      required: true,
    },

    /* ---------- DOCUMENTS ---------- */
    documents: {
      photo: {
        type: String,
        required: true,
      },
      college_id: {
        type: String,
        required: true,
      },
      acceptance_letter: {
        type: String,
        required: true,
      },
    },

    /* ---------- APPLICATION STATUS ---------- */
    status: {
      type: String,
      enum: [
        'submitted',
        'lndc_approved',
        'lndc_rejected',
        'security_approved',
        'security_rejected',
        'cisf_approved',
        'cisf_rejected',
        'gate_pass_generated',
      ],
      default: 'submitted',
    },

    /* ---------- REMARKS ---------- */
    lndc_remarks: String,
    security_remarks: String,
    cisf_remarks: String,

    /* ---------- FINAL GATE PASS ---------- */
    gate_pass_id: String,
  },
  { timestamps: true }
);

const Application = mongoose.model('Application', applicationSchema);

export default Application;
