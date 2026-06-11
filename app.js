// ==========================================
// CONFIGURACIÓN DEL NEGOCIO
// ==========================================

// Número de WhatsApp Business del negocio (actualizado por el usuario)
const WHATSAPP_NUMBER = "5493704269187"; 

// Precios unitarios de los productos (ARS)
const PRICES = {
    mila: 4000,
    miga: 2000,
    coca: 1500
};

// ==========================================
// ESTADO DE LA APLICACIÓN (CARRITO)
// ==========================================
let orderState = {
    mila: 2,           // Cantidad inicial milanesa
    milaType: "Carne", // 'Carne' o 'Pollo'
    miga: 0,           // Cantidad inicial miga
    coca: 1            // Cantidad inicial Coca-Cola Chica
};

// ==========================================
// ELEMENTOS DEL DOM
// ==========================================
// Milanesa
const btnMilaMinus = document.getElementById("mila-minus");
const btnMilaPlus = document.getElementById("mila-plus");
const valMila = document.getElementById("qty-mila");
const btnMilaCarne = document.getElementById("mila-type-carne");
const btnMilaPollo = document.getElementById("mila-type-pollo");

// Miga
const btnMigaMinus = document.getElementById("miga-minus");
const btnMigaPlus = document.getElementById("miga-plus");
const valMiga = document.getElementById("qty-miga");

// Coca-Cola Chica
const btnCocaMinus = document.getElementById("coca-minus");
const btnCocaPlus = document.getElementById("coca-plus");
const valCoca = document.getElementById("qty-coca");

// Checkout / Resumen
const checkoutList = document.getElementById("checkout-list");
const checkoutTotal = document.getElementById("checkout-total");
const whatsappCheckoutBtn = document.getElementById("whatsapp-checkout-btn");

// Stock (Urgencia) — Milanesa
const liveStockMilaEl = document.getElementById("live-stock-mila");
const stockBarMila = document.getElementById("stock-bar-mila");

// Stock (Urgencia) — Miga
const liveStockMigaEl = document.getElementById("live-stock-miga");
const stockBarMiga = document.getElementById("stock-bar-miga");

// ==========================================
// FUNCIONES Y LÓGICA
// ==========================================

// Formatear número a miles (ej: 12000 -> 12.000)
function formatCurrency(number) {
    return new Intl.NumberFormat('es-AR').format(number);
}

