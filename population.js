// Population page JavaScript - User listing with search and sort

let filteredUsers = [...userData];
let currentBlock = '';

document.addEventListener('DOMContentLoaded', function() {
    initializePopulationPage();
    setupEventListeners();
});

function initializePopulationPage() {
    populateBlockFilter();
    displayUsers(userData);
}

function setupEventListeners() {
    // Search functionality
    document.getElementById('searchInput').addEventListener('input', handleSearch);
    document.getElementById('searchBtn').addEventListener('click', handleSearch);
    
    // Sort functionality
    document.getElementById('sortBy').addEventListener('change', handleSort);
    
    // Block filter
    document.getElementById('filterBlock').addEventListener('change', handleBlockFilter);
    
    // Modal close
    document.querySelector('.close-modal').addEventListener('click', closeModal);
    window.addEventListener('click', function(event) {
        const modal = document.getElementById('userModal');
        if (event.target === modal) {
            closeModal();
        }
    });
}

function populateBlockFilter() {
    const blocks = [...new Set(userData.map(user => user.block))].sort();
    const filterSelect = document.getElementById('filterBlock');
    
    blocks.forEach(block => {
        const option = document.createElement('option');
        option.value = block;
        option.textContent = block;
        filterSelect.appendChild(option);
    });
}

function handleSearch() {
    const searchTerm = document.getElementById('searchInput').value.toLowerCase();
    
    filteredUsers = userData.filter(user => {
        const fullName = getFullName(user).toLowerCase();
        const firstName = user.firstName.toLowerCase();
        const middleName = (user.middleName || '').toLowerCase();
        const lastName = user.lastName.toLowerCase();
        
        return fullName.includes(searchTerm) || 
               firstName.includes(searchTerm) || 
               middleName.includes(searchTerm) || 
               lastName.includes(searchTerm);
    });
    
    // Apply current block filter if set
    if (currentBlock) {
        filteredUsers = filteredUsers.filter(user => user.block === currentBlock);
    }
    
    displayUsers(filteredUsers);
}

function handleSort() {
    const sortValue = document.getElementById('sortBy').value;
    let sortedUsers = [...filteredUsers];
    
    switch(sortValue) {
        case 'name':
            sortedUsers.sort((a, b) => getFullName(a).localeCompare(getFullName(b)));
            break;
        case 'age-asc':
            sortedUsers.sort((a, b) => a.age - b.age);
            break;
        case 'age-desc':
            sortedUsers.sort((a, b) => b.age - a.age);
            break;
        case 'sitio':
            sortedUsers.sort((a, b) => a.address.sitio.localeCompare(b.address.sitio));
            break;
        case 'block':
            sortedUsers.sort((a, b) => a.block.localeCompare(b.block));
            break;
    }
    
    displayUsers(sortedUsers);
}

function handleBlockFilter() {
    currentBlock = document.getElementById('filterBlock').value;
    
    if (currentBlock) {
        filteredUsers = userData.filter(user => user.block === currentBlock);
    } else {
        filteredUsers = [...userData];
    }
    
    // Apply search if there's a search term
    const searchTerm = document.getElementById('searchInput').value;
    if (searchTerm) {
        handleSearch();
    } else {
        displayUsers(filteredUsers);
    }
}

function displayUsers(users) {
    const userList = document.getElementById('userList');
    userList.innerHTML = '';
    
    if (users.length === 0) {
        userList.innerHTML = '<div class="no-results">No users found</div>';
        return;
    }
    
    users.forEach(user => {
        const userCard = document.createElement('div');
        userCard.className = 'user-card';
        userCard.onclick = () => showUserDetails(user);
        
        userCard.innerHTML = `
            <div class="user-card-header">
                <h3>${getFullName(user)}</h3>
                <span class="block-badge">${user.block}</span>
            </div>
            <div class="user-card-body">
                <div class="user-info-row">
                    <span class="info-label">Age:</span>
                    <span class="info-value">${user.age} years</span>
                </div>
                <div class="user-info-row">
                    <span class="info-label">Address:</span>
                    <span class="info-value">${user.address.sitio}, ${user.address.barangay}</span>
                </div>
                <div class="user-info-row">
                    <span class="info-label">Municipality:</span>
                    <span class="info-value">${user.address.municipality}</span>
                </div>
            </div>
        `;
        
        userList.appendChild(userCard);
    });
}

function showUserDetails(user) {
    const modal = document.getElementById('userModal');
    const detailsContainer = document.getElementById('userDetails');
    
    detailsContainer.innerHTML = `
        <div class="detail-section">
            <h3>Personal Information</h3>
            <div class="detail-grid">
                <div class="detail-item">
                    <span class="detail-label">First Name:</span>
                    <span class="detail-value">${user.firstName}</span>
                </div>
                <div class="detail-item">
                    <span class="detail-label">Middle Name:</span>
                    <span class="detail-value">${user.middleName || 'N/A'}</span>
                </div>
                <div class="detail-item">
                    <span class="detail-label">Last Name:</span>
                    <span class="detail-value">${user.lastName}</span>
                </div>
                <div class="detail-item">
                    <span class="detail-label">Age:</span>
                    <span class="detail-value">${user.age} years</span>
                </div>
            </div>
        </div>
        
        <div class="detail-section">
            <h3>Birth Information</h3>
            <div class="detail-grid">
                <div class="detail-item">
                    <span class="detail-label">Day:</span>
                    <span class="detail-value">${user.birthDate.day}</span>
                </div>
                <div class="detail-item">
                    <span class="detail-label">Month:</span>
                    <span class="detail-value">${user.birthDate.month}</span>
                </div>
                <div class="detail-item">
                    <span class="detail-label">Year:</span>
                    <span class="detail-value">${user.birthDate.year}</span>
                </div>
                <div class="detail-item full-width">
                    <span class="detail-label">Complete Birth Date:</span>
                    <span class="detail-value">${user.birthDate.month} ${user.birthDate.day}, ${user.birthDate.year}</span>
                </div>
            </div>
        </div>
        
        <div class="detail-section">
            <h3>Address Information</h3>
            <div class="detail-grid">
                <div class="detail-item">
                    <span class="detail-label">Sitio:</span>
                    <span class="detail-value">${user.address.sitio}</span>
                </div>
                <div class="detail-item">
                    <span class="detail-label">Barangay:</span>
                    <span class="detail-value">${user.address.barangay}</span>
                </div>
                <div class="detail-item">
                    <span class="detail-label">Municipality:</span>
                    <span class="detail-value">${user.address.municipality}</span>
                </div>
                <div class="detail-item">
                    <span class="detail-label">Block:</span>
                    <span class="detail-value">${user.block}</span>
                </div>
            </div>
        </div>
    `;
    
    modal.style.display = 'block';
}

function closeModal() {
    document.getElementById('userModal').style.display = 'none';
}
