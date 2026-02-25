
// Tailwind Configuration
tailwind.config = {
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Source Sans 3"', 'sans-serif'],
        serif: ['"Playfair Display"', 'serif'],
      },
      colors: {
        primary: '#ff6b00', // Updated to the specific vibrant orange requested
        secondary: '#1a1a1a',
        textGray: '#666666',
        lightGray: '#f5f5f5',
        borderColor: '#e5e5e5'
      }
    }
  }
};

// Check for saved theme preference immediately to avoid flash
if (localStorage.getItem('theme') === 'dark' || (!('theme' in localStorage) && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
  document.documentElement.classList.add('dark');
} else {
  document.documentElement.classList.remove('dark');
}

document.addEventListener('DOMContentLoaded', () => {
  // Initialize Lucide Icons
  if (window.lucide) {
    window.lucide.createIcons();
  }

  // --- Theme Toggle Logic ---
  const themeToggleBtn = document.getElementById('theme-toggle');
  
  function updateThemeIcon() {
    if (!themeToggleBtn) return;
    
    // Check if dark mode is active
    const isDark = document.documentElement.classList.contains('dark');
    
    // Update inner HTML with appropriate icon
    if (isDark) {
        themeToggleBtn.innerHTML = '<i data-lucide="sun" class="w-5 h-5"></i>';
    } else {
        themeToggleBtn.innerHTML = '<i data-lucide="moon" class="w-5 h-5"></i>';
    }
    
    if (window.lucide) {
        window.lucide.createIcons();
    }
  }

  if (themeToggleBtn) {
    // Set initial icon state
    updateThemeIcon();

    themeToggleBtn.addEventListener('click', () => {
        // Toggle class
        document.documentElement.classList.toggle('dark');
        
        // Save preference
        if (document.documentElement.classList.contains('dark')) {
            localStorage.setItem('theme', 'dark');
        } else {
            localStorage.setItem('theme', 'light');
        }
        
        // Update icon
        updateThemeIcon();
    });
  }

  // --- Header Logic ---
  const header = document.querySelector('header');
  const mobileMenuBtn = document.getElementById('mobile-menu-btn');
  const mobileMenu = document.getElementById('mobile-menu');
  const menuIcon = document.getElementById('menu-icon');
  const closeIcon = document.getElementById('close-icon');

  if (header) {
    window.addEventListener('scroll', () => {
      if (window.scrollY > 50) {
        header.classList.add('bg-white', 'dark:bg-[#1a1a1a]', 'shadow-md', 'py-2');
        header.classList.remove('bg-transparent', 'py-6');
      } else {
        header.classList.remove('bg-white', 'dark:bg-[#1a1a1a]', 'shadow-md', 'py-2');
        header.classList.add('bg-transparent', 'py-6');
      }
    });
  }

  if (mobileMenuBtn && mobileMenu) {
    mobileMenuBtn.addEventListener('click', () => {
      mobileMenu.classList.toggle('hidden');
      menuIcon.classList.toggle('hidden');
      closeIcon.classList.toggle('hidden');
    });
  }

  // --- Floating Action Buttons Logic (Bottom Right) ---
  const scrollTopBtn = document.getElementById('scroll-top-btn');
  
  if (scrollTopBtn) {
    window.addEventListener('scroll', () => {
      // Logic: Hidden initially; appears only after the user scrolls down more than 300px.
      if (window.scrollY > 300) {
        scrollTopBtn.classList.remove('opacity-0', 'translate-y-10', 'invisible', 'pointer-events-none');
        scrollTopBtn.classList.add('opacity-100', 'translate-y-0', 'visible');
      } else {
        scrollTopBtn.classList.add('opacity-0', 'translate-y-10', 'invisible', 'pointer-events-none');
        scrollTopBtn.classList.remove('opacity-100', 'translate-y-0', 'visible');
      }
    });

    // Logic: Smooth Scroll to the top
    scrollTopBtn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  // --- Chat Widget Logic (Bottom Left) ---
  const chatTrigger = document.getElementById('chat-trigger');
  const chatWindow = document.getElementById('chat-window');
  const chatClose = document.getElementById('chat-close');

  if (chatTrigger && chatWindow && chatClose) {
    chatTrigger.addEventListener('click', () => {
        if (chatWindow.classList.contains('chat-hidden')) {
            chatWindow.classList.remove('chat-hidden');
            chatWindow.classList.add('chat-open');
        } else {
            chatWindow.classList.add('chat-hidden');
            chatWindow.classList.remove('chat-open');
        }
    });

    chatClose.addEventListener('click', () => {
        chatWindow.classList.add('chat-hidden');
        chatWindow.classList.remove('chat-open');
    });
  }

  // --- Product Page Logic ---
  
  // Gallery
  const mainImage = document.getElementById('main-image');
  const galleryThumbs = document.querySelectorAll('.gallery-thumb');

  if (mainImage && galleryThumbs.length > 0) {
    galleryThumbs.forEach(thumb => {
      thumb.addEventListener('click', () => {
        const newSrc = thumb.getAttribute('data-url');
        mainImage.src = newSrc;
        
        // Update active state
        galleryThumbs.forEach(t => {
            t.classList.remove('gallery-thumb-active');
            t.classList.add('border-transparent', 'opacity-60');
        });
        thumb.classList.remove('border-transparent', 'opacity-60');
        thumb.classList.add('gallery-thumb-active');
      });
    });
  }

  // Quantity Selector
  const qtyInput = document.getElementById('qty-input');
  const btnMinus = document.getElementById('btn-minus');
  const btnPlus = document.getElementById('btn-plus');

  if (qtyInput && btnMinus && btnPlus) {
    btnMinus.addEventListener('click', () => {
      let val = parseInt(qtyInput.value);
      if (val > 1) qtyInput.value = val - 1;
    });
    btnPlus.addEventListener('click', () => {
      let val = parseInt(qtyInput.value);
      qtyInput.value = val + 1;
    });
  }

  // Color Selector
  const colorBtns = document.querySelectorAll('.color-btn');
  if (colorBtns.length > 0) {
    colorBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            colorBtns.forEach(b => {
                b.classList.remove('border-primary', 'scale-110', 'shadow-sm');
                b.classList.add('border-transparent', 'opacity-80');
            });
            btn.classList.remove('border-transparent', 'opacity-80');
            btn.classList.add('border-primary', 'scale-110', 'shadow-sm');
        });
    });
  }

  // Tabs
  const tabBtns = document.querySelectorAll('.tab-btn');
  const tabContents = document.querySelectorAll('.tab-content');

  if (tabBtns.length > 0) {
    tabBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const targetId = btn.getAttribute('data-tab');
            
            // Update Buttons
            tabBtns.forEach(b => {
                b.classList.remove('text-primary', 'tab-active');
                b.classList.add('text-gray-500');
            });
            btn.classList.remove('text-gray-500');
            btn.classList.add('text-primary', 'tab-active');

            // Update Content
            tabContents.forEach(c => c.classList.add('hidden'));
            document.getElementById(targetId).classList.remove('hidden');
        });
    });
  }
});
