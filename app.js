// ==========================================
// CONFIGURACIÓN DEL NEGOCIO
// ==========================================

// Reemplazá este número con tu número de WhatsApp Business real (código de país + código de área + número)
// Ejemplo para Argentina: 54 + 9 + 11 + número de 8 dígitos -> 5491123456789
const WHATSAPP_NUMBER = "5493704269187"; 

// Precio unitario por sándwich (ARS)
const PRICE_PER_UNIT = 2000;

// ==========================================
// ELEMENTOS DEL DOM
// ==========================================
const btnMinus = document.getElementById("btn-minus");
const btnPlus = document.getElementById("btn-plus");
const calcQtyText = document.getElementById("calc-qty");
const calcTotalText = document.getElementById("calc-total");
const whatsappCta = document.getElementById("whatsapp-cta");
const quickBtns = document.querySelectorAll(".quick-btn");
const liveStockEl = document.getElementById("live-stock");
const stockProgressBar = document.querySelector(".stock-progress-bar");

// ==========================================
// ESTADO DE LA APLICACIÓN
// ==========================================
let currentQuantity = 6; // Cantidad por defecto inicial

// ==========================================
// FUNCIONES Y LÓGICA
// ==========================================

// Formatear número a miles (ej: 12000 -> 12.000)
function formatCurrency(number) {
    return new Intl.NumberFormat('es-AR').format(number);
}

// Actualiza todos los valores en la interfaz y regenera el enlace de WhatsApp
function updateCalculator() {
    // Calcular Total
    const totalAmount = currentQuantity * PRICE_PER_UNIT;
    
    // Formatear Textos
    const formattedTotal = formatCurrency(totalAmount);
    
    // Actualizar Textos en pantalla
    calcQtyText.textContent = currentQuantity;
    calcTotalText.innerHTML = `$${formattedTotal} <span class="currency-label">ARS</span>`;
    
    // Generar Mensaje de WhatsApp
    const message = `Hola Amin! Quiero hacer un pedido de ${currentQuantity} sándwich${currentQuantity > 1 ? 'es' : ''} de miga de Jamón y Queso (Total: $${formattedTotal} ARS). ¿Están listos para retirar?`;
    const encodedMessage = encodeURIComponent(message);
    const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodedMessage}`;
    
    // Actualizar botón de WhatsApp
    whatsappCta.href = whatsappUrl;
    whatsappCta.innerHTML = `
        <svg class="btn-icon" viewBox="0 0 24 24" fill="currentColor">
            <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397.01 12.008.01c3.202.001 6.212 1.246 8.477 3.513 2.262 2.268 3.507 5.28 3.505 8.484-.004 6.657-5.34 11.997-11.953 11.997-2.005-.001-3.973-.502-5.73-1.45L0 24zm6.59-4.846c1.6.95 3.188 1.449 4.825 1.451 5.436 0 9.86-4.37 9.864-9.799.002-2.63-1.023-5.101-2.885-6.965C16.59 1.977 14.113.953 11.488.953c-5.43 0-9.85 4.37-9.854 9.798-.002 1.973.518 3.9 1.5 5.62l-.982 3.585 3.693-.956zm11.458-7.71c-.265-.13-1.564-.77-1.805-.857-.242-.088-.419-.13-.596.13-.177.265-.685.857-.839 1.034-.155.177-.308.2-.573.07-.265-.13-1.12-.412-2.133-1.31-.787-.7-1.318-1.566-1.472-1.832-.155-.266-.016-.409.117-.541.12-.12.265-.31.398-.464.133-.155.177-.265.265-.443.088-.177.044-.332-.022-.464-.066-.13-.596-1.436-.816-1.967-.215-.518-.432-.447-.596-.456-.155-.008-.332-.01-.508-.01-.177 0-.464.066-.707.332-.243.265-.928.907-.928 2.21 0 1.302.95 2.56 1.08 2.738.133.177 1.87 2.854 4.53 4.002.633.273 1.127.436 1.512.559.635.2 1.213.171 1.67.102.51-.078 1.564-.638 1.785-1.257.221-.619.221-1.15.155-1.257-.067-.107-.243-.177-.508-.308z"/>
        </svg>
        Pedir ${currentQuantity} Sánguche${currentQuantity > 1 ? 's' : ''} ($${formattedTotal} ARS)
    `;
    
    // Sincronizar selección activa de los botones rápidos
    quickBtns.forEach(btn => {
        const qty = parseInt(btn.getAttribute("data-qty"), 10);
        if (qty === currentQuantity) {
            btn.classList.add("active");
        } else {
            btn.classList.remove("active");
        }
    });
}

// ==========================================
// CONTROLADORES DE EVENTOS
// ==========================================

// Stepper Sumar
btnPlus.addEventListener("click", () => {
    currentQuantity++;
    updateCalculator();
});

// Stepper Restar
btnMinus.addEventListener("click", () => {
    if (currentQuantity > 1) {
        currentQuantity--;
        updateCalculator();
    }
});

// Botones rápidos (packs)
quickBtns.forEach(btn => {
    btn.addEventListener("click", (e) => {
        // Encontrar el botón contenedor en caso de hacer click en los hijos (strong o span)
        const targetBtn = e.target.closest(".quick-btn");
        if (targetBtn) {
            const qty = parseInt(targetBtn.getAttribute("data-qty"), 10);
            currentQuantity = qty;
            updateCalculator();
        }
    });
});

// ==========================================
// SIMULADOR DE STOCK EN TIEMPO REAL (URGENCIA)
// ==========================================
function initStockSimulation() {
    // Definir stock inicial entre 6 y 10 unidades
    let stock = Math.floor(Math.random() * (10 - 6 + 1)) + 6;
    const maxStock = 30;

    // Función para actualizar barra y texto
    function updateStockUI() {
        liveStockEl.textContent = stock;
        const percentage = (stock / maxStock) * 100;
        stockProgressBar.style.width = `${percentage}%`;
        
        // Agregar efecto visual rápido en el contador al cambiar
        liveStockEl.classList.add("highlight-yellow");
        setTimeout(() => {
            liveStockEl.classList.remove("highlight-yellow");
        }, 800);
    }

    // Inicializar UI
    updateStockUI();

    // Simular que el stock disminuye aleatoriamente después de cierto tiempo para urgencia
    const simulateStockSale = () => {
        // Tiempo aleatorio entre 15 y 45 segundos
        const randomTime = (Math.floor(Math.random() * 30) + 15) * 1000;
        
        setTimeout(() => {
            if (stock > 2) {
                stock--;
                updateStockUI();
                simulateStockSale(); // Volver a programar
            }
        }, randomTime);
    };

    // Comenzar simulación después del primer minuto de visualización
    simulateStockSale();
}

// ==========================================
// CONTROL DE MODO CLARO / OSCURO (THEME)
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
    initStockSimulation();
    initThemeToggle();
});
