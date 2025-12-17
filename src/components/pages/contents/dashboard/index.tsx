import { BarChart, DonutChart, LineChart, PieChart, AreaChart } from './charts';

const Dashboard = () => {
    return (
        <div className="w-full h-full space-y-6">
            <h1 className="text-lg md:text-3xl font-bold text-gray-900 dark:text-white mb-6">Inventory Dashboard</h1>
            
            <div className="grid grid-cols-1 gap-6">
                <div className="col-span-1">
                    <AreaChart />
                </div>
                
                <div className="col-span-1">
                    <LineChart />
                </div>
                
                <div className="col-span-1">
                    <BarChart />
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-6">
                <div className="col-span-1">
                    <DonutChart />
                </div>
                
                <div className="col-span-1">
                    <PieChart />
                </div>
            </div>
        </div>
    );
}

export default Dashboard;