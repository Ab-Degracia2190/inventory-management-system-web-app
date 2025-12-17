import Chart from 'react-apexcharts';
import { useEffect, useState } from 'react';

const LineChart = () => {
    const [isDark, setIsDark] = useState(false);

    useEffect(() => {
        const checkTheme = () => {
            setIsDark(document.documentElement.classList.contains('dark'));
        };
        checkTheme();
        const observer = new MutationObserver(checkTheme);
        observer.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });
        return () => observer.disconnect();
    }, []);

    const options: any = {
        series: [{
            name: "In Stock",
            data: [120, 135, 125, 145, 160, 155, 170, 165, 180, 175, 190, 185]
        }, {
            name: "Out of Stock",
            data: [15, 12, 18, 10, 8, 12, 6, 9, 5, 8, 4, 7]
        }, {
            name: "Low Stock",
            data: [25, 28, 22, 30, 35, 32, 28, 25, 20, 22, 18, 15]
        }],
        chart: {
            type: "line" as const,
            height: 350,
            fontFamily: "Inter, sans-serif",
            toolbar: {
                show: false
            },
            zoom: {
                enabled: false
            },
            background: 'transparent'
        },
        dataLabels: {
            enabled: false
        },
        stroke: {
            curve: "smooth",
            width: 3
        },
        title: {
            text: 'Stock Levels Over Time',
            align: 'left',
            style: {
                fontSize: '16px',
                fontWeight: '600',
                color: isDark ? '#F9FAFB' : '#111827',
                fontFamily: "Inter, sans-serif"
            }
        },
        grid: {
            show: true,
            strokeDashArray: 4,
            padding: {
                left: 2,
                right: 2,
                top: 0
            },
            borderColor: isDark ? '#374151' : '#E5E7EB'
        },
        xaxis: {
            categories: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
            labels: {
                show: true,
                style: {
                    fontFamily: "Inter, sans-serif",
                    fontSize: '11px',
                    colors: isDark ? '#9CA3AF' : '#6B7280'
                }
            },
            axisBorder: {
                show: false
            },
            axisTicks: {
                show: false
            }
        },
        yaxis: {
            title: {
                text: 'Stock Quantity',
                style: {
                    color: isDark ? '#9CA3AF' : '#6B7280',
                    fontSize: '12px'
                }
            },
            labels: {
                style: {
                    fontFamily: "Inter, sans-serif",
                    fontSize: '11px',
                    colors: isDark ? '#9CA3AF' : '#6B7280'
                }
            }
        },
        legend: {
            position: 'top',
            horizontalAlign: 'right',
            floating: false,
            offsetY: -25,
            offsetX: -5,
            fontFamily: "Inter, sans-serif",
            fontSize: '12px',
            labels: {
                colors: isDark ? '#9CA3AF' : '#6B7280'
            }
        },
        colors: ["#3B82F6", "#10B981", "#F59E0B"],
        tooltip: {
            theme: isDark ? 'dark' : 'light'
        }
    };

    return (
        <div className="w-full bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg shadow-lg p-4 md:p-6">
            <div className="flex justify-between items-start mb-4">
                <div>
                    <p className="text-xs md:text-sm text-gray-500 dark:text-gray-400">Inventory status trends</p>
                </div>
                <div className="flex items-center px-2.5 py-0.5 font-medium text-green-600 text-center">
                    <svg className="w-3 h-3 md:w-4 md:h-4 mr-1" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24">
                        <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6v13m0-13 4 4m-4-4-4 4"/>
                    </svg>
                    <span className="text-xs md:text-sm">+15.2%</span>
                </div>
            </div>
            <Chart options={options} series={options.series} type="line" height={350} />
            <div className="grid grid-cols-1 items-center border-gray-200 dark:border-gray-700 border-t justify-between mt-4 pt-4">
                <div className="flex justify-between items-center">
                    <button type="button" className="inline-flex items-center text-blue-600 dark:text-blue-400 bg-transparent hover:bg-gray-100 dark:hover:bg-gray-700 focus:ring-4 focus:ring-gray-300 dark:focus:ring-gray-800 font-medium rounded-lg text-xs md:text-sm px-3 py-2 focus:outline-none">
                        <svg className="w-3 h-3 md:w-4 md:h-4 mr-1.5" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24">
                            <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 12H5m14 0-4 4m4-4-4-4"/>
                        </svg>
                        Stock Report
                    </button>
                </div>
            </div>
        </div>
    );
};

export default LineChart;