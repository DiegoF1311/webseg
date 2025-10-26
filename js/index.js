// Eventos iniciales
let events = [
    {
        date: "12 de Marzo de 2022",
        title: "El inicio...",
        description: "Inicia el camino de UEBFA en competitiva con los mensajes entres dos bots.",
        image: "assets/start.png",
        color: "#6366f1"
    },
    {
        date: "Septiembre de 2022",
        title: "La primer nacional...",
        description: "Los cuatro botsitos se unen por primera vez para el primer reto de una nacional, su coach confiaba",
        image: "assets/laprimera.jpeg",
        color: "#10b981"
    },
    {
        date: "Tambien en Septiembre de 2022",
        title: "La pechean duro...",
        description: "Simplemente Ice, Frio, Hielo",
        image: "assets/primerapecheada.jpeg",
        color: "#ec4899"
    },
    {
        date: "Septiembre de 2023",
        title: "La segunda nacional (Esta si era)",
        description: "Esta vez, con un botsito menos, el team iba con toda a farmearse la compe",
        image: "assets/lasegunda.jpeg",
        color: "#8b5cf6"
    },
    {
        date: "Tambien en Septiembre de 2023",
        title: "La pechean mas duro...(Esta no fue)",
        description: "Simplemente Ice, Frio, Hielo",
        image: "assets/segundapecheada.jpeg",
        color: "#f59e0b"
    },
    {
        date: "Octubre de 2024",
        title: "La TERCERA nacional (SI O SI, ESTA ERA)",
        description: "El mismo team de la segunda, llevaban en sus hombros toda la responsabilidad y la fe de la U, NO HABIA OTRA, ESTA SI TENIA QUE SER.",
        image: "assets/latercera.jpeg",
        color: "#8b5cf6"
    },
    {
        date: "Tambien en Septiembre de 2023",
        title: "La pechean aun mas duro...(Esta tampoco fue)",
        description: "Simplemente Ice, Frio, Hielo. Se aproximaba el triste retiro oficial de UEBFA",
        image: "assets/tercerapecheada.jpeg",
        color: "#6366f1"
    },
    {
        date: "18 de Octubre de 2025",
        title: "La CUARTAAAA nacional (EL RETIRO OFICIAL DE UEBFA)",
        description: "El primer equipo con el que UEBFA fue a una nacional se volvia a reunir, cero presion, iban por diversion e iban a anunciar su retiro.",
        image: "assets/lacuarta.jpeg",
        color: "#10b981"
    },
    {
        date: "18 de Octubre de 2025 a las 5:30 pm",
        title: "El Coach perdia toda la fe en la clasificación...",
        description: "Sin nada de fe y confianza el Coach le informaba a todo el grupo de competitiva que se habia vuelto a fracasar. EL SILENCIO INVADIO TODAS LAS CALLES DE BOGOTÁ.",
        image: "assets/sinfe.jpeg",
        color: "#ec4899"
    },
    {
        date: "18 de Octubre de 2025 a las 5:50 pm",
        title: "El Coach lo tweetea",
        description: "Se daba por sentado que UEBFA se retiraba sin lograr nada despues de cuatro años, el Coach estaba totalmete decepcionado de su equipo, sin desmeritarlos decia que habian equipos mejores.",
        image: "assets/lotweetea.jpeg",
        color: "#8b5cf6"
    },
    {
        date: "18 de Octubre de 2023",
        title: "SIMPLEMENTE AURA",
        description: "UEBFA ante la desconfianza de su Coach y la incertidumbre de los demas SACABAN EL TERCER EJERCICIO Y CLASIFICABAN A LA REGIONAL. Callando boquitas como siempre, UEBFA aun no se retira y seguiran haciendo historia... Continuara?",
        image: "assets/aura.jpeg",
        color: "#f59e0b"
    },
];

// Crear partículas de fondo
function createParticles() {
    const particles = document.getElementById('particles');
    const particleCount = 50;
    
    for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        particle.style.left = Math.random() * 100 + '%';
        particle.style.animationDelay = Math.random() * 20 + 's';
        particle.style.animationDuration = (15 + Math.random() * 10) + 's';
        particles.appendChild(particle);
    }
}

