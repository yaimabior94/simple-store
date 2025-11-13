document.addEventListener('submit', async function (e) {
  if (e.target && e.target.id === 'orderForm') {
    e.preventDefault();
    const form = e.target;
    const data = new URLSearchParams(new FormData(form));
    const resp = await fetch(form.action, { method: 'POST', body: data });
    const msg = document.getElementById('msg');
    if (!resp.ok) {
      const err = await resp.json().catch(()=>({message:'Request failed'}));
      msg.textContent = err.message || 'Error';
      msg.style.color = 'crimson';
      return;
    }
    const j = await resp.json();
    msg.textContent = 'Order placed! ID: ' + (j.order && j.order.id ? j.order.id : '');
    msg.style.color = 'green';
  }
});
