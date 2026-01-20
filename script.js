// Default seed data
const defaultProfiles = [
    { id: 1, name: "Mr. Rao", know: "Telugu, English", want: "French", city: "Vizag", category: "languages" },
    { id: 2, name: "Priya", know: "Yoga", want: "Nutrition", city: "Hyderabad", category: "fitness" },
    { id: 3, name: "Arjun", know: "Digital Marketing", want: "Public Speaking", city: "Bangalore", category: "business" }
];

// Load from localStorage OR use defaults if empty
let saved = JSON.parse(localStorage.getItem('profiles'));
let profiles = (Array.isArray(saved) && saved.length > 0) ? saved : defaultProfiles;

// Render profiles
function displayProfiles(data) {
    const grid = document.getElementById("profileGrid");
    grid.innerHTML = "";

    data.forEach(p => {
        const card = document.createElement("div");
        card.className = `card profile ${p.category}`;
        card.innerHTML = `
            <h3>${p.name}</h3>
            <p><strong>I know:</strong> ${p.know}</p>
            <p><strong>I want:</strong> ${p.want}</p>
            <p>📍 ${p.city}</p>
            <button class="delete-btn" onclick="deleteProfile(${p.id})">Remove</button>
        `;
        grid.appendChild(card);
    });
}

// Add new profile
function addProfile(event) {
    event.preventDefault();

    const newProfile = {
        id: Date.now(),
        name: document.getElementById("name").value,
        know: document.getElementById("know").value,
        want: document.getElementById("want").value,
        city: document.getElementById("city").value,
        category: document.getElementById("category").value
    };

    profiles.push(newProfile);
    localStorage.setItem('profiles', JSON.stringify(profiles));

    displayProfiles(profiles);
    event.target.reset();
}

// Delete profile
function deleteProfile(id) {
    profiles = profiles.filter(p => p.id !== id);
    localStorage.setItem('profiles', JSON.stringify(profiles));
    displayProfiles(profiles);
}

// Filter profiles
function filterCards(category) {

    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.classList.remove('active');
        if (category === 'all' && btn.innerText === 'All') {
            btn.classList.add('active');
        } else if (btn.innerText.toLowerCase().includes(category)) {
            btn.classList.add('active');
        }
    });

    if (category === "all") {
        displayProfiles(profiles);
    } else {
        const filtered = profiles.filter(p => p.category === category);
        displayProfiles(filtered);
    }
}

// Initialize app
displayProfiles(profiles);
