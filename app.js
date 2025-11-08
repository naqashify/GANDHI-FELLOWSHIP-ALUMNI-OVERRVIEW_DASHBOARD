// Alumni Dashboard Data
const dashboardData = {
    keyMetrics: {
        totalAlumni: 3140,
        totalBatches: 15,
        activeIntrapreneurship: 2035,
        entrepreneurs: 140,
        higherStudies: 90,
        consulting: 38,
        notWorking: 290,
        dataUnavailable: 547
    },
    workStatus: {
        'Intrapreneurship': 2035,
        'DATA NOT AVAILABLE': 547,
        'NOT WORKING PRESENTLY': 290,
        'Entrepreneurship': 140,
        'Higher-Studies': 90,
        'Consulting': 38
    },
    locationDistribution: {
        'Maharashtra': 393,
        'DATA NOT AVAILABLE': 373,
        'Uttar Pradesh': 365,
        'Bihar': 300,
        'Delhi': 292,
        'Madhya Pradesh': 184,
        'Jharkhand': 155,
        'Rajasthan': 120,
        'West Bengal': 118,
        'Karnataka': 100,
        'Assam': 94,
        'Odisha': 79,
        'Chhattisgarh': 79,
        'Gujarat': 73,
        'Haryana': 72
    },
    batchDistribution: {
        'B-1': 11,
        'B-2': 8,
        'B-3': 35,
        'B-4': 102,
        'B-5': 110,
        'B-6': 72,
        'B-7': 118,
        'B-8': 124,
        'B-9': 164,
        'B-10': 146,
        'B-11': 259,
        'B-12': 397,
        'B-14': 522,
        'B-15': 493,
        'B-16': 579
    },
    topOrganizations: {
        'Piramal Foundation': 275,
        'Azim Premji Foundation': 38,
        'Open Links Foundation': 28,
        'Magic Bus India Foundation': 23,
        'ConveGenius.AI': 22,
        'Jan Suraaj Young Leaders Program': 20,
        'Siksha': 19,
        'Azim Premji University': 18,
        'Educate Girls': 17,
        'Central Square Foundation': 16
    },
    topColleges: {
        'BANARAS HINDU UNIVERSITY': 89,
        'DELHI UNIVERSITY': 62,
        'ALIGARH MUSLIM UNIVERSITY': 51,
        'MAHATMA GANDHI KASHI VIDHYA PEETH': 46,
        'ALLAHABAD UNIVERSITY': 31,
        'DSVV': 29,
        'MUMBAI UNIVERSITY': 28,
        'VISVA BHARATI UNIVERSITY SHANTINIKETAN': 26,
        'MAGADH MAHILA COLLEGE': 21,
        'JADAVPUR UNIVERSITY': 19
    },
    fellowshipLocations: {
        'Rajasthan': 740,
        'Bihar': 435,
        'Maharashtra': 339,
        'Gujarat': 309,
        'Jharkhand': 268,
        'Madhya Pradesh': 208,
        'Odisha': 168,
        'Chhattisgarh': 122,
        'Assam': 118,
        'Uttar Pradesh': 109
    }
};

// Color palette
const neonColors = ['#00FFFF', '#FF00FF', '#FF006E', '#7F00FF', '#00FF41', '#FFC185', '#B4413C', '#5D878F', '#DB4545', '#D2BA4C'];

// Chart instances storage
let charts = {};

// Initialize the dashboard
function initDashboard() {
    setupTabs();
    createAllCharts();
}

// Setup tab navigation
function setupTabs() {
    const tabBtns = document.querySelectorAll('.tab-btn');
    const tabContents = document.querySelectorAll('.tab-content');

    tabBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const tabName = btn.getAttribute('data-tab');
            
            // Remove active class from all buttons and contents
            tabBtns.forEach(b => b.classList.remove('active'));
            tabContents.forEach(content => content.classList.remove('active'));
            
            // Add active class to clicked button and corresponding content
            btn.classList.add('active');
            document.getElementById(`${tabName}-tab`).classList.add('active');
        });
    });
}

// Create all charts
function createAllCharts() {
    createWorkStatusChart();
    createBatchOverviewChart();
    createTopLocationsChart();
    createCareerPieChart();
    createLocationBarChart();
    createFellowshipLocationChart();
    createBatchLineChart();
    createBatchBarChart();
    createOrganizationsChart();
    createCollegesChart();
}

