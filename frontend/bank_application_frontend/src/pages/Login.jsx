import { useState } from "react";
import {
  Landmark,
  UserRound,
  LockKeyhole,
  Eye,
  EyeOff,
  ShieldCheck,
} from "lucide-react";

function Login() {
  const [showPassword, setShowPassword] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Login submitted");
  };

  return (
    <div className="min-h-screen bg-[#0e172b] flex items-center justify-center p-4">

      {/* Smaller Main Box */}
      <div className="w-full max-w-[1000px] min-h-[520px] overflow-hidden rounded-2xl border-1 border-[#34435c] bg-[#17243a] shadow-2xl">

        <div className="grid min-h-[520px] grid-cols-1 md:grid-cols-2">

          {/* LEFT SIDE */}
          <div className="flex flex-col justify-center px-8 py-8 sm:px-10">

            {/* Logo */}
            <div className="mb-7 flex items-center gap-3 ">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-600">
                <Landmark size={22} className="text-white" />
              </div>

              <h3 className="text-xl font-bold text-white leading-none">
                Smart Banking System
              </h3>
            </div>

            {/* Heading */}
            <div className="mb-2">

              <h2 className="text-2xl font-bold text-white">
                Welcome back
              </h2>

              <p className="mt-2 text-sm text-[#8fa5c5]">
                Please enter your details to sign in to your account.
              </p>

            </div>

            {/* Form */}
            <form onSubmit={handleSubmit}>

              {/* Username */}
              <div className="mb-4">

                <label className="mb-2 block text-xs font-bold uppercase tracking-wide text-[#8fa5c5]">
                  Username
                </label>

                <div className="relative">

                  <UserRound
                    size={17}
                    className="absolute left-3 top-1/2 -translate-y-1/2 text-[#91a3bd]"
                  />

                  <input
                    type="text"
                    placeholder="Enter Your Username"
                    className="h-10 w-full rounded-md border-1 border-[#3b4d68] bg-[#0d172b] pl-10 pr-4 text-sm text-white outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
                  />

                </div>

              </div>

              {/* Password */}
              <div className="mb-4">

                <label className="mb-2 block text-xs font-bold uppercase tracking-wide text-[#8fa5c5]">
                  Password
                </label>

                <div className="relative">

                  <LockKeyhole
                    size={17}
                    className="absolute left-3 top-1/2 -translate-y-1/2 text-[#91a3bd]"
                  />

                  <input
                    type={showPassword ? "text" : "password"}
                    placeholder="Enter your password"
                    className="h-10 w-full rounded-md border-1 border-[#3b4d68] bg-[#0d172b] pl-10 pr-10 text-sm text-white outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
                  />

                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-[#91a3bd]"
                  >
                    {showPassword ? (
                      <EyeOff size={17} />
                    ) : (
                      <Eye size={17} />
                    )}
                  </button>

                </div>

              </div>


              <div className="mb-4 flex items-center  justify-between  text-sm">

                <label className="flex items-center justify-center  text-[#91a3bd]">

                  <input
                    type="checkbox"
                    defaultChecked
                    className="h-4 w-4  accent-blue-500  "
                  />

                  <span className="ml-2 flex-col text-[#91a3bd] items-center justify-center">Remember me</span>

                </label>

                <button
                  type="button"
                  className="font-semibold text-blue-500"
                >
                  Forgot password?
                </button>

              </div>


              <button
                type="submit"
                className="flex h-11 w-full items-center justify-center gap-2 !rounded-lg bg-blue-600 font-semibold text-white transition hover:bg-blue-700"
              >

                <ShieldCheck size={18} />

                Login Securely

              </button>

            </form>

            {/* Footer */}
            <p className=" text-center pt-6 text-sm text-[#91a3bd]">

              Don't have an account?{" "}

              <button className="font-semibold text-blue-500">
                Contact Support
              </button>

            </p>

          </div>


          {/* RIGHT SIDE */}
          <div className="hidden items-center justify-center bg-[#132137] p-8 md:flex">

            {/* Smaller Image Box */}
            <div className="h-[420px] w-full max-w-[420px] overflow-hidden rounded-2xl">

              <img
                src="/banking-image.png"
                alt="Smart Banking System"
                className="h-full w-full object-cover"
              />

            </div>

          </div>

        </div>

      </div>

    </div>
  );
}

export default Login;