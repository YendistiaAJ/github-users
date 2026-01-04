const API_URL = 'https://api.github.com/users';
const userList = document.getElementById('user-list');
const searchInput = document.getElementById('search');

fetchUsers();
searchInput.addEventListener('input', filterUsers);

async function fetchUsers() {
    try {
        const response = await fetch(API_URL);
        const users = await response.json();
        displayUsers(users);
    } catch (error) {
        console.error('Error fetching users:', error);
    } finally {
        console.log('Fetch attempt finished.');
    }
}

function displayUsers(users) {
    userList.innerHTML = '';
    users.forEach(user => {
        const userCard = document.createElement('div');
        userCard.classList.add('user-card');
        userCard.innerHTML = `
            <img src="${user.avatar_url}" alt="${user.login}'s avatar" class="avatar">
            <h2>${user.login}</h2>
            <a href="${user.html_url}" target="_blank">View Profile</a>
        `;
        userList.appendChild(userCard);
    });
}

function filterUsers() {
    const query = searchInput.value.toLowerCase();
    const userCards = document.querySelectorAll('.user-card');
    userCards.forEach(card => {
        const username = card.querySelector('h2').textContent.toLowerCase();
        if (username.includes(query)) {
            card.style.display = '';
        } else {
            card.style.display = 'none';
        }
    });
}