// Work Status Pie Chart
function createWorkStatusChart() {
    const ctx = document.getElementById('workStatusChart').getContext('2d');
    const labels = Object.keys(dashboardData.workStatus);
    const data = Object.values(dashboardData.workStatus);
    
    charts.workStatus = new Chart(ctx, {
        type: 'pie',
        data: {
            labels: labels,
            datasets: [{
                data: data,
                backgroundColor: neonColors,
                borderColor: '#1a1a2e',
                borderWidth: 2
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    position: 'right',
                    labels: {
                        color: '#e0e0e0',
                        padding: 15,
                        font: {
                            size: 11
                        }
                    }
                },
                tooltip: {
                    backgroundColor: '#0f3460',
                    titleColor: '#00FFFF',
                    bodyColor: '#e0e0e0',
                    borderColor: '#00FFFF',
                    borderWidth: 1,
                    padding: 12,
                    displayColors: true
                }
            }
        }
    });
}

// Batch Overview Bar Chart
function createBatchOverviewChart() {
    const ctx = document.getElementById('batchOverviewChart').getContext('2d');
    const labels = Object.keys(dashboardData.batchDistribution);
    const data = Object.values(dashboardData.batchDistribution);
    
    charts.batchOverview = new Chart(ctx, {
        type: 'bar',
        data: {
            labels: labels,
            datasets: [{
                label: 'Alumni Count',
                data: data,
                backgroundColor: '#00FFFF',
                borderColor: '#00FFFF',
                borderWidth: 1,
                borderRadius: 8
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    display: false
                },
                tooltip: {
                    backgroundColor: '#0f3460',
                    titleColor: '#00FFFF',
                    bodyColor: '#e0e0e0',
                    borderColor: '#00FFFF',
                    borderWidth: 1,
                    padding: 12
                }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    grid: {
                        color: 'rgba(0, 255, 255, 0.1)'
                    },
                    ticks: {
                        color: '#a0a0a0'
                    }
                },
                x: {
                    grid: {
                        display: false
                    },
                    ticks: {
                        color: '#a0a0a0'
                    }
                }
            }
        }
    });
}

// Top Locations Horizontal Bar Chart
function createTopLocationsChart() {
    const ctx = document.getElementById('topLocationsChart').getContext('2d');
    const filteredData = Object.entries(dashboardData.locationDistribution)
        .filter(([key]) => key !== 'DATA NOT AVAILABLE')
        .sort((a, b) => b[1] - a[1])
        .slice(0, 10);
    
    const labels = filteredData.map(item => item[0]);
    const data = filteredData.map(item => item[1]);
    
    charts.topLocations = new Chart(ctx, {
        type: 'bar',
        data: {
            labels: labels,
            datasets: [{
                label: 'Alumni Count',
                data: data,
                backgroundColor: neonColors,
                borderColor: '#1a1a2e',
                borderWidth: 1,
                borderRadius: 8
            }]
        },
        options: {
            indexAxis: 'y',
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    display: false
                },
                tooltip: {
                    backgroundColor: '#0f3460',
                    titleColor: '#00FFFF',
                    bodyColor: '#e0e0e0',
                    borderColor: '#00FFFF',
                    borderWidth: 1,
                    padding: 12
                }
            },
            scales: {
                x: {
                    beginAtZero: true,
                    grid: {
                        color: 'rgba(0, 255, 255, 0.1)'
                    },
                    ticks: {
                        color: '#a0a0a0'
                    }
                },
                y: {
                    grid: {
                        display: false
                    },
                    ticks: {
                        color: '#a0a0a0'
                    }
                }
            }
        }
    });
}

