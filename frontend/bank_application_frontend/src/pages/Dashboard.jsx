import SideBar from "./SideBar";
import Navbar from "../components/Navbar";
import DashboardStatus from "../components/DashboardStatus";
import QuickActions from "../components/QuickActions";

function Dashboard() {
    return (
        < >
            <div className="text-white    ">
                <div className="">
                    <p className="text-4xl font-bold">Welcome back, Alexia!</p>
                    <p className="text-[#90A1B9] font-bold">Here is your financial overview for today.</p>
                </div>
                <div className=" flex   p-2  ">
                    <div className="w-[70%]  h-[60%]">
                        <DashboardStatus  />
                    </div>
                    <div className="w-[30%] h-[40%] border mt-4 bg-[#1D293D] rounded-2xl">
                        <QuickActions  />
                    </div>
                </div>

            </div>


        </>
    )
}

export default Dashboard;