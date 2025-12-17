import Chart from 'react-apexcharts';
import { useEffect, useState } from 'react';

const DonutChart = () => {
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
        series: [35, 25, 20, 12, 8],
        colors: ["#3B82F6", "#10B981", "#F59E0B", "#EF4444", "#8B5CF6"],
        chart: {
            type: "donut" as const,
            height: 350,
            fontFamily: "Inter, sans-serif",
            toolbar: {
                show: false
            },
            background: 'transparent'
        },
        plotOptions: {
            pie: {
                donut: {
                    size: "70%",
                    labels: {
                        show: true,
                        total: {
                            show: true,
                            label: "Total Items",
                            fontSize: '14px',
                            color: isDark ? '#9CA3AF' : '#6B7280',
                            formatter: function () {
                                return '2845'
                            }
                        },
                        value: {
                            fontSize: '22px',
                            color: isDark ? '#F9FAFB' : '#111827'
                        }
                    }
                }
            }
        },
        dataLabels: {
            enabled: true,
            formatter: function (val: number, opts: any) {
                return opts.w.globals.labels[opts.seriesIndex] + ': ' + Math.round(val) + '%'
            },
            style: {
                fontSize: '11px',
                colors: ['#fff']
            }
        },
        labels: ["Electronics", "Clothing", "Food", "Books", "Furniture"],
        legend: {
            position: "bottom",
            horizontalAlign: "center",
            floating: false,
            fontSize: "12px",
            fontFamily: "Inter, sans-serif",
            markers: {
                width: 12,
                height: 12
            },
            labels: {
                colors: isDark ? '#9CA3AF' : '#6B7280'
            }
        },
        responsive: [{
            breakpoint: 640,
            options: {
                chart: {
                    height: 300
                },
                legend: {
                    position: "bottom",
                    fontSize: "10px"
                },
                dataLabels: {
                    style: {
                        fontSize: '9px'
                    }
                }
            }
        }],
        tooltip: {
            theme: isDark ? 'dark' : 'light'
        }
    };

    return (
        <div className="w-full bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg shadow-lg p-4 md:p-6">
            <div className="flex justify-between items-start mb-4">
                <div>
                    <h5 className="text-base md:text-xl font-semibold text-gray-900 dark:text-white mb-1">Inventory by Category</h5>
                    <p className="text-xs md:text-sm text-gray-500 dark:text-gray-400">Distribution of products</p>
                </div>
                <div className="flex items-center px-2.5 py-0.5 font-medium text-blue-600 dark:text-blue-400 text-center">
                    <svg className="w-3 h-3 md:w-4 md:h-4 mr-1" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24">
                        <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6v13m0-13 4 4m-4-4-4 4"/>
                    </svg>
                    <span className="text-xs md:text-sm">2,845 items</span>
                </div>
            </div>
            <Chart options={options} series={options.series} type="donut" height={350} />
            <div className="grid grid-cols-1 items-center border-gray-200 dark:border-gray-700 border-t justify-between mt-4 pt-4">
                <div className="flex justify-between items-center">
                    <button type="button" className="inline-flex items-center text-blue-600 dark:text-blue-400 bg-transparent hover:bg-gray-100 dark:hover:bg-gray-700 focus:ring-4 focus:ring-gray-300 dark:focus:ring-gray-800 font-medium rounded-lg text-xs md:text-sm px-3 py-2 focus:outline-none">
                        <svg className="w-3 h-3 md:w-4 md:h-4 mr-1.5" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24">
                            <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 12H5m14 0-4 4m4-4-4-4"/>
                        </svg>
                        Category Report
                    </button>
                </div>
            </div>
        </div>
    );
};

export default DonutChart;