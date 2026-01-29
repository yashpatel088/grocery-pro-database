// Customer Functions - Grocery List, Expense Tracker, Meal Planner

// Grocery List Management
function loadGroceryList() {
    if (!currentUser) return;
    
    const groceryItems = JSON.parse(localStorage.getItem(`groceryList_${currentUser.id}`) || '[]');
    const container = document.getElementById('groceryListContainer');
    
    if (container) {
        if (groceryItems.length === 0) {
            container.innerHTML = '<p class="empty-state">Your grocery list is empty. Click "Add Item" to get started!</p>';
            return;
        }
        
        container.innerHTML = groceryItems.map(item => `
            <div class="grocery-item ${item.completed ? 'completed' : ''}">
                <div class="item-info">
                    <h4>${item.name} ${item.urgent ? '<span class="badge badge-danger">Urgent</span>' : ''}</h4>
                    <p>
                        <span><strong>Qty:</strong> ${item.quantity}</span>
                        <span> | <strong>Category:</strong> <span class="badge badge-primary">${item.category}</span></span>
                        ${item.brand ? `<span> | <strong>Brand:</strong> ${item.brand}</span>` : ''}
                        ${typeof item.price === 'number' && !isNaN(item.price) ? `<span> | <strong>₹</strong> ${item.price.toFixed(2)}</span>` : ''}
                        ${item.priority ? ` | <span class="badge ${item.priority === 'high' ? 'badge-danger' : item.priority === 'low' ? 'badge-secondary' : 'badge-success'}">${item.priority}</span>` : ''}
                    </p>
                    ${item.notes ? `<p class="text-muted">${item.notes}</p>` : ''}
                </div>
                <div class="item-actions">
                    <button class="btn btn-sm ${item.completed ? 'btn-secondary' : 'btn-success'}" 
                            onclick="toggleGroceryItem('${item.id}')">
                        <i class="fas ${item.completed ? 'fa-undo' : 'fa-check'}"></i>
                        ${item.completed ? 'Undo' : 'Done'}
                    </button>
                    <button class="btn btn-sm btn-primary" onclick="editGroceryItem('${item.id}')">
                        <i class="fas fa-edit"></i>
                    </button>
                    <button class="btn btn-sm btn-danger" onclick="deleteGroceryItem('${item.id}')">
                        <i class="fas fa-trash"></i>
                    </button>
                </div>
            </div>
        `).join('');
    }
}

function showAddItemModal() {
    if (!currentUser) {
        alert('Please login to manage your grocery list!');
        return;
    }
    
    const modal = document.getElementById('addItemModal');
    if (modal) {
        modal.style.display = 'flex';
        
        // Clear form
        document.getElementById('itemName').value = '';
        document.getElementById('itemQuantity').value = '';
        document.getElementById('itemCategory').value = '';
        const brandEl = document.getElementById('itemBrand');
        const priceEl = document.getElementById('itemPrice');
        const priorityEl = document.getElementById('itemPriority');
        const notesEl = document.getElementById('itemNotes');
        const urgentEl = document.getElementById('itemUrgent');
        if (brandEl) brandEl.value = '';
        if (priceEl) priceEl.value = '';
        if (priorityEl) priorityEl.value = 'medium';
        if (notesEl) notesEl.value = '';
        if (urgentEl) urgentEl.checked = false;
    }
}

function addGroceryItem(name, quantity, category) {
    if (!currentUser) return;
    
    const groceryItems = JSON.parse(localStorage.getItem(`groceryList_${currentUser.id}`) || '[]');
    // Support both legacy signature and new object payload
    let newItem;
    if (typeof name === 'object' && name !== null) {
        const payload = name;
        newItem = {
            id: 'item_' + Date.now(),
            name: payload.name,
            quantity: payload.quantity,
            category: payload.category,
            brand: payload.brand || '',
            price: typeof payload.price === 'number' ? payload.price : (payload.price ? parseFloat(payload.price) : undefined),
            priority: payload.priority || 'medium',
            notes: payload.notes || '',
            urgent: !!payload.urgent,
            completed: false,
            addedAt: new Date().toISOString()
        };
    } else {
        newItem = {
            id: 'item_' + Date.now(),
            name: name,
            quantity: quantity,
            category: category,
            completed: false,
            addedAt: new Date().toISOString()
        };
    }
    
    groceryItems.push(newItem);
    localStorage.setItem(`groceryList_${currentUser.id}`, JSON.stringify(groceryItems));
    
    loadGroceryList();
}

function toggleGroceryItem(itemId) {
    if (!currentUser) return;
    
    const groceryItems = JSON.parse(localStorage.getItem(`groceryList_${currentUser.id}`) || '[]');
    const itemIndex = groceryItems.findIndex(item => item.id === itemId);
    
    if (itemIndex !== -1) {
        groceryItems[itemIndex].completed = !groceryItems[itemIndex].completed;
        localStorage.setItem(`groceryList_${currentUser.id}`, JSON.stringify(groceryItems));
        loadGroceryList();
        
        // Update expense tracker if item is marked as done
        if (groceryItems[itemIndex].completed) {
            updateExpenseFromGrocery(groceryItems[itemIndex]);
        }
    }
}

