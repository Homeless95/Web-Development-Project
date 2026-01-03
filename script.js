/**
 * BOOK HAVEN BOOKSTORE - MAIN SCRIPT
 * Handles cart functionality, navigation, and form submissions
 */



let cart = JSON.parse(localStorage.getItem("cart")) || [];

/**
 * Add item to cart
 * @param {string} item - Item name to add to cart
 */
function addToCart(item) {
    cart.push(item);
    localStorage.setItem("cart", JSON.stringify(cart));
    alert(`${item} added to cart`);
}

/**
 * Load and display cart items
 */
function loadCart() {
    const cartList = document.getElementById("cart-items");
    if (!cartList) return;

    cartList.innerHTML = "";

    if (cart.length === 0) {
        cartList.innerHTML = "<li>Your cart is empty</li>";
        return;
    }

    cart.forEach(item => {
        const listItem = document.createElement("li");
        listItem.textContent = item;
        cartList.appendChild(listItem);
    });
}

/**
 * Complete checkout process
 */
function checkout() {
    alert("Transaction completed successfully!");
    localStorage.removeItem("cart");
    location.reload();
}

/**
 * Clear all items from cart
 */
function clearCart() {
    if (confirm("Are you sure you want to clear your cart?")) {
        localStorage.removeItem("cart");
        alert("Cart cleared!");
        location.reload();
    }
}


/**
 * Toggle mobile navigation menu
 */
function toggleMenu() {
    const navLinks = document.querySelector(".nav-links");
    if (navLinks) {
        navLinks.classList.toggle("active");
    }
}


/**
 * Handle contact form submission
 * @param {Event} event - Form submission event
 */
 function submitContactForm(event) {
    event.preventDefault();
    
    // Get form values
    const name = document.getElementById("contact-name").value.trim();
    const email = document.getElementById("contact-email").value.trim();
    const phone = document.getElementById("contact-phone").value.trim();
    const comments = document.getElementById("contact-comments").value.trim();
    
    // Basic validation
    if (!name || !email) {
      alert("Please fill in at least Name and Email fields.");
      return;
    }
    
    if (!isValidEmail(email)) {
      alert("Please enter a valid email address.");
      return;
    }
    
    // Create contact object
    const contact = {
      id: Date.now(), // Unique ID based on timestamp
      name: name,
      email: email,
      phone: phone || "Not provided",
      comments: comments || "No comments",
      date: new Date().toLocaleString()
    };
    
    // Get existing contacts from localStorage
    let contacts = JSON.parse(localStorage.getItem("bookHavenContacts")) || [];
    
    // Add new contact
    contacts.push(contact);
    
    // Save back to localStorage
    localStorage.setItem("bookHavenContacts", JSON.stringify(contacts));
    
    // Show success message
    alert("Thank you! Your message has been submitted. We'll get back to you soon!");
    
    // Clear the form
    document.getElementById("contact-form").reset();
    
    // Log to console (for testing)
    console.log("Contact saved:", contact);
    console.log("All contacts:", contacts);
  }
  
  /**
   * Load and display all stored contacts (for admin/testing purposes)
   */
  function loadContacts() {
    const contacts = JSON.parse(localStorage.getItem("bookHavenContacts")) || [];
    console.log("Stored contacts:", contacts);
    return contacts;
  }
  
  // Add this function to view all contacts (for testing/admin)
  function viewAllContacts() {
    const contacts = loadContacts();
    if (contacts.length === 0) {
      console.log("No contacts stored.");
      alert("No contacts stored yet.");
      return;
    }
    
    console.table(contacts);
    
    // You could also display them in a popup
    let message = `Total contacts: ${contacts.length}\n\n`;
    contacts.forEach((contact, index) => {
      message += `${index + 1}. ${contact.name} (${contact.email}) - ${contact.date}\n`;
    });
    alert(message);
  }
  
  // Optional: Add a function to clear all contacts (for testing)
  function clearAllContacts() {
    if (confirm("Are you sure you want to delete ALL contact submissions?")) {
      localStorage.removeItem("bookHavenContacts");
      alert("All contact submissions have been cleared.");
      console.log("Contacts cleared from localStorage.");
    }
  }


/**
 * Initialize subscribe form functionality
 */
function initSubscribeForm() {
    const subscribeButton = document.getElementById("subscribe-btn");
    const successMessage = document.getElementById("success-message");
    const emailInput = document.getElementById("email");

    if (!subscribeButton || !emailInput) return;

    subscribeButton.addEventListener("click", function () {
        const email = emailInput.value.trim();

        if (!email) {
            alert("Please enter a valid email address.");
            return;
        }

        if (!isValidEmail(email)) {
            alert("Please enter a valid email format (e.g., name@example.com).");
            return;
        }

        if (successMessage) {
            successMessage.style.display = "block";
        }

        emailInput.value = "";
        console.log("Subscribed email:", email);
    });
}

/**
 * Validate email format
 * @param {string} email - Email to validate
 * @returns {boolean} True if email is valid
 */
function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}


/**
 * Initialize page when DOM is loaded
 */
function initPage() {
    // Load cart if on cart page
    if (document.getElementById("cart-items")) {
        loadCart();
    }

    // Initialize subscribe form
    initSubscribeForm();

    // Close mobile menu when clicking outside
    document.addEventListener("click", function (event) {
        const navLinks = document.querySelector(".nav-links");
        const hamburger = document.querySelector(".hamburger");

        if (navLinks && hamburger && 
            !navLinks.contains(event.target) && 
            !hamburger.contains(event.target) &&
            navLinks.classList.contains("active")) {
            navLinks.classList.remove("active");
        }
    });

    // Close mobile menu on link click
    const navLinks = document.querySelectorAll(".nav-links a");
    navLinks.forEach(link => {
        link.addEventListener("click", () => {
            const menu = document.querySelector(".nav-links");
            if (menu && menu.classList.contains("active")) {
                menu.classList.remove("active");
            }
        });
    });
}



// Initialize when DOM is fully loaded
document.addEventListener("DOMContentLoaded", initPage);

// Handle page visibility change (optional)
document.addEventListener("visibilitychange", function () {
    if (document.visibilityState === 'visible' && document.getElementById("cart-items")) {
        // Refresh cart when page becomes visible again
        cart = JSON.parse(localStorage.getItem("cart")) || [];
        loadCart();
    }
});