// Career Pie Chart (larger version)
function createCareerPieChart() {
    const ctx = document.getElementById('careerPieChart').getContext('2d');
    const labels = Object.keys(dashboardData.workStatus);
    const data = Object.values(dashboardData.workStatus);
    
    charts.careerPie = new Chart(ctx, {
        type: 'doughnut',
        data: {
            labels: labels,
            datasets: [{
                data: data,
                backgroundColor: neonColors,
                borderColor: '#1a1a2e',
                borderWidth: 3
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    position: 'bottom',
                    labels: {
                        color: '#e0e0e0',
                        padding: 20,
                        font: {
                            size: 12
                        }
                    }
                },
                tooltip: {
                    backgroundColor: '#0f3460',
                    titleColor: '#00FFFF',
                    bodyColor: '#e0e0e0',
                    borderColor: '#00FFFF',
                    borderWidth: 1,
                    padding: 12,
                    displayColors: true,
                    callbacks: {
                        label: function(context) {
                            const label = context.label || '';
                            const value = context.parsed || 0;
                            const total = context.dataset.data.reduce((a, b) => a + b, 0);
                            const percentage = ((value / total) * 100).toFixed(1);
                            return `${label}: ${value} (${percentage}%)`;
                        }
                    }
                }
            }
        }
    });
}

// Location Distribution Bar Chart
function createLocationBarChart() {
    const ctx = document.getElementById('locationBarChart').getContext('2d');
    const filteredData = Object.entries(dashboardData.locationDistribution)
        .filter(([key]) => key !== 'DATA NOT AVAILABLE')
        .sort((a, b) => b[1] - a[1]);
    
    const labels = filteredData.map(item => item[0]);
    const data = filteredData.map(item => item[1]);
    
    charts.locationBar = new Chart(ctx, {
        type: 'bar',
        data: {
            labels: labels,
            datasets: [{
                label: 'Alumni Count',
                data: data,
                backgroundColor: '#FF00FF',
                borderColor: '#FF00FF',
                borderWidth: 1,
                borderRadius: 8
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    display: false
                },
                tooltip: {
                    backgroundColor: '#0f3460',
                    titleColor: '#FF00FF',
                    bodyColor: '#e0e0e0',
                    borderColor: '#FF00FF',
                    borderWidth: 1,
                    padding: 12
                }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    grid: {
                        color: 'rgba(255, 0, 255, 0.1)'
                    },
                    ticks: {
                        color: '#a0a0a0'
                    }
                },
                x: {
                    grid: {
                        display: false
                    },
                    ticks: {
                        color: '#a0a0a0',
                        maxRotation: 45,
                        minRotation: 45
                    }
                }
            }
        }
    });
}

// Fellowship Location Chart
function createFellowshipLocationChart() {
    const ctx = document.getElementById('fellowshipLocationChart').getContext('2d');
    const labels = Object.keys(dashboardData.fellowshipLocations);
    const data = Object.values(dashboardData.fellowshipLocations);
    
    charts.fellowshipLocation = new Chart(ctx, {
        type: 'bar',
        data: {
            labels: labels,
            datasets: [{
                label: 'Fellows Deployed',
                data: data,
                backgroundColor: '#00FF41',
                borderColor: '#00FF41',
                borderWidth: 1,
                borderRadius: 8
            }]
        },
        options: {
            indexAxis: 'y',
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    display: false
                },
                tooltip: {
                    backgroundColor: '#0f3460',
                    titleColor: '#00FF41',
                    bodyColor: '#e0e0e0',
                    borderColor: '#00FF41',
                    borderWidth: 1,
                    padding: 12
                }
            },
            scales: {
                x: {
                    beginAtZero: true,
                    grid: {
                        color: 'rgba(0, 255, 65, 0.1)'
                    },
                    ticks: {
                        color: '#a0a0a0'
                    }
                },
                y: {
                    grid: {
                        display: false
                    },
                    ticks: {
                        color: '#a0a0a0'
                    }
                }
            }
        }
    });
}

// Batch Line Chart
function createBatchLineChart() {
    const ctx = document.getElementById('batchLineChart').getContext('2d');
    const labels = Object.keys(dashboardData.batchDistribution);
    const data = Object.values(dashboardData.batchDistribution);
    
    charts.batchLine = new Chart(ctx, {
        type: 'line',
        data: {
            labels: labels,
            datasets: [{
                label: 'Alumni Count',
                data: data,
                borderColor: '#00FFFF',
                backgroundColor: 'rgba(0, 255, 255, 0.1)',
                borderWidth: 3,
                fill: true,
                tension: 0.4,
                pointBackgroundColor: '#00FFFF',
                pointBorderColor: '#1a1a2e',
                pointBorderWidth: 2,
                pointRadius: 6,
                pointHoverRadius: 8
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    display: false
                },
                tooltip: {
                    backgroundColor: '#0f3460',
                    titleColor: '#00FFFF',
                    bodyColor: '#e0e0e0',
                    borderColor: '#00FFFF',
                    borderWidth: 1,
                    padding: 12
                }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    grid: {
                        color: 'rgba(0, 255, 255, 0.1)'
                    },
                    ticks: {
                        color: '#a0a0a0'
                    }
                },
                x: {
                    grid: {
                        display: false
                    },
                    ticks: {
                        color: '#a0a0a0'
                    }
                }
            }
        }
    });
}

