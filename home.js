// Home page JavaScript - Basic Analytics Dashboard

document.addEventListener('DOMContentLoaded', function() {
    initializeDashboard();
});

function initializeDashboard() {
    displayBasicStats();
    displayBlockChart();
    displayAgeChart();
    displayRecentUsers();
}

function displayBasicStats() {
    // Total Population
    document.getElementById('totalPopulation').textContent = userData.length;
    
    // Total Blocks
    const blocks = [...new Set(userData.map(user => user.block))];
    document.getElementById('totalBlocks').textContent = blocks.length;
    
    // Average Age
    const avgAge = (userData.reduce((sum, user) => sum + user.age, 0) / userData.length).toFixed(1);
    document.getElementById('averageAge').textContent = avgAge + ' years';
    
    // Total Municipalities
    const municipalities = [...new Set(userData.map(user => user.address.municipality))];
    document.getElementById('totalMunicipalities').textContent = municipalities.length;
}

function displayBlockChart() {
    const blockCounts = {};
    userData.forEach(user => {
        blockCounts[user.block] = (blockCounts[user.block] || 0) + 1;
    });
    
    const chartContainer = document.getElementById('blockChart');
    chartContainer.innerHTML = '';
    
    const maxCount = Math.max(...Object.values(blockCounts));
    
    Object.entries(blockCounts).sort((a, b) => a[0].localeCompare(b[0])).forEach(([block, count]) => {
        const barContainer = document.createElement('div');
        barContainer.className = 'bar-container';
        
        const label = document.createElement('div');
        label.className = 'bar-label';
        label.textContent = block;
        
        const barWrapper = document.createElement('div');
        barWrapper.className = 'bar-wrapper';
        
        const bar = document.createElement('div');
        bar.className = 'bar';
        bar.style.width = `${(count / maxCount) * 100}%`;
        
        const value = document.createElement('span');
        value.className = 'bar-value';
        value.textContent = count;
        
        bar.appendChild(value);
        barWrapper.appendChild(bar);
        barContainer.appendChild(label);
        barContainer.appendChild(barWrapper);
        chartContainer.appendChild(barContainer);
    });
}

function displayAgeChart() {
    const ageGroups = {
        '18-25': 0,
        '26-35': 0,
        '36-45': 0,
        '46+': 0
    };
    
    userData.forEach(user => {
        if (user.age <= 25) ageGroups['18-25']++;
        else if (user.age <= 35) ageGroups['26-35']++;
        else if (user.age <= 45) ageGroups['36-45']++;
        else ageGroups['46+']++;
    });
    
    const chartContainer = document.getElementById('ageChart');
    chartContainer.innerHTML = '';
    
    const maxCount = Math.max(...Object.values(ageGroups));
    
    Object.entries(ageGroups).forEach(([group, count]) => {
        const barContainer = document.createElement('div');
        barContainer.className = 'bar-container';
        
        const label = document.createElement('div');
        label.className = 'bar-label';
        label.textContent = group;
        
        const barWrapper = document.createElement('div');
        barWrapper.className = 'bar-wrapper';
        
        const bar = document.createElement('div');
        bar.className = 'bar';
        bar.style.width = `${(count / maxCount) * 100}%`;
        
        const value = document.createElement('span');
        value.className = 'bar-value';
        value.textContent = count;
        
        bar.appendChild(value);
        barWrapper.appendChild(bar);
        barContainer.appendChild(label);
        barContainer.appendChild(barWrapper);
        chartContainer.appendChild(barContainer);
    });
}

function displayRecentUsers() {
    const recentContainer = document.getElementById('recentUsers');
    recentContainer.innerHTML = '';
    
    // Show last 5 users
    const recentUsers = userData.slice(-5).reverse();
    
    recentUsers.forEach(user => {
        const userCard = document.createElement('div');
        userCard.className = 'recent-user-card';
        
        userCard.innerHTML = `
            <div class="recent-user-info">
                <h4>${getFullName(user)}</h4>
                <p>${user.address.sitio}, ${user.address.barangay}</p>
            </div>
            <div class="recent-user-meta">
                <span class="age-badge">${user.age} years</span>
                <span class="block-badge">${user.block}</span>
            </div>
        `;
        
        recentContainer.appendChild(userCard);
    });
}
