document.addEventListener('DOMContentLoaded', function() {
    const passwordInput = document.getElementById('password');
    const authBtn = document.getElementById('auth-btn');
    const mainContent = document.getElementById('main-content');
    const messageInput = document.getElementById('message-input');
    const pictureInput = document.getElementById('picture-input');
    const saveBtn = document.getElementById('save-btn');
    const storedItems = document.getElementById('stored-items');

    const PASSWORD = 'earl123'; // Simple password, can be changed

    // Load stored items
    loadStoredItems();

    authBtn.addEventListener('click', function() {
        if (passwordInput.value === PASSWORD) {
            mainContent.classList.remove('hidden');
            passwordInput.style.display = 'none';
            authBtn.style.display = 'none';
        } else {
            alert('Incorrect password');
        }
    });

    saveBtn.addEventListener('click', function() {
        const message = messageInput.value.trim();
        const file = pictureInput.files[0];

        if (message || file) {
            const item = {
                id: Date.now(),
                message: message,
                picture: null,
                timestamp: new Date().toISOString()
            };

            if (file) {
                const reader = new FileReader();
                reader.onload = function(e) {
                    item.picture = e.target.result;
                    saveItem(item);
                    displayItem(item);
                    clearInputs();
                };
                reader.readAsDataURL(file);
            } else {
                saveItem(item);
                displayItem(item);
                clearInputs();
            }
        }
    });

    function saveItem(item) {
        const items = JSON.parse(localStorage.getItem('earlItems') || '[]');
        items.push(item);
        localStorage.setItem('earlItems', JSON.stringify(items));
    }

    function loadStoredItems() {
        const items = JSON.parse(localStorage.getItem('earlItems') || '[]');
        items.forEach(displayItem);
    }

    function displayItem(item) {
        const itemDiv = document.createElement('div');
        itemDiv.className = 'item';
        itemDiv.dataset.id = item.id;

        if (item.picture) {
            const img = document.createElement('img');
            img.src = item.picture;
            itemDiv.appendChild(img);
        }

        if (item.message) {
            const p = document.createElement('p');
            p.textContent = item.message;
            itemDiv.appendChild(p);
        }

        const deleteBtn = document.createElement('button');
        deleteBtn.textContent = 'Delete';
        deleteBtn.style.marginTop = '10px';
        deleteBtn.style.padding = '5px 10px';
        deleteBtn.style.background = '#e53e3e';
        deleteBtn.style.color = 'white';
        deleteBtn.style.border = 'none';
        deleteBtn.style.borderRadius = '5px';
        deleteBtn.style.cursor = 'pointer';
        deleteBtn.addEventListener('click', function() {
            deleteItem(item.id);
            itemDiv.remove();
        });
        itemDiv.appendChild(deleteBtn);

        storedItems.appendChild(itemDiv);
    }

    function deleteItem(id) {
        const items = JSON.parse(localStorage.getItem('earlItems') || '[]');
        const filteredItems = items.filter(item => item.id !== id);
        localStorage.setItem('earlItems', JSON.stringify(filteredItems));
    }

    function clearInputs() {
        messageInput.value = '';
        pictureInput.value = '';
    }
});
