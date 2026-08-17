import { useState } from "react";

const LoanRequestForm = () => {
  const [formData, setFormData] = useState({
    fullName: "",
    monthlyIncome: "",
    employmentType: "",
    loanType: "",
    duration: "",
    loanAmount: "",
    purpose: "",
    agree: false,
  });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData({
      ...formData,
      [name]: type === "checkbox" ? checked : value,
    });
  };

  return (
    <div className="w-[55%] rounded-3xl border-1 border-slate-700 z-0 bg-[#1D293D] p-8 text-white">
      <h6 className="text-sm font-bold">Loan Request Form</h6>
        <hr />

      <div className="mt-2 grid grid-cols-1 md:grid-cols-2 gap-2">
        <div>
          <label className="text-sm text-slate-400">Full Name</label>
          <input
            type="text"
            name="fullName"
            value={formData.fullName}
            onChange={handleChange}
            className="mt-2 w-60 rounded-xl border-1 z-10 border-slate-500 bg-[#0F172B] p-2"
          />
        </div>

        <div>
          <label className="text-sm text-slate-400">Monthly Income</label>
          <input
            type="number"
            name="monthlyIncome"
            value={formData.monthlyIncome}
            onChange={handleChange}
            className="mt-2 w-60 rounded-xl border-1 border-slate-700 bg-[#0F172B] p-2"
          />
        </div>

        <div>
          <label className="text-sm text-slate-400">Employment Type</label>
          <select
            name="employmentType"
            value={formData.employmentType}
            onChange={handleChange}
            className="mt-2 w-60 rounded-xl border-1 border-slate-700 bg-[#0F172B] p-2"
          >
            <option value="">Select</option>
            <option value="Full-time">Full-time</option>
            <option value="Self-employed">Self-employed</option>
          </select>
        </div>

        <div>
          <label className="text-sm text-slate-400">Loan Type</label>
          <select
            name="loanType"
            value={formData.loanType}
            onChange={handleChange}
            className="mt-2 w-60 rounded-xl border-1 border-slate-700 bg-[#0F172B] p-2"
          >
            <option value="">Select</option>
            <option value="Home Loan">Home Loan</option>
            <option value="Personal Loan">Personal Loan</option>
          </select>
        </div>

        <div>
          <label className="text-sm text-slate-400">Duration (Months)</label>
          <select
            name="duration"
            value={formData.duration}
            onChange={handleChange}
            className="mt-2 w-60 rounded-xl border-1 border-slate-700 bg-[#0F172B] p-2"
          >
            <option value="">Select</option>
            <option value="12">12 Months</option>
            <option value="60">60 Months</option>
          </select>
        </div>

        <div>
          <label className="text-sm text-slate-400">Loan Amount Requested</label>
          <input
            type="number"
            name="loanAmount"
            value={formData.loanAmount}
            onChange={handleChange}
            className="mt-2 w-60 rounded-xl border-1 border-slate-700 bg-[#0F172B] p-2"
          />
        </div>
      </div>

      <div className="mt-2">
        <label className="text-sm text-slate-400">Purpose of Loan</label>
        <textarea
          name="purpose" 
          placeholder="Briefly describe the purpose of the loan"
          value={formData.purpose}
          onChange={handleChange}
          rows={3}
          className="mt-2 w-full rounded-xl border-1 border-slate-700 bg-[#0F172B] p-3"
        />
      </div>

      <div className="mt-2 flex items-center gap-2">
        <input
          type="checkbox"
          name="agree"
          checked={formData.agree}
          onChange={handleChange}
        />
        <span className="text-sm text-slate-400">
          I agree to the terms and conditions.
        </span>
      </div>

      <div className="mt-2 flex justify-end gap-3">
        <button className="!rounded-xl border border-slate-600 px-5 py-2">
          Cancel
        </button>
        <button className="!rounded-xl bg-blue-600 px-5 py-2">
          Submit Application
        </button>
      </div>
    </div>
  );
};

export default LoanRequestForm;