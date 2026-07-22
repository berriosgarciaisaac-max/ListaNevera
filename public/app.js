const API_URL = '/api/items';

const form = document.getElementById('itemForm');
const itemsList = document.getElementById('itemsList');
const itemCount = document.getElementById('itemCount');
const clearCompletedBtn = document.getElementById('clearCompleted');

async function loadItems() {
  try {
    const res = await fetch(API_URL);
    const items = await res.json();
    renderItems(items);
  } catch (err) {
    console.error('Error cargando items:', err);
  }
}

function renderItems(items) {
  const pending = items.filter(i => !i.completed);
  const completed = items.filter(i => i.completed);
  const total = items.length;

  itemCount.textContent = `${total} item${total !== 1 ? 's' : ''}`;

  if (total === 0) {
    itemsList.innerHTML = `
      <div class="empty-state">
        <div class="empty-state-icon">🍽️</div>
        <p>No hay items en la lista</p>
        <p style="margin-top: 8px; font-size: 12px;">Agrega algo que haga falta</p>
      </div>
    `;
    return;
  }

  itemsList.innerHTML = [...pending, ...completed].map(item => `
    <li class="item ${item.completed ? 'completed' : ''}">
      <div class="item-content">
        <div class="item-name">${escapeHtml(item.name)}</div>
        <div class="item-meta">
          ${item.quantity ? escapeHtml(item.quantity) + ' · ' : ''}
          Agregado por ${escapeHtml(item.addedBy)}
        </div>
      </div>
      <div class="item-actions">
        <button class="btn-check" onclick="toggleItem('${item.id}')" title="${item.completed ? 'Desmarcar' : 'Marcar como comprado'}">
          ${item.completed ? '↩' : '✓'}
        </button>
        <button class="btn-delete" onclick="deleteItem('${item.id}')" title="Eliminar">
          ✕
        </button>
      </div>
    </li>
  `).join('');
}

function escapeHtml(text) {
  const div = document.createElement('div');
  div.textContent = text;
  return div.innerHTML;
}

form.addEventListener('submit', async (e) => {
  e.preventDefault();
  const name = document.getElementById('itemName').value;
  const quantity = document.getElementById('itemQuantity').value;
  const addedBy = document.getElementById('addedBy').value;

  try {
    await fetch(API_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, quantity, addedBy })
    });
    form.reset();
    document.getElementById('addedBy').value = addedBy;
    loadItems();
  } catch (err) {
    console.error('Error agregando item:', err);
  }
});

async function deleteItem(id) {
  try {
    await fetch(`${API_URL}/${id}`, { method: 'DELETE' });
    loadItems();
  } catch (err) {
    console.error('Error eliminando item:', err);
  }
}

async function toggleItem(id) {
  try {
    await fetch(`${API_URL}/${id}/toggle`, { method: 'PATCH' });
    loadItems();
  } catch (err) {
    console.error('Error actualizando item:', err);
  }
}

clearCompletedBtn.addEventListener('click', async () => {
  try {
    const res = await fetch(API_URL);
    const items = await res.json();
    const completed = items.filter(i => i.completed);
    await Promise.all(completed.map(item => deleteItem(item.id)));
  } catch (err) {
    console.error('Error limpiando completados:', err);
  }
});

loadItems();
