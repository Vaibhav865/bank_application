import React, { useState } from "react";
import { Search, DollarSign } from "lucide-react";
import { transferMoney } from "../api/transactionApi";

function TransferForm() {

  const [fromAccount, setFromAccount] = useState("");
  const [toAccount, setToAccount] = useState("");
  const [amount, setAmount] = useState("");
  const [remarks, setRemarks] = useState("");

  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const handleTransfer = async (e) => {
    e.preventDefault();

    setMessage("");
    setError("");

    // Basic frontend validation
    if (!fromAccount || !toAccount || !amount) {
      setError("Please fill all required fields");
      return;
    }

    if (fromAccount === toAccount) {
      setError("Sender and receiver account cannot be same");
      return;
    }

    if (Number(amount) <= 0) {
      setError("Amount must be greater than zero");
      return;
    }

    try {
      setLoading(true);

      const transferData = {
        fromAccount: fromAccount,
        toAccount: toAccount,
        amount: Number(amount)
      };


      const response = await transferMoney(transferData);


      setMessage(response.data.message || "Transfer successful");

      // Clear form after successful transfer
      setFromAccount("");
      setToAccount("");
      setAmount("");
      setRemarks("");

    } catch (error) {

      console.error("Transfer error:", error);

      console.error("Status:", error.response?.status);
      console.error("Response:", error.response?.data);

      const backendMessage =
        error.response?.data?.message ||
        error.response?.data ||
        "Transfer failed";

      setError(backendMessage);

    } finally {
      setLoading(false);
    }
  };

  const handleCancel = () => {
    setFromAccount("");
    setToAccount("");
    setAmount("");
    setRemarks("");
    setMessage("");
    setError("");
  };

  return (
    <form
      onSubmit={handleTransfer}
      className="bg-[#1E293B] rounded-xl w-[85%] border-slate-700 px-6 text-white"
    >

      <h3 className="text-xl pt-8 font-semibold">
        Transfer Details
      </h3>

      <hr className="border-slate-600" />

      <div className="flex flex-col gap-2">

        {/* From Account */}
        <div>
          <label className="block text-sm mb-2 text-gray-400">
            From Account
          </label>

          <input
            className="w-full rounded-lg bg-[#0F172A] outline-0 border-slate-600 p-2"
            type="text"
            value={fromAccount}
            onChange={(e) => setFromAccount(e.target.value)}
            placeholder="Enter your account number"
          />
        </div>


        {/* To Account */}
        <div>
          <label className="block text-sm mb-2 text-gray-400">
            To Account / Beneficiary
          </label>

          <div className="pl-4 gap-2 rounded bg-[#0F172A] flex items-center">

            <Search className="h-5 w-5 opacity-15" />

            <input
              placeholder="Search Beneficiaries or enter account number"
              className="w-full outline-0 border-slate-600 p-2"
              type="text"
              value={toAccount}
              onChange={(e) => setToAccount(e.target.value)}
            />

          </div>
        </div>


        {/* Amount */}
        <div>
          <label className="block text-sm mb-2 text-gray-400">
            Amount
          </label>

          <div className="pl-4 gap-2 rounded bg-[#0F172A] flex items-center">

            <DollarSign className="h-5 w-5 opacity-15" />

            <input
              placeholder="0.00"
              className="w-full outline-0 border-slate-600 p-2"
              type="number"
              min="1"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
            />

          </div>
        </div>


        {/* Remarks */}
        <div>
          <label className="block text-sm mb-2 text-gray-400">
            Remarks (Optional)
          </label>

          <textarea
            placeholder="Add note for this transfer"
            rows={3}
            className="w-full rounded-lg outline-0 bg-[#0F172A] border-slate-600 p-3"
            value={remarks}
            onChange={(e) => setRemarks(e.target.value)}
          />
        </div>

      </div>


      <hr className="my-6 border-slate-600" />


      {/* Success message */}
      {message && (
        <div className="mb-4 rounded-lg bg-green-900/40 border border-green-700 p-3 text-green-400">
          {message}
        </div>
      )}


      {/* Error message */}
      {error && (
        <div className="mb-4 rounded-lg bg-red-900/40 border border-red-700 p-3 text-red-400">
          {error}
        </div>
      )}


      {/* Buttons */}
      <div className="flex justify-end pb-2 gap-4">

        <button
          type="button"
          onClick={handleCancel}
          className="px-5 py-2 !rounded-2xl border border-blue-500 bg-red-800 text-blue-500"
        >
          Cancel
        </button>

        <button
          type="submit"
          disabled={loading}
          className="px-5 py-2 !rounded-2xl border-2 overflow-hidden bg-blue-600 hover:bg-blue-700 disabled:opacity-50"
        >
          {loading ? "Transferring..." : "Transfer"}
        </button>

      </div>

    </form>
  );
}

export default TransferForm;