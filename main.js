/* =====================================================
   CARIBE TELECOM MX — main.js
   Contiene: menú móvil, Canvas API (topología de red),
   Forms API (validación) y Web Storage (localStorage)
   ===================================================== */

document.addEventListener('DOMContentLoaded', () => {

  /* ---------- MENÚ MÓVIL (evento DOM básico) ---------- */
  const navToggle = document.getElementById('navToggle');
  const navMenu = document.getElementById('navMenu');

  navToggle.addEventListener('click', () => {
    const isOpen = navMenu.classList.toggle('open');
    navToggle.setAttribute('aria-expanded', isOpen);
  });

  navMenu.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      navMenu.classList.remove('open');
      navToggle.setAttribute('aria-expanded', 'false');
    });
  });

  /* ---------- SIMULADOR DE UPTIME (pequeño detalle interactivo) ---------- */
  const signalValue = document.getElementById('signalValue');
  if (signalValue) {
    setInterval(() => {
      const base = 97 + Math.random() * 2.9;
      signalValue.textContent = base.toFixed(1);
    }, 3000);
  }

  /* =====================================================
     CANVAS API — Topología de red interactiva
     ===================================================== */
  const canvas = document.getElementById('networkCanvas');
  const ctx = canvas.getContext('2d');
  const nodeCountEl = document.getElementById('nodeCount');
  let nodes = [];

  function resizeCanvas() {
    // Mantiene resolución interna fija (900x420) pero ajusta el CSS,
    // así que solo redibujamos, no reescalamos coordenadas.
    drawNetwork();
  }

  function drawNetwork() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // líneas de conexión entre nodos consecutivos
    ctx.strokeStyle = '#2fe0c0';
    ctx.lineWidth = 2;
    ctx.setLineDash([6, 6]);
    for (let i = 0; i < nodes.length - 1; i++) {
      ctx.beginPath();
      ctx.moveTo(nodes[i].x, nodes[i].y);
      ctx.lineTo(nodes[i + 1].x, nodes[i + 1].y);
      ctx.stroke();
    }
    ctx.setLineDash([]);

    // nodos (sitios)
    nodes.forEach((node, i) => {
      ctx.beginPath();
      ctx.arc(node.x, node.y, 14, 0, Math.PI * 2);
      ctx.fillStyle = i === 0 ? '#ff7a5c' : '#12707a';
      ctx.fill();
      ctx.lineWidth = 3;
      ctx.strokeStyle = '#2fe0c0';
      ctx.stroke();

      ctx.fillStyle = '#f4ede1';
      ctx.font = '12px "Roboto Mono", monospace';
      ctx.textAlign = 'center';
      ctx.fillText(i === 0 ? 'HUB' : `SITIO ${i}`, node.x, node.y + 30);
    });

    nodeCountEl.textContent = nodes.length;
  }

  function getCanvasCoords(evt) {
    const rect = canvas.getBoundingClientRect();
    const scaleX = canvas.width / rect.width;
    const scaleY = canvas.height / rect.height;
    return {
      x: (evt.clientX - rect.left) * scaleX,
      y: (evt.clientY - rect.top) * scaleY
    };
  }

  canvas.addEventListener('click', (evt) => {
    const { x, y } = getCanvasCoords(evt);
    nodes.push({ x, y });
    drawNetwork();
  });

  document.getElementById('clearCanvas').addEventListener('click', () => {
    nodes = [];
    drawNetwork();
  });

  document.getElementById('randomCanvas').addEventListener('click', () => {
    nodes = [];
    const centerX = canvas.width / 2;
    const centerY = canvas.height / 2;
    const total = 6;
    for (let i = 0; i < total; i++) {
      const angle = (i / total) * Math.PI * 2;
      nodes.push({
        x: centerX + Math.cos(angle) * 160,
        y: centerY + Math.sin(angle) * 140
      });
    }
    drawNetwork();
  });

  drawNetwork();

  /* =====================================================
     FORMS API — Validación del formulario de contacto
     ===================================================== */
  const form = document.getElementById('contactForm');
  const successMsg = document.getElementById('formSuccess');

  const errorMessages = {
    nombre: 'Escribe tu nombre (mínimo 3 letras).',
    correo: 'Ingresa un correo electrónico válido.',
    telefono: 'El teléfono debe tener exactamente 10 dígitos.',
    servicio: 'Selecciona un servicio.',
    mensaje: 'Cuéntanos un poco más (mínimo 10 caracteres).'
  };

  function validateField(field) {
    const errorEl = form.querySelector(`[data-error-for="${field.name}"]`);
    if (!errorEl) return true;

    if (!field.checkValidity()) {
      errorEl.textContent = errorMessages[field.name] || 'Este campo no es válido.';
      field.setAttribute('aria-invalid', 'true');
      return false;
    } else {
      errorEl.textContent = '';
      field.removeAttribute('aria-invalid');
      return true;
    }
  }

  // Validar en tiempo real al salir de cada campo (evento DOM 'blur')
  form.querySelectorAll('input, select, textarea').forEach(field => {
    field.addEventListener('blur', () => validateField(field));
    field.addEventListener('input', () => {
      if (field.getAttribute('aria-invalid') === 'true') validateField(field);
    });
  });

  form.addEventListener('submit', (evt) => {
    evt.preventDefault();
    successMsg.textContent = '';

    let allValid = true;
    form.querySelectorAll('input, select, textarea').forEach(field => {
      if (!validateField(field)) allValid = false;
    });

    if (!allValid) {
      successMsg.style.color = '#ff7a5c';
      successMsg.textContent = 'Revisa los campos marcados en rojo antes de enviar.';
      return;
    }

    /* ---------- WEB STORAGE — guardar el mensaje en localStorage ---------- */
    const nuevoMensaje = {
      nombre: form.nombre.value.trim(),
      correo: form.correo.value.trim(),
      telefono: form.telefono.value.trim(),
      servicio: form.servicio.options[form.servicio.selectedIndex].text,
      mensaje: form.mensaje.value.trim(),
      fecha: new Date().toLocaleString('es-MX')
    };

    const mensajesGuardados = JSON.parse(localStorage.getItem('ctm_mensajes') || '[]');
    mensajesGuardados.unshift(nuevoMensaje);
    localStorage.setItem('ctm_mensajes', JSON.stringify(mensajesGuardados));

    renderMensajesGuardados();

    successMsg.style.color = '#12707a';
    successMsg.textContent = `¡Gracias, ${nuevoMensaje.nombre}! Tu mensaje quedó guardado y te contactaremos pronto.`;
    form.reset();
  });

  /* ---------- WEB STORAGE — leer y mostrar mensajes guardados ---------- */
  const messagesList = document.getElementById('messagesList');

  function renderMensajesGuardados() {
    const mensajes = JSON.parse(localStorage.getItem('ctm_mensajes') || '[]');
    messagesList.innerHTML = '';

    if (mensajes.length === 0) {
      messagesList.innerHTML = '<li class="messages-empty">Aún no hay mensajes guardados.</li>';
      return;
    }

    mensajes.forEach(m => {
      const li = document.createElement('li');
      li.innerHTML = `<strong>${m.nombre} · ${m.fecha}</strong>${m.servicio} — ${m.mensaje}`;
      messagesList.appendChild(li);
    });
  }

  document.getElementById('clearMessages').addEventListener('click', () => {
    localStorage.removeItem('ctm_mensajes');
    renderMensajesGuardados();
  });

  renderMensajesGuardados();
});