function editGroceryItem(itemId) {
    if (!currentUser) return;
    
    const groceryItems = JSON.parse(localStorage.getItem(`groceryList_${currentUser.id}`) || '[]');
    const item = groceryItems.find(item => item.id === itemId);
    
    if (item) {
        const newName = prompt('Edit item name:', item.name);
        const newQuantity = prompt('Edit quantity:', item.quantity);
        
        if (newName && newQuantity) {
            item.name = newName;
            item.quantity = newQuantity;
            localStorage.setItem(`groceryList_${currentUser.id}`, JSON.stringify(groceryItems));
            loadGroceryList();
        }
    }
}

function deleteGroceryItem(itemId) {
    if (!currentUser) return;
    
    if (confirm('Are you sure you want to delete this item?')) {
        const groceryItems = JSON.parse(localStorage.getItem(`groceryList_${currentUser.id}`) || '[]');
        const filteredItems = groceryItems.filter(item => item.id !== itemId);
        localStorage.setItem(`groceryList_${currentUser.id}`, JSON.stringify(filteredItems));
        loadGroceryList();
    }
}

// Expense Tracker Management
function loadExpenseTracker() {
    if (!currentUser) return;
    
    const expenseData = JSON.parse(localStorage.getItem(`expenses_${currentUser.id}`) || '{}');
    const budget = expenseData.monthlyBudget || 0;
    const spent = expenseData.totalSpent || 0;
    const remaining = budget - spent;
    
    // Update display
    document.getElementById('budgetAmount').textContent = `₹${budget}`;
    document.getElementById('spentAmount').textContent = spent.toFixed(2);
    document.getElementById('remainingAmount').textContent = remaining.toFixed(2);
    
    // Update progress bar
    const progressFill = document.getElementById('progressFill');
    if (progressFill && budget > 0) {
        const percentage = Math.min((spent / budget) * 100, 100);
        progressFill.style.width = `${percentage}%`;
        
        // Change color based on spending
        if (percentage > 90) {
            progressFill.style.background = 'var(--danger-color)';
        } else if (percentage > 70) {
            progressFill.style.background = 'var(--warning-color)';
        } else {
            progressFill.style.background = 'var(--gradient-success)';
        }
    }
}

function setBudget() {
    if (!currentUser) {
        alert('Please login to set your budget!');
        return;
    }
    
    const currentBudget = JSON.parse(localStorage.getItem(`expenses_${currentUser.id}`) || '{}').monthlyBudget || 0;
    const newBudget = prompt(`Set your monthly grocery budget (₹):`, currentBudget);
    
    if (newBudget && !isNaN(newBudget) && parseFloat(newBudget) > 0) {
        const expenseData = JSON.parse(localStorage.getItem(`expenses_${currentUser.id}`) || '{}');
        expenseData.monthlyBudget = parseFloat(newBudget);
        localStorage.setItem(`expenses_${currentUser.id}`, JSON.stringify(expenseData));
        loadExpenseTracker();
    } else if (newBudget !== null) {
        alert('Please enter a valid budget amount!');
    }
}

function updateExpenseFromGrocery(item) {
    if (!currentUser) return;
    
    // Use expected price if provided; otherwise estimate from category
    const categoryPrices = {
        'fruits': 80,
        'vegetables': 40,
        'dairy': 60,
        'grains': 50,
        'meat': 200,
        'other': 30
    };
    
    let totalCost;
    if (typeof item.price === 'number' && !isNaN(item.price)) {
        totalCost = item.price;
    } else {
        const estimatedPrice = categoryPrices[item.category] || 30;
        const quantity = parseFloat((item.quantity || '').replace(/[^0-9.]/g, '')) || 1;
        totalCost = estimatedPrice * quantity;
    }
    
    const expenseData = JSON.parse(localStorage.getItem(`expenses_${currentUser.id}`) || '{}');
    expenseData.totalSpent = (expenseData.totalSpent || 0) + totalCost;
    
    // Add to expense history
    if (!expenseData.history) expenseData.history = [];
    expenseData.history.push({
        item: item.name,
        quantity: item.quantity,
        cost: totalCost,
        date: new Date().toISOString()
    });
    
    localStorage.setItem(`expenses_${currentUser.id}`, JSON.stringify(expenseData));
    loadExpenseTracker();
}

