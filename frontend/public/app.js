// frontend/public/app.js
// Simple script to fetch /api/menu and render navigation
async function fetchMenu() {
  try {
    const res = await fetch('/api/menu');
    const data = await res.json();
    renderMenu(data);
  } catch (err) {
    console.error('Failed to fetch menu', err);
    document.getElementById('main-menu').innerText = '';
  }
}

function createMenuItem(title, items) {
  const div = document.createElement('div');
  div.style.position = 'relative';
  div.style.marginRight = '12px';
  div.style.cursor = 'pointer';

  const label = document.createElement('span');
  label.textContent = title;
  label.style.fontWeight = '600';
  label.style.color = '#0f172a';

  div.appendChild(label);

  if (items) {
    const dropdown = document.createElement('div');
    dropdown.style.position = 'absolute';
    dropdown.style.top = '36px';
    dropdown.style.left = '0';
    dropdown.style.minWidth = '260px';
    dropdown.style.background = 'white';
    dropdown.style.boxShadow = '0 8px 28px rgba(2,6,23,0.08)';
    dropdown.style.padding = '12px';
    dropdown.style.borderRadius = '8px';
    dropdown.style.display = 'none';
    dropdown.style.zIndex = '1000';

    // build submenu
    items.forEach((sub) => {
      if (sub.group) {
        const h4 = document.createElement('div');
        h4.textContent = sub.group;
        h4.style.fontWeight = '700';
        h4.style.color = '#0056ff';
        h4.style.marginTop = '6px';
        dropdown.appendChild(h4);
        sub.items.forEach((it) => {
          const a = document.createElement('a');
          a.href = it.link;
          a.textContent = '• ' + it.name;
          a.style.display = 'block';
          a.style.margin = '6px 0';
          a.style.color = '#374151';
          a.onclick = () => { if (it.link.startsWith('/')) { /* allow SPA later */ } };
          dropdown.appendChild(a);
        });
      } else {
        // flat items
        const a = document.createElement('a');
        a.href = sub.link || '#';
        a.textContent = sub.name;
        a.style.display = 'block';
        a.style.margin = '6px 0';
        dropdown.appendChild(a);
      }
    });

    div.appendChild(dropdown);
    div.onmouseenter = () => dropdown.style.display = 'block';
    div.onmouseleave = () => dropdown.style.display = 'none';
  }

  return div;
}

function renderMenu(menu) {
  const container = document.getElementById('main-menu');
  container.innerHTML = '';
  menu.forEach((section) => {
    const items = section.submenus || section.items;
    const node = createMenuItem(section.title, items);
    container.appendChild(node);
  });
}

fetchMenu();