// Renderizar timeline
function renderTimeline() {
    const timeline = document.getElementById('timeline');
    timeline.innerHTML = '';
    
    events.forEach((event, index) => {
        const item = document.createElement('div');
        item.className = 'timeline-item';
        item.setAttribute('data-index', index);
        
        const imageHtml = event.image 
            ? `<div class="event-image-container">
                   <img src="${event.image}" alt="${event.title}" class="event-image" onerror="this.parentElement.style.display='none'">
                   <div class="image-overlay"></div>
               </div>`
            : '';
        
        item.innerHTML = `
            <div class="event-marker" style="--event-color: ${event.color}"></div>
            <div class="event-card" style="--event-color: ${event.color}">
                ${imageHtml}
                <div class="event-content">
                    <span class="event-date">${event.date}</span>
                    <h3 class="event-title">${event.title}</h3>
                    <p class="event-description">${event.description}</p>
                </div>
            </div>
        `;
        
        timeline.appendChild(item);
    });
    
    // Observar elementos para animaciones
    observeTimelineItems();
}

// Intersection Observer para animaciones al scroll
function observeTimelineItems() {
    const options = {
        threshold: 0.2,
        rootMargin: '0px 0px -100px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, options);
    
    document.querySelectorAll('.timeline-item').forEach(item => {
        observer.observe(item);
    });
}

// Actualizar progreso de scroll
function updateScrollProgress() {
    const scrollIndicator = document.querySelector('.scroll-indicator');
    const windowHeight = window.innerHeight;
    const documentHeight = document.documentElement.scrollHeight;
    const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
    const scrollPercent = (scrollTop / (documentHeight - windowHeight)) * 100;
    
    // Actualizar barra de progreso del header
    document.documentElement.style.setProperty('--scroll-progress', scrollPercent + '%');
    
    // Actualizar línea de timeline
    const timelineProgress = document.getElementById('timelineProgress');
    if (timelineProgress) {
        timelineProgress.style.height = scrollPercent + '%';
    }
    
    // Ocultar indicador de scroll después de scrollear
    if (scrollTop > 100 && scrollIndicator) {
        scrollIndicator.style.opacity = '0';
        scrollIndicator.style.pointerEvents = 'none';
    } else if (scrollIndicator) {
        scrollIndicator.style.opacity = '1';
        scrollIndicator.style.pointerEvents = 'auto';
    }
}

// Abrir modal
function addEvent() {
    const modal = document.getElementById('modal');
    modal.style.display = 'block';
    document.body.style.overflow = 'hidden';
}

// Cerrar modal
function closeModal() {
    const modal = document.getElementById('modal');
    modal.style.display = 'none';
    document.body.style.overflow = 'auto';
    document.getElementById('eventForm').reset();
}

// Enviar formulario
function submitEvent(e) {
    e.preventDefault();
    
    const newEvent = {
        date: document.getElementById('eventDate').value,
        title: document.getElementById('eventTitle').value,
        description: document.getElementById('eventDescription').value,
        image: document.getElementById('eventImage').value,
        color: document.getElementById('eventColor').value
    };
    
    events.push(newEvent);
    renderTimeline();
    closeModal();
    
    // Animación de éxito
    showNotification('✓ Evento creado exitosamente');
    
    // Scroll suave al nuevo evento
    setTimeout(() => {
        const newItem = document.querySelector('.timeline-item:last-child');
        if (newItem) {
            newItem.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
    }, 100);
}

// Notificación
function showNotification(message) {
    const notification = document.createElement('div');
    notification.textContent = message;
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 40px;
        background: linear-gradient(135deg, #10b981, #059669);
        color: white;
        padding: 16px 24px;
        border-radius: 12px;
        font-weight: 600;
        box-shadow: 0 10px 40px rgba(16, 185, 129, 0.3);
        z-index: 10000;
        animation: slideInRight 0.4s ease, slideOutRight 0.4s ease 2.6s;
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.remove();
    }, 3000);
}

// Restablecer timeline
function resetTimeline() {
    if (confirm('¿Deseas restablecer la línea de tiempo a los eventos originales?')) {
        events = [
            {
                date: "12 de Marzo de 2022",
                title: "El inicio...",
                description: "Inicia el camino de UEBFA en competitiva con los mensajes entres dos bots.",
                image: "assets/start.png",
                color: "#6366f1"
            },
            {
                date: "Septiembre de 2022",
                title: "La primer nacional...",
                description: "Los cuatro botsitos se unen por primera vez para el primer reto de una nacional, su coach confiaba",
                image: "assets/laprimera.jpeg",
                color: "#10b981"
            },
            {
                date: "Tambien en Septiembre de 2022",
                title: "La pechean duro...",
                description: "Simplemente Ice, Frio, Hielo",
                image: "assets/primerapecheada.jpeg",
                color: "#ec4899"
            },
            {
                date: "Septiembre de 2023",
                title: "La segunda nacional (Esta si era)",
                description: "Esta vez, con un botsito menos, el team iba con toda a farmearse la compe",
                image: "assets/lasegunda.jpeg",
                color: "#8b5cf6"
            },
            {
                date: "Tambien en Septiembre de 2023",
                title: "La pechean mas duro...(Esta no fue)",
                description: "Simplemente Ice, Frio, Hielo",
                image: "assets/segundapecheada.jpeg",
                color: "#f59e0b"
            },
            {
                date: "Octubre de 2024",
                title: "La TERCERA nacional (SI O SI, ESTA ERA)",
                description: "El mismo team de la segunda, llevaban en sus hombros toda la responsabilidad y la fe de la U, NO HABIA OTRA, ESTA SI TENIA QUE SER.",
                image: "assets/latercera.jpeg",
                color: "#8b5cf6"
            },
            {
                date: "Tambien en Septiembre de 2023",
                title: "La pechean aun mas duro...(Esta tampoco fue)",
                description: "Simplemente Ice, Frio, Hielo. Se aproximaba el triste retiro oficial de UEBFA",
                image: "assets/tercerapecheada.jpeg",
                color: "#6366f1"
            },
            {
                date: "18 de Octubre de 2025",
                title: "La CUARTAAAA nacional (EL RETIRO OFICIAL DE UEBFA)",
                description: "El primer equipo con el que UEBFA fue a una nacional se volvia a reunir, cero presion, iban por diversion e iban a anunciar su retiro.",
                image: "assets/lacuarta.jpeg",
                color: "#10b981"
            },
            {
                date: "18 de Octubre de 2025 a las 5:30 pm",
                title: "El Coach perdia toda la fe en la clasificación...",
                description: "Sin nada de fe y confianza el Coach le informaba a todo el grupo de competitiva que se habia vuelto a fracasar. EL SILENCIO INVADIO TODAS LAS CALLES DE BOGOTÁ.",
                image: "assets/sinfe.jpeg",
                color: "#ec4899"
            },
            {
                date: "18 de Octubre de 2025 a las 5:50 pm",
                title: "El Coach lo tweetea",
                description: "Se daba por sentado que UEBFA se retiraba sin lograr nada despues de cuatro años, el Coach estaba totalmete decepcionado de su equipo, sin desmeritarlos decia que habian equipos mejores.",
                image: "assets/lotweetea.jpeg",
                color: "#8b5cf6"
            },
            {
                date: "18 de Octubre de 2023",
                title: "SIMPLEMENTE AURA",
                description: "UEBFA ante la desconfianza de su Coach y la incertidumbre de los demas SACABAN EL TERCER EJERCICIO Y CLASIFICABAN A LA REGIONAL. Callando boquitas como siempre, UEBFA aun no se retira y seguiran haciendo historia... Continuara?",
                image: "assets/aura.jpeg",
                color: "#f59e0b"
            },
        ];
        renderTimeline();
        window.scrollTo({ top: 0, behavior: 'smooth' });
        showNotification('↺ Timeline restablecida');
    }
}

// Cerrar modal con ESC
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        closeModal();
    }
});

// Agregar animaciones CSS dinámicas
const style = document.createElement('style');
style.textContent = `
    @keyframes slideInRight {
        from {
            transform: translateX(400px);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOutRight {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(400px);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// Event listeners
window.addEventListener('scroll', updateScrollProgress);
window.addEventListener('load', () => {
    createParticles();
    renderTimeline();
    updateScrollProgress();
});

// Smooth scroll al inicio
window.addEventListener('load', () => {
    window.scrollTo(0, 0);
});