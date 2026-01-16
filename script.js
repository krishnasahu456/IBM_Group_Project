let countA = 0;
let countB = 0;
let countC = 0;
let alreadyVoted = false;

function addVote(target) {
    if (alreadyVoted == true) {
        alert("You have already cast your vote!");
        return;
    }

    if (target == 'A') {
        countA = countA + 1;
    } else if (target == 'B') {
        countB = countB + 1;
    } else if (target == 'C') {
        countC = countC + 1;
    }

    alreadyVoted = true;
    document.getElementById("status-msg").innerText = "Success! Vote Recorded.";
    document.getElementById("status-msg").style.color = "green";
    
    setTimeout(function() {
        showResults();
    }, 800);
}

function showResults() {
    document.getElementById("voting-page").style.display = "none";
    document.getElementById("result-page").style.display = "block";
    drawChart();
}

function showVoting() {
    document.getElementById("result-page").style.display = "none";
    document.getElementById("voting-page").style.display = "block";
}

let chartPointer;

function drawChart() {
    let ctx = document.getElementById('voteChart').getContext('2d');

    if (chartPointer) {
        chartPointer.destroy();
    }

    chartPointer = new Chart(ctx, {
        type: 'bar',
        data: {
            labels: ['Candidate A', 'Candidate B', 'Candidate C'],
            datasets: [{
                label: 'Votes Count',
                data: [countA, countB, countC],
                backgroundColor: ['#3498db', '#2ecc71', '#9b59b6']
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            scales: {
                y: {
                    beginAtZero: true,
                    ticks: {
                        precision: 0, 
                        stepSize: 1
                    }
                }
            },

            
        }
    });
}

window.onload = drawChart;
