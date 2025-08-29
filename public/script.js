document.addEventListener('DOMContentLoaded', () => {
    const scheduleContainer = document.getElementById('schedule-container');
    const searchInput = document.getElementById('category-search');

    let allTalks = [];

    // Fetch schedule data from the API
    fetch('/api/schedule')
        .then(response => response.json())
        .then(data => {
            allTalks = data;
            renderSchedule(allTalks);
        })
        .catch(error => {
            console.error('Error fetching schedule:', error);
            scheduleContainer.innerHTML = '<p style="text-align: center; color: red;">Could not load schedule. Please try again later.</p>';
        });

    // Render the schedule
    function renderSchedule(scheduleData) {
        scheduleContainer.innerHTML = ''; // Clear existing content

        scheduleData.forEach(item => {
            const itemDiv = document.createElement('div');
            itemDiv.classList.add('schedule-item');

            if (item.type === 'talk') {
                itemDiv.innerHTML = `
                    <span class="time">${item.time}</span>
                    <h2>${item.title}</h2>
                    <p class="speakers">By: ${item.speakers.join(', ')}</p>
                    <p>${item.description}</p>
                    <div class="category-tags">
                        ${item.category.map(cat => `<span class="tag">${cat}</span>`).join('')}
                    </div>
                `;
                // Add data attribute for searching
                itemDiv.dataset.categories = item.category.join(',').toLowerCase();
            } else { // break or lunch
                itemDiv.classList.add('break');
                itemDiv.innerHTML = `
                    <span class="time">${item.time}</span>
                    <h2>${item.title}</h2>
                `;
            }
            scheduleContainer.appendChild(itemDiv);
        });
    }

    // Filter talks based on search input
    searchInput.addEventListener('input', (e) => {
        const searchTerm = e.target.value.toLowerCase().trim();
        const scheduleItems = scheduleContainer.querySelectorAll('.schedule-item');

        scheduleItems.forEach(item => {
            // Ignore breaks for filtering
            if (item.classList.contains('break')) return;

            const categories = item.dataset.categories;
            if (categories.includes(searchTerm)) {
                item.classList.remove('hidden');
            } else {
                item.classList.add('hidden');
            }
        });
    });
});
