import Chart from 'react-apexcharts';
import { useEffect, useState } from 'react';

const AreaChart = () => {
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
            name: "Revenue",
            data: [31000, 40000, 28000, 51000, 42000, 109000, 100000, 88000, 95000, 102000, 115000, 125000]
        }],
        chart: {
            type: "area" as const,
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
            width: 2
        },
        fill: {
            type: 'gradient',
            gradient: {
                shadeIntensity: 1,
                opacityFrom: 0.4,
                opacityTo: 0.1,
            }
        },
        title: {
            text: 'Inventory Value Trend',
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
                text: 'Value ($)',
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
                },
                formatter: function(val: number) {
                    return '$' + (val / 1000).toFixed(0) + 'K';
                }
            }
        },
        colors: ["#3B82F6"],
        tooltip: {
            theme: isDark ? 'dark' : 'light'
        }
    };

    return (
        <div className="w-full bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg shadow-lg p-4 md:p-6">
            <div className="flex justify-between items-start mb-4">
                <div>
                    <p className="text-xs md:text-sm text-gray-500 dark:text-gray-400">Total inventory worth</p>
                </div>
                <div className="flex items-center px-2.5 py-0.5 font-medium text-green-600 text-center">
                    <svg className="w-3 h-3 md:w-4 md:h-4 mr-1" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24">
                        <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6v13m0-13 4 4m-4-4-4 4"/>
                    </svg>
                    <span className="text-xs md:text-sm">+23.5%</span>
                </div>
            </div>
            <Chart options={options} series={options.series} type="area" height={350} />
            <div className="grid grid-cols-1 items-center border-gray-200 dark:border-gray-700 border-t justify-between mt-4 pt-4">
                <div className="flex justify-between items-center">
                    <button type="button" className="inline-flex items-center text-blue-600 dark:text-blue-400 bg-transparent hover:bg-gray-100 dark:hover:bg-gray-700 focus:ring-4 focus:ring-gray-300 dark:focus:ring-gray-800 font-medium rounded-lg text-xs md:text-sm px-3 py-2 focus:outline-none">
                        <svg className="w-3 h-3 md:w-4 md:h-4 mr-1.5" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24">
                            <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 12H5m14 0-4 4m4-4-4-4"/>
                        </svg>
                        Value Report
                    </button>
                </div>
            </div>
        </div>
    );
};

export default AreaChart;