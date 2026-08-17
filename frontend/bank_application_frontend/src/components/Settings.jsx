import React, { useState } from 'react'
import ProfileSettings from './ProfileSettings'
import UpdateCredentials from './UpdateCredentials'
import { User, UserKey } from "lucide-react";

function Settings() {
  const [activeTab, setActiveTab] = useState("profile");

  return (
    <>
      <div className='mx-8'>

        <div className=" text-white  ">
          <p className='text-4xl font-bold'>Account Settings</p>
          <p className='text-[#90A1B9] text-m'>Manage your personal details, credentials, notification rules, and accessibility themes.</p>

          <div className=' flex h-6  gap-2 mb-4 border-b   font-bold pb-4 text-[#90A1B9] text-m items-center content-center '>
            <button
              onClick={() => setActiveTab("profile")}
              className={`flex items-center gap-2  transition-all ${activeTab === "profile" ? "text-blue-500 border-b-3 border-blue-500"
                  : "text-[#90A1B9] hover:text-white"
                } `}
            >
              <User className='h-5 w-5 ' />
              <p className='text-sm pt-3 '>Profile Settings </p>
            </button>
            <button onClick={() => setActiveTab("security")}
              className={`
              flex items-center gap-2  transition-all ${activeTab === "security"
                  ? "text-blue-500 border-b-3 border-blue-500"
                  : "text-[#90A1B9] hover:text-white"
                }`

              }
            >
              <UserKey className='h-5 w-5 ml-6' />
              <p className='text-sm pt-3'>System & Secutiry </p>
            </button>

          </div>

        </div>
        <div>
          <div className="mt-6">
            {activeTab === "profile" ? (
              <ProfileSettings />
            ) : (
              <UpdateCredentials />
            )}
          </div>
        </div>
      </div>
    </>
  )
}

export default Settings