// Batch Bar Chart
function createBatchBarChart() {
    const ctx = document.getElementById('batchBarChart').getContext('2d');
    const labels = Object.keys(dashboardData.batchDistribution);
    const data = Object.values(dashboardData.batchDistribution);
    
    charts.batchBar = new Chart(ctx, {
        type: 'bar',
        data: {
            labels: labels,
            datasets: [{
                label: 'Alumni Count',
                data: data,
                backgroundColor: neonColors,
                borderColor: '#1a1a2e',
                borderWidth: 1,
                borderRadius: 8
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    display: false
                },
                tooltip: {
                    backgroundColor: '#0f3460',
                    titleColor: '#00FFFF',
                    bodyColor: '#e0e0e0',
                    borderColor: '#00FFFF',
                    borderWidth: 1,
                    padding: 12
                }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    grid: {
                        color: 'rgba(0, 255, 255, 0.1)'
                    },
                    ticks: {
                        color: '#a0a0a0'
                    }
                },
                x: {
                    grid: {
                        display: false
                    },
                    ticks: {
                        color: '#a0a0a0'
                    }
                }
            }
        }
    });
}

// Organizations Chart
function createOrganizationsChart() {
    const ctx = document.getElementById('organizationsChart').getContext('2d');
    const labels = Object.keys(dashboardData.topOrganizations);
    const data = Object.values(dashboardData.topOrganizations);
    
    charts.organizations = new Chart(ctx, {
        type: 'bar',
        data: {
            labels: labels,
            datasets: [{
                label: 'Alumni Count',
                data: data,
                backgroundColor: '#FF006E',
                borderColor: '#FF006E',
                borderWidth: 1,
                borderRadius: 8
            }]
        },
        options: {
            indexAxis: 'y',
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    display: false
                },
                tooltip: {
                    backgroundColor: '#0f3460',
                    titleColor: '#FF006E',
                    bodyColor: '#e0e0e0',
                    borderColor: '#FF006E',
                    borderWidth: 1,
                    padding: 12
                }
            },
            scales: {
                x: {
                    beginAtZero: true,
                    grid: {
                        color: 'rgba(255, 0, 110, 0.1)'
                    },
                    ticks: {
                        color: '#a0a0a0'
                    }
                },
                y: {
                    grid: {
                        display: false
                    },
                    ticks: {
                        color: '#a0a0a0',
                        font: {
                            size: 11
                        }
                    }
                }
            }
        }
    });
}

// Colleges Chart
function createCollegesChart() {
    const ctx = document.getElementById('collegesChart').getContext('2d');
    const labels = Object.keys(dashboardData.topColleges);
    const data = Object.values(dashboardData.topColleges);
    
    charts.colleges = new Chart(ctx, {
        type: 'bar',
        data: {
            labels: labels,
            datasets: [{
                label: 'Alumni Count',
                data: data,
                backgroundColor: '#7F00FF',
                borderColor: '#7F00FF',
                borderWidth: 1,
                borderRadius: 8
            }]
        },
        options: {
            indexAxis: 'y',
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    display: false
                },
                tooltip: {
                    backgroundColor: '#0f3460',
                    titleColor: '#7F00FF',
                    bodyColor: '#e0e0e0',
                    borderColor: '#7F00FF',
                    borderWidth: 1,
                    padding: 12
                }
            },
            scales: {
                x: {
                    beginAtZero: true,
                    grid: {
                        color: 'rgba(127, 0, 255, 0.1)'
                    },
                    ticks: {
                        color: '#a0a0a0'
                    }
                },
                y: {
                    grid: {
                        display: false
                    },
                    ticks: {
                        color: '#a0a0a0',
                        font: {
                            size: 10
                        }
                    }
                }
            }
        }
    });
}

// Initialize dashboard when DOM is loaded
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initDashboard);
} else {
    initDashboard();
}