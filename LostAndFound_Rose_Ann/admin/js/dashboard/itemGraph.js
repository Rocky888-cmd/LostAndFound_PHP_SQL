const ctx = document.getElementById("reportsChart");

new Chart(ctx, {
    type: "bar",
    data: {
        labels: ["MON", "TUE", "WED", "THU", "FRI", "SAT", "SUN"],
        datasets: [
            {
                label: "Lost Items",
                data: [12, 10, 6, 4, 9, 11, 8],
                backgroundColor: "#3b82f6",

                categoryPercentage: 0.7, // space between days
                barPercentage: 0.8,      // space between bars

                borderRadius: {
                    topLeft: 0,
                    topRight: 0,
                    bottomLeft: 0,
                    bottomRight: 0
                },
                borderSkipped: false
            },
            {
                label: "Found Items",
                data: [6, 11, 4, 9, 12, 7, 11],
                backgroundColor: "#10b981",

                categoryPercentage: 0.7,
                barPercentage: 0.8,

                borderRadius: {
                    topLeft: 0,
                    topRight: 0,
                    bottomLeft: 0,
                    bottomRight: 0
                },
                borderSkipped: false
            }
        ]

    },
    options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
            legend: {
                position: "right",   // ✅ side = right
                align: "center",
                labels: {
                    boxWidth: 12,
                    padding: 16,
                    font: {
                        size: 12
                    }
                }
            }
        }
    }

});
