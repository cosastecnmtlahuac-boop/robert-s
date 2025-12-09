let cart = [];
let total = 0;
let cartOpen = false;
function loadCart() {
    const savedCart = localStorage.getItem('robertsCart');
    if (savedCart) {
        const cartData = JSON.parse(savedCart);
        cart = cartData.items || [];
        total = cartData.total || 0;
        updateCartDisplay();
    }
}
function saveCart() {
    const cartData = {
        items: cart,
        total: total
    };
    localStorage.setItem('robertsCart', JSON.stringify(cartData));
}
function addToCart(name, price) {
    let confirmacion = confirm(`¿Deseas agregar "${name}" al carrito por $${price} MXN?`);

    if (!confirmacion) return;

    // Agregar item al carrito
    cart.push({ 
        name, 
        price,
        id: Date.now() // ID único para cada item
    });
    total += price;
    updateCartDisplay();
    saveCart();
    showNotification(`"${name}" agregado al carrito`);
    if (!cartOpen) {
        toggleCart();
    }
}
function removeFromCart(index) {
    const item = cart[index];
    total -= item.price;
    cart.splice(index, 1);
    
    updateCartDisplay();
    saveCart();
}
function updateCartDisplay() {
    // Actualizar contador
    document.getElementById("cart-count").textContent = cart.length;
    // Actualizar lista de items
    const itemsList = document.getElementById("cart-items");
    itemsList.innerHTML = "";

    if (cart.length === 0) {
        itemsList.innerHTML = '<li style="text-align: center; color: #666;">Carrito vacío</li>';
    } else {
        cart.forEach((item, index) => {
            const li = document.createElement("li");
            li.innerHTML = `
                <div>
                    <strong>${item.name}</strong><br>
                    <small>$${item.price} MXN</small>
                </div>
                <button class="remove-item" onclick="removeFromCart(${index})">×</button>
            `;
            itemsList.appendChild(li);
        });
    }

    // Actualizar total
    document.getElementById("cart-total").textContent = total;
}
function toggleCart() {
    const cartPanel = document.getElementById("cart");
    const overlay = document.getElementById("cart-overlay");
    
    cartOpen = !cartOpen;

    if (cartOpen) {
        cartPanel.classList.add('open');
        overlay.classList.add('active');
    
    } else {
        cartPanel.classList.remove('open');
        overlay.classList.remove('active');
        
    }
}
function checkout() {
    if (cart.length === 0) {
        alert("Tu carrito está vacío. Agrega algún paquete primero.");
        return;
    }

    let metodo = prompt(
        "Selecciona método de pago:\n1 = Efectivo\n2 = Tarjeta\n(Escribe solo el número)"
    );

    if (metodo === null) return; // Usuario canceló

    if (metodo !== "1" && metodo !== "2") {
        alert("Método inválido. Por favor selecciona 1 o 2.");
        return;
    }

    metodo = metodo === "1" ? "Efectivo" : "Tarjeta";

    // Mostrar resumen de compra
    let resumen = "📋 RESUMEN DE COMPRA:\n\n";
    cart.forEach(item => {
        resumen += `• ${item.name} - $${item.price} MXN\n`;
    });
    resumen += `\n💰 TOTAL: $${total} MXN`;
    resumen += `\n💳 MÉTODO: ${metodo}`;

    const confirmacion = confirm(`${resumen}\n\n¿Confirmar compra?`);

    if (confirmacion) {
        alert(
            `¡Compra finalizada con éxito! 🎉\n\n` +
            `${resumen}\n\n` +
            `Gracias por comprar en ROBERTS FotoEstudio 📸\n` +
            `Te contactaremos pronto para coordinar los detalles.`
        );

        // Limpiar carrito
        cart = [];
        total = 0;
        updateCartDisplay();
        saveCart();
        toggleCart();
        
        // Redirigir a agendar cita (opcional)
        setTimeout(() => {
            if (confirm('¿Deseas agendar tu cita ahora?')) {
                window.location.href = 'agendar.html';
            }
        }, 1000);
    }
}
function showNotification(message) {
    // Crear notificación
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: #4CAF50;
        color: white;
        padding: 15px 20px;
        border-radius: 5px;
        z-index: 10000;
        box-shadow: 0 4px 12px rgba(0,0,0,0.3);
        animation: slideIn 0.3s ease-out;
    `;
    notification.textContent = message;
    
    document.body.appendChild(notification);
    
    // Remover después de 3 segundos
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease-in';
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 300);
    }, 3000);
}

// Agregar animaciones CSS para notificaciones
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from { transform: translateX(100%); opacity: 0; }
        to { transform: translateX(0); opacity: 1; }
    }
    @keyframes slideOut {
        from { transform: translateX(0); opacity: 1; }
        to { transform: translateX(100%); opacity: 0; }
    }
`;
document.head.appendChild(style);
document.addEventListener('DOMContentLoaded', function() {
    loadCart();
    console.log('Carrito inicializado correctamente');
});