// Meal Planner Management
function loadMealPlanner() {
    if (!currentUser) return;
    
    const mealPlan = JSON.parse(localStorage.getItem(`mealPlan_${currentUser.id}`) || '{}');
    const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
    
    const mealGrid = document.getElementById('mealGrid');
    if (mealGrid) {
        mealGrid.innerHTML = days.map(day => `
            <div class="meal-day">
                <h4>${day}</h4>
                <div class="meal-slots">
                    <label>Breakfast:</label>
                    <input type="text" class="meal-input" 
                           value="${mealPlan[day]?.breakfast || ''}" 
                           onchange="updateMeal('${day}', 'breakfast', this.value)"
                           placeholder="Enter breakfast meal">
                    
                    <label>Lunch:</label>
                    <input type="text" class="meal-input" 
                           value="${mealPlan[day]?.lunch || ''}" 
                           onchange="updateMeal('${day}', 'lunch', this.value)"
                           placeholder="Enter lunch meal">
                    
                    <label>Dinner:</label>
                    <input type="text" class="meal-input" 
                           value="${mealPlan[day]?.dinner || ''}" 
                           onchange="updateMeal('${day}', 'dinner', this.value)"
                           placeholder="Enter dinner meal">
                </div>
            </div>
        `).join('');
    }
}

function updateMeal(day, mealType, value) {
    if (!currentUser) return;
    
    const mealPlan = JSON.parse(localStorage.getItem(`mealPlan_${currentUser.id}`) || '{}');
    
    if (!mealPlan[day]) {
        mealPlan[day] = {};
    }
    
    mealPlan[day][mealType] = value;
    localStorage.setItem(`mealPlan_${currentUser.id}`, JSON.stringify(mealPlan));
}

// Form Handlers
document.addEventListener('DOMContentLoaded', function() {
    // Add Item Form Handler
    const addItemForm = document.getElementById('addItemForm');
    if (addItemForm) {
        addItemForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const name = document.getElementById('itemName').value;
            const quantity = document.getElementById('itemQuantity').value;
            const category = document.getElementById('itemCategory').value;
            const brand = (document.getElementById('itemBrand')?.value || '').trim();
            const priceVal = document.getElementById('itemPrice')?.value;
            const price = priceVal ? parseFloat(priceVal) : undefined;
            const priority = document.getElementById('itemPriority')?.value || 'medium';
            const notes = (document.getElementById('itemNotes')?.value || '').trim();
            const urgent = !!document.getElementById('itemUrgent')?.checked;
            
            if (name && quantity && category) {
                addGroceryItem({ name, quantity, category, brand, price, priority, notes, urgent });
                closeModal('addItemModal');
                // Reset form after submit
                addItemForm.reset();
            }
        });
    }
});

// Quick Add Functions for Demo
function addSampleGroceryItems() {
    if (!currentUser) {
        alert('Please login first!');
        return;
    }
    
    const sampleItems = [
        { name: 'Tomatoes', quantity: '2 kg', category: 'vegetables' },
        { name: 'Milk', quantity: '2 liters', category: 'dairy' },
        { name: 'Bread', quantity: '2 loaves', category: 'other' },
        { name: 'Apples', quantity: '1 kg', category: 'fruits' },
        { name: 'Rice', quantity: '5 kg', category: 'grains' }
    ];
    
    sampleItems.forEach(item => {
        addGroceryItem(item.name, item.quantity, item.category);
    });
    
    alert('Sample grocery items added!');
}

function addSampleMealPlan() {
    if (!currentUser) {
        alert('Please login first!');
        return;
    }
    
    const sampleMealPlan = {
        'Monday': { breakfast: 'Oatmeal with fruits', lunch: 'Vegetable curry with rice', dinner: 'Grilled chicken with salad' },
        'Tuesday': { breakfast: 'Toast with eggs', lunch: 'Dal with roti', dinner: 'Fish curry with rice' },
        'Wednesday': { breakfast: 'Smoothie bowl', lunch: 'Pasta with vegetables', dinner: 'Stir-fried vegetables' },
        'Thursday': { breakfast: 'Pancakes', lunch: 'Chicken biryani', dinner: 'Soup with bread' },
        'Friday': { breakfast: 'Cereal with milk', lunch: 'Fried rice', dinner: 'Pizza' },
        'Saturday': { breakfast: 'French toast', lunch: 'Burger with fries', dinner: 'Grilled fish' },
        'Sunday': { breakfast: 'Breakfast burrito', lunch: 'Roast chicken', dinner: 'Pasta with sauce' }
    };
    
    localStorage.setItem(`mealPlan_${currentUser.id}`, JSON.stringify(sampleMealPlan));
    loadMealPlanner();
    alert('Sample meal plan added!');
}

// Export functions to global scope
window.loadGroceryList = loadGroceryList;
window.showAddItemModal = showAddItemModal;
window.addGroceryItem = addGroceryItem;
window.toggleGroceryItem = toggleGroceryItem;
window.editGroceryItem = editGroceryItem;
window.deleteGroceryItem = deleteGroceryItem;
window.loadExpenseTracker = loadExpenseTracker;
window.setBudget = setBudget;
window.updateExpenseFromGrocery = updateExpenseFromGrocery;
window.loadMealPlanner = loadMealPlanner;
window.updateMeal = updateMeal;
window.addSampleGroceryItems = addSampleGroceryItems;
window.addSampleMealPlan = addSampleMealPlan;