// Actualiza la calculadora completa y el resumen del pedido
function updateCalculator() {
    // 1. Calcular totales parciales y total general
    const totalMila = orderState.mila * PRICES.mila;
    const totalMiga = orderState.miga * PRICES.miga;
    const totalCoca = orderState.coca * PRICES.coca;
    const totalAmount = totalMila + totalMiga + totalCoca;
    const totalQty = orderState.mila + orderState.miga + orderState.coca;

    // 2. Actualizar contadores en pantalla
    valMila.textContent = orderState.mila;
    valMiga.textContent = orderState.miga;
    valCoca.textContent = orderState.coca;

    // 3. Habilitar/Deshabilitar botones de steppers (Límites de 0 a 30)
    btnMilaMinus.disabled = orderState.mila <= 0;
    btnMilaPlus.disabled = orderState.mila >= 30;

    btnMigaMinus.disabled = orderState.miga <= 0;
    btnMigaPlus.disabled = orderState.miga >= 30;

    btnCocaMinus.disabled = orderState.coca <= 0;
    btnCocaPlus.disabled = orderState.coca >= 30;

    // 4. Sincronizar selección de variedad de Milanesa (Carne / Pollo)
    if (orderState.milaType === "Carne") {
        btnMilaCarne.classList.add("active");
        btnMilaPollo.classList.remove("active");
    } else {
        btnMilaCarne.classList.remove("active");
        btnMilaPollo.classList.add("active");
    }

    // 5. Renderizar lista detallada en el Resumen
    checkoutList.innerHTML = "";
    
    if (totalQty === 0) {
        checkoutList.innerHTML = `<div class="checkout-empty-msg">Tu pedido está vacío. ¡Agregá algún sánguche o bebida arriba!</div>`;
    } else {
        if (orderState.mila > 0) {
            checkoutList.innerHTML += `
                <div class="checkout-item-row">
                    <span class="checkout-item-name">${orderState.mila}x Sánguche de Milanesa (${orderState.milaType})</span>
                    <span class="checkout-item-price">$${formatCurrency(totalMila)} ARS</span>
                </div>
            `;
        }
        if (orderState.miga > 0) {
            checkoutList.innerHTML += `
                <div class="checkout-item-row">
                    <span class="checkout-item-name">${orderState.miga}x Sánguche de Miga</span>
                    <span class="checkout-item-price">$${formatCurrency(totalMiga)} ARS</span>
                </div>
            `;
        }
        if (orderState.coca > 0) {
            checkoutList.innerHTML += `
                <div class="checkout-item-row">
                    <span class="checkout-item-name">${orderState.coca}x Coca-Cola Chica</span>
                    <span class="checkout-item-price">$${formatCurrency(totalCoca)} ARS</span>
                </div>
            `;
        }
    }

    // 6. Actualizar precio total final en la tarjeta
    checkoutTotal.innerHTML = `$${formatCurrency(totalAmount)} <span class="currency-label">ARS</span>`;

    // 7. Configurar enlace y estado del botón de WhatsApp
    if (totalQty === 0) {
        whatsappCheckoutBtn.classList.add("disabled");
        whatsappCheckoutBtn.removeAttribute("href");
        whatsappCheckoutBtn.innerHTML = `
            <svg class="btn-icon" viewBox="0 0 24 24" fill="currentColor">
                <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397.01 12.008.01c3.202.001 6.212 1.246 8.477 3.513 2.262 2.268 3.507 5.28 3.505 8.484-.004 6.657-5.34 11.997-11.953 11.997-2.005-.001-3.973-.502-5.73-1.45L0 24zm6.59-4.846c1.6.95 3.188 1.449 4.825 1.451 5.436 0 9.86-4.37 9.864-9.799.002-2.63-1.023-5.101-2.885-6.965C16.59 1.977 14.113.953 11.488.953c-5.43 0-9.85 4.37-9.854 9.798-.002 1.973.518 3.9 1.5 5.62l-.982 3.585 3.693-.956zm11.458-7.71c-.265-.13-1.564-.77-1.805-.857-.242-.088-.419-.13-.596.13-.177.265-.685.857-.839 1.034-.155.177-.308.2-.573.07-.265-.13-1.12-.412-2.133-1.31-.787-.7-1.318-1.566-1.472-1.832-.155-.266-.016-.409.117-.541.12-.12.265-.31.398-.464.133-.155.177-.265.265-.443.088-.177.044-.332-.022-.464-.066-.13-.596-1.436-.816-1.967-.215-.518-.432-.447-.596-.456-.155-.008-.332-.01-.508-.01-.177 0-.464.066-.707.332-.243.265-.928.907-.928 2.21 0 1.302.95 2.56 1.08 2.738.133.177 1.87 2.854 4.53 4.002.633.273 1.127.436 1.512.559.635.2 1.213.171 1.67.102.51-.078 1.564-.638 1.785-1.257.221-.619.221-1.15.155-1.257-.067-.107-.243-.177-.508-.308z"/>
            </svg>
            Agregá productos para pedir
        `;
    } else {
        whatsappCheckoutBtn.classList.remove("disabled");
        
        // Redactar mensaje de WhatsApp
        let messageText = "Hola Amin! Quiero hacer un pedido:\n";
        
        if (orderState.mila > 0) {
            messageText += `• ${orderState.mila} Sánguche${orderState.mila > 1 ? 's' : ''} de Milanesa de ${orderState.milaType} ($${formatCurrency(totalMila)} ARS)\n`;
        }
        if (orderState.miga > 0) {
            messageText += `• ${orderState.miga} Sánguche${orderState.miga > 1 ? 's' : ''} de Miga ($${formatCurrency(totalMiga)} ARS)\n`;
        }
        if (orderState.coca > 0) {
            messageText += `• ${orderState.coca} Coca-Cola Chica${orderState.coca > 1 ? 's' : ''} ($${formatCurrency(totalCoca)} ARS)\n`;
        }
        
        messageText += `\nTotal a abonar: $${formatCurrency(totalAmount)} ARS. ¿Están listos para retirar?`;
        
        const encodedMessage = encodeURIComponent(messageText);
        whatsappCheckoutBtn.href = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodedMessage}`;
        
        whatsappCheckoutBtn.innerHTML = `
            <svg class="btn-icon" viewBox="0 0 24 24" fill="currentColor">
                <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397.01 12.008.01c3.202.001 6.212 1.246 8.477 3.513 2.262 2.268 3.507 5.28 3.505 8.484-.004 6.657-5.34 11.997-11.953 11.997-2.005-.001-3.973-.502-5.73-1.45L0 24zm6.59-4.846c1.6.95 3.188 1.449 4.825 1.451 5.436 0 9.86-4.37 9.864-9.799.002-2.63-1.023-5.101-2.885-6.965C16.59 1.977 14.113.953 11.488.953c-5.43 0-9.85 4.37-9.854 9.798-.002 1.973.518 3.9 1.5 5.62l-.982 3.585 3.693-.956zm11.458-7.71c-.265-.13-1.564-.77-1.805-.857-.242-.088-.419-.13-.596.13-.177.265-.685.857-.839 1.034-.155.177-.308.2-.573.07-.265-.13-1.12-.412-2.133-1.31-.787-.7-1.318-1.566-1.472-1.832-.155-.266-.016-.409.117-.541.12-.12.265-.31.398-.464.133-.155.177-.265.265-.443.088-.177.044-.332-.022-.464-.066-.13-.596-1.436-.816-1.967-.215-.518-.432-.447-.596-.456-.155-.008-.332-.01-.508-.01-.177 0-.464.066-.707.332-.243.265-.928.907-.928 2.21 0 1.302.95 2.56 1.08 2.738.133.177 1.87 2.854 4.53 4.002.633.273 1.127.436 1.512.559.635.2 1.213.171 1.67.102.51-.078 1.564-.638 1.785-1.257.221-.619.221-1.15.155-1.257-.067-.107-.243-.177-.508-.308z"/>
            </svg>
            Pedir Pedido ($${formatCurrency(totalAmount)} ARS) por WhatsApp
        `;
    }
}

// ==========================================
// REGISTRO DE EVENTOS (LISTENERS)
// ==========================================

// Eventos Milanesa
btnMilaPlus.addEventListener("click", () => {
    if (orderState.mila < 30) {
        orderState.mila++;
        updateCalculator();
    }
});
btnMilaMinus.addEventListener("click", () => {
    if (orderState.mila > 0) {
        orderState.mila--;
        updateCalculator();
    }
});

// Selector Carne/Pollo
btnMilaCarne.addEventListener("click", () => {
    orderState.milaType = "Carne";
    updateCalculator();
});
btnMilaPollo.addEventListener("click", () => {
    orderState.milaType = "Pollo";
    updateCalculator();
});

// Eventos Miga
btnMigaPlus.addEventListener("click", () => {
    if (orderState.miga < 30) {
        orderState.miga++;
        updateCalculator();
    }
});
btnMigaMinus.addEventListener("click", () => {
    if (orderState.miga > 0) {
        orderState.miga--;
        updateCalculator();
    }
});

// Eventos Coca-Cola
btnCocaPlus.addEventListener("click", () => {
    if (orderState.coca < 30) {
        orderState.coca++;
        updateCalculator();
    }
});
btnCocaMinus.addEventListener("click", () => {
    if (orderState.coca > 0) {
        orderState.coca--;
        updateCalculator();
    }
});

// ==========================================
// HERO CAROUSEL (Transición auto cada 20s)
// ==========================================
function initHeroCarousel() {
    const slides = [
        {
            slideId: "hero-slide-mila",
            imgId: "hero-img-mila",
            indicatorId: "hero-ind-mila",
            overlayTitle: "¡El preferido!",
            overlayDesc: "Milanesa de Carne o Pollo"
        },
        {
            slideId: "hero-slide-miga",
            imgId: "hero-img-miga",
            indicatorId: "hero-ind-miga",
            overlayTitle: "¡El clásico!",
            overlayDesc: "Miga de Jamón & Queso"
        }
    ];

    const overlayTitleEl = document.getElementById("hero-overlay-title");
    const overlayDescEl = document.getElementById("hero-overlay-desc");
    let currentSlide = 0;
    let autoTimer = null;

    function goToSlide(index) {
        // Desactivar todo
        slides.forEach((s) => {
            document.getElementById(s.slideId).classList.remove("hero-slide-active");
            document.getElementById(s.imgId).classList.remove("hero-img-active");
            document.getElementById(s.indicatorId).classList.remove("active");
        });

        // Activar slide actual
        const target = slides[index];
        document.getElementById(target.slideId).classList.add("hero-slide-active");
        document.getElementById(target.imgId).classList.add("hero-img-active");
        document.getElementById(target.indicatorId).classList.add("active");

        // Actualizar overlay badge
        if (overlayTitleEl) overlayTitleEl.textContent = target.overlayTitle;
        if (overlayDescEl) overlayDescEl.textContent = target.overlayDesc;

        currentSlide = index;
    }

    function nextSlide() {
        const next = (currentSlide + 1) % slides.length;
        goToSlide(next);
    }

    function startAutoRotation() {
        stopAutoRotation();
        autoTimer = setInterval(nextSlide, 20000); // 20 segundos
    }

    function stopAutoRotation() {
        if (autoTimer) {
            clearInterval(autoTimer);
            autoTimer = null;
        }
    }

    // Click en indicadores manuales
    slides.forEach((s, i) => {
        const indicator = document.getElementById(s.indicatorId);
        if (indicator) {
            indicator.addEventListener("click", () => {
                goToSlide(i);
                startAutoRotation(); // Reiniciar timer al hacer click manual
            });
        }
    });

    // Arrancar
    goToSlide(0);
    startAutoRotation();
}

// ==========================================
// SIMULADOR DE STOCK EN TIEMPO REAL (URGENCIA)
// ==========================================
function initStockSimulation() {
    const maxStock = 30;

    // Simulador genérico reutilizable
    function simulateProduct(stockEl, barEl, initialStock) {
        let stock = initialStock;

        function updateUI() {
            if (stockEl) stockEl.textContent = stock;
            if (barEl) {
                const pct = (stock / maxStock) * 100;
                barEl.style.width = `${pct}%`;
            }
            if (stockEl) {
                stockEl.classList.add("highlight-yellow");
                setTimeout(() => {
                    stockEl.classList.remove("highlight-yellow");
                }, 800);
            }
        }

        updateUI();

        const loop = () => {
            const delay = (Math.floor(Math.random() * 50) + 20) * 1000;
            setTimeout(() => {
                if (stock > 2) {
                    stock--;
                    updateUI();
                    loop();
                }
            }, delay);
        };
        loop();
    }

    // Milanesa: arranca entre 8 y 14
    simulateProduct(
        liveStockMilaEl,
        stockBarMila,
        Math.floor(Math.random() * 7) + 8
    );

    // Miga: arranca entre 10 y 18
    simulateProduct(
        liveStockMigaEl,
        stockBarMiga,
        Math.floor(Math.random() * 9) + 10
    );
}

// ==========================================
// STOCK BANNER TOGGLE (Rotación cada 10s y toggle manual)
// ==========================================
function initStockCarousel() {
    const btnMila = document.getElementById("stock-toggle-btn-mila");
    const btnMiga = document.getElementById("stock-toggle-btn-miga");
    const cardMila = document.getElementById("stock-card-mila");
    const cardMiga = document.getElementById("stock-card-miga");

    if (!btnMila || !btnMiga || !cardMila || !cardMiga) return;

    let currentStockTab = "mila"; // 'mila' o 'miga'
    let stockTimer = null;

    function setTab(tab) {
        currentStockTab = tab;
        if (tab === "mila") {
            btnMila.classList.add("active");
            btnMiga.classList.remove("active");
            cardMila.classList.add("stock-display-active");
            cardMiga.classList.remove("stock-display-active");
        } else {
            btnMila.classList.remove("active");
            btnMiga.classList.add("active");
            cardMila.classList.remove("stock-display-active");
            cardMiga.classList.add("stock-display-active");
        }
    }

    function rotateTab() {
        const nextTab = currentStockTab === "mila" ? "miga" : "mila";
        setTab(nextTab);
    }

    function startAutoRotate() {
        stopAutoRotate();
        stockTimer = setInterval(rotateTab, 10000); // 10 segundos
    }

    function stopAutoRotate() {
        if (stockTimer) {
            clearInterval(stockTimer);
            stockTimer = null;
        }
    }

    btnMila.addEventListener("click", () => {
        setTab("mila");
        startAutoRotate();
    });

    btnMiga.addEventListener("click", () => {
        setTab("miga");
        startAutoRotate();
    });

    // Iniciar con Milanesa por defecto
    setTab("mila");
    startAutoRotate();
}

// ==========================================
// MODO CLARO / OSCURO (THEME)
// ==========================================
function initThemeToggle() {
    const themeToggleBtn = document.getElementById("theme-toggle");
    if (!themeToggleBtn) return;
    
    themeToggleBtn.addEventListener("click", () => {
        const currentTheme = document.documentElement.getAttribute("data-theme");
        const newTheme = currentTheme === "dark" ? "light" : "dark";
        document.documentElement.setAttribute("data-theme", newTheme);
        localStorage.setItem("theme", newTheme);
    });
}

// ==========================================
// INICIALIZACIÓN
// ==========================================
document.addEventListener("DOMContentLoaded", () => {
    updateCalculator();
    initHeroCarousel();
    initStockSimulation();
    initStockCarousel();
    initThemeToggle();
});
