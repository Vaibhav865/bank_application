import { ChevronRight } from "lucide-react";

const beneficiaries = [
  {
    name: "Robert Chen",
    account: "Checking •••• 8492",
    avatar: "https://i.pravatar.cc/100?img=12",
  },
  {
    name: "Maria Smith",
    account: "Savings •••• 1120",
    initials: "MS",
  },
  {
    name: "Emily Johnson",
    account: "Checking •••• 5591",
    avatar: "https://i.pravatar.cc/100?img=32",
  },
];

function Beneficiaries() {
  return (<div className="bg-[#1E293B] border border-slate-700 rounded-2xl p-5 text-white"> <div className="flex items-center justify-between"> <h2 className=" font-semibold">Recent Beneficiaries</h2> <span className="text-xs bg-blue-900/50 text-blue-400 px-2 py-1 rounded-full">
    Interactive </span> </div>

    <hr className="border-slate-700 my-4" />

    <p className="text-sm text-slate-400 mb-4">
      Click on any beneficiary to quick-fill recipient field
    </p>

    <div className="space-y-3">
      {beneficiaries.map((person) => (
        <div
          key={person.name}
          className="flex items-center justify-between p-3 rounded-xl hover:bg-slate-800 transition cursor-pointer"
        >
          <div className="flex items-center gap-3">
            {person.avatar ? (
              <img
                src={person.avatar}
                alt={person.name}
                className="w-12 h-12 rounded-full object-cover"
              />
            ) : (
              <div className="w-12 h-12 rounded-full bg-blue-900 text-blue-400 flex items-center justify-center font-semibold">
                {person.initials}
              </div>
            )}

            <div>
              <h3 className="font-medium">{person.name}</h3>
              <p className="text-sm text-slate-400">{person.account}</p>
            </div>
          </div>

          <ChevronRight className="w-5 h-5 text-slate-500" />
        </div>
      ))}
    </div>
  </div>


  );
}

export default Beneficiaries;
