import { useState } from "react";
import { applyLoan } from "../api/loanApi";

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

  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");


  const handleChange = (e) => {

    const { name, value, type, checked } = e.target;

    setFormData({
      ...formData,
      [name]: type === "checkbox" ? checked : value,
    });

  };


  const handleSubmit = async (e) => {

    e.preventDefault();

    setMessage("");
    setError("");


    // Check agreement
    if (!formData.agree) {
      setError("Please agree to the terms and conditions.");
      return;
    }


    // Check required fields
    if (
      !formData.monthlyIncome ||
      !formData.loanAmount ||
      !formData.loanType ||
      !formData.duration
    ) {
      setError("Please fill all required fields.");
      return;
    }


    try {

      setLoading(true);

      /*
       * Backend LoanRequest expects:
       * amount
       * reason
       */

      const userId = localStorage.getItem("userId");

const loanData = {
    amount: Number(formData.loanAmount),
    reason: formData.purpose,
    user: {
        id: Number(userId)
    }
};



      const response = await applyLoan(loanData);




      setMessage("Loan application submitted successfully.");


      // Clear form
      setFormData({
        fullName: "",
        monthlyIncome: "",
        employmentType: "",
        loanType: "",
        duration: "",
        loanAmount: "",
        purpose: "",
        agree: false,
      });


    } catch (err) {

      console.error("Loan application error:", err);

      console.error(
        "Status:",
        err.response?.status
      );

      console.error(
        "Response:",
        err.response?.data
      );


      setError(
        err.response?.data?.message ||
        "Failed to submit loan application."
      );

    } finally {

      setLoading(false);

    }

  };


  return (

    <div className="w-[55%] rounded-3xl border-1 border-slate-700 z-0 bg-[#1D293D] p-8 text-white">

      <h6 className="text-sm font-bold">
        Loan Request Form
      </h6>

      <hr />


      {/* Success Message */}

      {message && (
        <div className="mt-4 rounded-xl bg-green-500/10 border border-green-500/30 p-3 text-green-400">
          {message}
        </div>
      )}


      {/* Error Message */}

      {error && (
        <div className="mt-4 rounded-xl bg-red-500/10 border border-red-500/30 p-3 text-red-400">
          {error}
        </div>
      )}


      <div className="mt-2 grid grid-cols-1 md:grid-cols-2 gap-2">

        {/* Full Name */}

        <div>

          <label className="text-sm text-slate-400">
            Full Name
          </label>

          <input
            type="text"
            name="fullName"
            value={formData.fullName}
            onChange={handleChange}
            className="mt-2 w-60 rounded-xl border-1 z-10 border-slate-500 bg-[#0F172B] p-2"
          />

        </div>


        {/* Monthly Income */}

        <div>

          <label className="text-sm text-slate-400">
            Monthly Income
          </label>

          <input
            type="number"
            name="monthlyIncome"
            value={formData.monthlyIncome}
            onChange={handleChange}
            className="mt-2 w-60 rounded-xl border-1 border-slate-700 bg-[#0F172B] p-2"
          />

        </div>


        {/* Employment Type */}

        <div>

          <label className="text-sm text-slate-400">
            Employment Type
          </label>

          <select
            name="employmentType"
            value={formData.employmentType}
            onChange={handleChange}
            className="mt-2 w-60 rounded-xl border-1 border-slate-700 bg-[#0F172B] p-2"
          >

            <option value="">
              Select
            </option>

            <option value="Full-time">
              Full-time
            </option>

            <option value="Self-employed">
              Self-employed
            </option>

          </select>

        </div>


        {/* Loan Type */}

        <div>

          <label className="text-sm text-slate-400">
            Loan Type
          </label>

          <select
            name="loanType"
            value={formData.loanType}
            onChange={handleChange}
            className="mt-2 w-60 rounded-xl border-1 border-slate-700 bg-[#0F172B] p-2"
          >

            <option value="">
              Select
            </option>

            <option value="Home Loan">
              Home Loan
            </option>

            <option value="Personal Loan">
              Personal Loan
            </option>

          </select>

        </div>


        {/* Duration */}

        <div>

          <label className="text-sm text-slate-400">
            Duration (Months)
          </label>

          <select
            name="duration"
            value={formData.duration}
            onChange={handleChange}
            className="mt-2 w-60 rounded-xl border-1 border-slate-700 bg-[#0F172B] p-2"
          >

            <option value="">
              Select
            </option>

            <option value="12">
              12 Months
            </option>

            <option value="60">
              60 Months
            </option>

          </select>

        </div>


        {/* Loan Amount */}

        <div>

          <label className="text-sm text-slate-400">
            Loan Amount Requested
          </label>

          <input
            type="number"
            name="loanAmount"
            value={formData.loanAmount}
            onChange={handleChange}
            className="mt-2 w-60 rounded-xl border-1 border-slate-700 bg-[#0F172B] p-2"
          />

        </div>

      </div>


      {/* Purpose */}

      <div className="mt-2">

        <label className="text-sm text-slate-400">
          Purpose of Loan
        </label>

        <textarea
          name="purpose"
          placeholder="Briefly describe the purpose of the loan"
          value={formData.purpose}
          onChange={handleChange}
          rows={3}
          className="mt-2 w-full rounded-xl border-1 border-slate-700 bg-[#0F172B] p-3"
        />

      </div>


      {/* Agreement */}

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


      {/* Buttons */}

      <div className="mt-2 flex justify-end gap-3">

        <button
          type="button"
          onClick={() =>
            setFormData({
              fullName: "",
              monthlyIncome: "",
              employmentType: "",
              loanType: "",
              duration: "",
              loanAmount: "",
              purpose: "",
              agree: false,
            })
          }
          className="!rounded-xl border border-slate-600 px-5 py-2"
        >
          Cancel
        </button>


        <button
          type="button"
          onClick={handleSubmit}
          disabled={loading}
          className="!rounded-xl bg-blue-600 px-5 py-2 hover:bg-blue-700 disabled:opacity-50"
        >

          {loading
            ? "Submitting..."
            : "Submit Application"}

        </button>

      </div>

    </div>

  );
};

export default LoanRequestForm;