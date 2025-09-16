// DOM Elements
document.addEventListener('DOMContentLoaded', function() {
  // Mobile Menu Toggle
  const mobileMenuToggle = document.querySelector('.mobile-menu-toggle');
  const mobileMenu = document.getElementById('mobileMenu');
  const mobileMenuClose = document.querySelector('.mobile-menu-close');
  
  if (mobileMenuToggle && mobileMenu && mobileMenuClose) {
    mobileMenuToggle.addEventListener('click', function() {
      mobileMenu.classList.add('active');
      document.body.style.overflow = 'hidden';
    });
    
    mobileMenuClose.addEventListener('click', function() {
      mobileMenu.classList.remove('active');
      document.body.style.overflow = '';
    });
  }
  
  // Filters Toggle
  const filterToggle = document.getElementById('filterToggle');
  const filtersPanel = document.getElementById('filtersPanel');
  
  if (filterToggle && filtersPanel) {
    filterToggle.addEventListener('click', function() {
      filtersPanel.classList.toggle('active');
    });
  }
  
  // Testimonial Slider
  const testimonialSlider = document.getElementById('testimonialSlider');
  const testimonialCards = testimonialSlider ? testimonialSlider.querySelectorAll('.testimonial-card') : [];
  const dots = document.querySelectorAll('.testimonial-dots .dot');
  const prevBtn = document.querySelector('.prev-btn');
  const nextBtn = document.querySelector('.next-btn');
  
  let currentSlide = 0;
  
  function showSlide(index) {
    // Hide all slides
    testimonialCards.forEach(card => {
      card.style.display = 'none';
    });
    
    // Remove active class from all dots
    dots.forEach(dot => {
      dot.classList.remove('active');
    });
    
    // Show the current slide and activate the corresponding dot
    if (testimonialCards[index]) {
      testimonialCards[index].style.display = 'block';
      dots[index].classList.add('active');
    }
  }
  
  if (testimonialCards.length > 0) {
    // Initialize slider
    showSlide(currentSlide);
    
    // Event listeners for controls
    if (prevBtn) {
      prevBtn.addEventListener('click', function() {
        currentSlide = (currentSlide - 1 + testimonialCards.length) % testimonialCards.length;
        showSlide(currentSlide);
      });
    }
    
    if (nextBtn) {
      nextBtn.addEventListener('click', function() {
        currentSlide = (currentSlide + 1) % testimonialCards.length;
        showSlide(currentSlide);
      });
    }
    
    // Click event for dots
    dots.forEach((dot, index) => {
      dot.addEventListener('click', function() {
        currentSlide = index;
        showSlide(currentSlide);
      });
    });
    
    // Auto-rotate slides every 5 seconds
    setInterval(function() {
      if (!document.hidden) {
        currentSlide = (currentSlide + 1) % testimonialCards.length;
        showSlide(currentSlide);
      }
    }, 5000);
  }
  
  // Load featured properties
  loadFeaturedProperties();
});

// Mock data for properties (in real app, this would come from a server)
const properties = [
  {
    id: 1,
    title: 'Modern Apartment in City Center',
    price: 25000,
    location: 'Mumbai, Maharashtra',
    bedrooms: 2,
    bathrooms: 2,
    area: 1200,
    available: true,
    image: 'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8YXBhcnRtZW50fGVufDB8fDB8fHww&auto=format&fit=crop&w=800&q=60',
    propertyType: 'apartment',
    furnished: true,
    parking: true,
    petFriendly: false
  },
  {
    id: 2,
    title: 'Spacious Villa with Garden',
    price: 45000,
    location: 'Bangalore, Karnataka',
    bedrooms: 4,
    bathrooms: 3,
    area: 2500,
    available: true,
    image: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Nnx8aG91c2V8ZW58MHx8MHx8fDA%3D&auto=format&fit=crop&w=800&q=60',
    propertyType: 'villa',
    furnished: true,
    parking: true,
    petFriendly: true
  },
  {
    id: 3,
    title: 'Cozy 1BHK near Tech Park',
    price: 15000,
    location: 'Pune, Maharashtra',
    bedrooms: 1,
    bathrooms: 1,
    area: 750,
    available: false,
    image: 'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTd8fGFwYXJ0bWVudHxlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&w=800&q=60',
    propertyType: 'apartment',
    furnished: false,
    parking: false,
    petFriendly: false
  },
  {
    id: 4,
    title: 'Luxury Penthouse with Sea View',
    price: 70000,
    location: 'Mumbai, Maharashtra',
    bedrooms: 3,
    bathrooms: 3,
    area: 2200,
    available: true,
    image: 'https://images.unsplash.com/photo-1493809842364-78817add7ffb?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTl8fHBlbnRob3VzZXxlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&w=800&q=60',
    propertyType: 'apartment',
    furnished: true,
    parking: true,
    petFriendly: false
  },
  {
    id: 5,
    title: 'Rustic Cottage in Countryside',
    price: 18000,
    location: 'Lonavala, Maharashtra',
    bedrooms: 2,
    bathrooms: 1,
    area: 1100,
    available: true,
    image: 'https://images.unsplash.com/photo-1575517111839-3a3843ee7f5d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTB8fGNvdHRhZ2V8ZW58MHx8MHx8fDA%3D&auto=format&fit=crop&w=800&q=60',
    propertyType: 'house',
    furnished: true,
    parking: true,
    petFriendly: true
  },
  {
    id: 6,
    title: 'Family Home with Pool',
    price: 38000,
    location: 'Gurgaon, Haryana',
    bedrooms: 4,
    bathrooms: 3,
    area: 2800,
    available: true,
    image: 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OXx8aG91c2V8ZW58MHx8MHx8fDA%3D&auto=format&fit=crop&w=800&q=60',
    propertyType: 'house',
    furnished: false,
    parking: true,
    petFriendly: true
  }
];

// Function to format price as currency
function formatPrice(price) {
  return '₹' + price.toLocaleString('en-IN');
}

// Function to load featured properties
function loadFeaturedProperties() {
  const propertyGrid = document.getElementById('featuredProperties');
  
  if (!propertyGrid) return;
  
  // Clear loading spinner
  propertyGrid.innerHTML = '';
  
  // Show only available properties
  const availableProperties = properties.filter(property => property.available);
  
  // Display properties
  availableProperties.forEach(property => {
    propertyGrid.appendChild(createPropertyCard(property));
  });
}

// Function to create a property card
function createPropertyCard(property) {
  const card = document.createElement('div');
  card.className = 'property-card';
  
  card.innerHTML = `
    <div class="property-image">
      <img src="${property.image}" alt="${property.title}">
      <div class="property-badge">${property.available ? 'Available' : 'Unavailable'}</div>
    </div>
    <div class="property-content">
      <div class="property-price">${formatPrice(property.price)} <span>/month</span></div>
      <h3 class="property-title">${property.title}</h3>
      <div class="property-location"><i class="fa-solid fa-location-dot"></i> ${property.location}</div>
      <div class="property-details">
        <div class="property-detail"><i class="fa-solid fa-bed"></i> ${property.bedrooms} Beds</div>
        <div class="property-detail"><i class="fa-solid fa-bath"></i> ${property.bathrooms} Baths</div>
        <div class="property-detail"><i class="fa-solid fa-ruler-combined"></i> ${property.area} sq.ft</div>
      </div>
    </div>
  `;
  
  // Add click event to navigate to property details page
  card.addEventListener('click', function() {
    window.location.href = `property-detail.html?id=${property.id}`;
  });
  
  return card;
}

// Function to load all properties (for properties.html page)
function loadAllProperties(filters = {}) {
  const propertyGrid = document.getElementById('allProperties');
  
  if (!propertyGrid) return;
  
  // Clear existing properties
  propertyGrid.innerHTML = '';
  
  // Filter properties based on criteria
  let filteredProperties = properties;
  
  if (filters.city) {
    const cityLower = filters.city.toLowerCase();
    filteredProperties = filteredProperties.filter(property => 
      property.location.toLowerCase().includes(cityLower)
    );
  }
  
  if (filters.minPrice) {
    filteredProperties = filteredProperties.filter(property => 
      property.price >= filters.minPrice
    );
  }
  
  if (filters.maxPrice) {
    filteredProperties = filteredProperties.filter(property => 
      property.price <= filters.maxPrice
    );
  }
  
  if (filters.bedrooms) {
    filteredProperties = filteredProperties.filter(property => 
      property.bedrooms >= filters.bedrooms
    );
  }
  
  if (filters.propertyType) {
    filteredProperties = filteredProperties.filter(property => 
      property.propertyType === filters.propertyType
    );
  }
  
  if (filters.available !== undefined) {
    filteredProperties = filteredProperties.filter(property => 
      property.available === filters.available
    );
  }
  
  if (filters.furnished !== undefined) {
    filteredProperties = filteredProperties.filter(property => 
      property.furnished === filters.furnished
    );
  }
  
  if (filters.parking !== undefined) {
    filteredProperties = filteredProperties.filter(property => 
      property.parking === filters.parking
    );
  }
  
  if (filters.petFriendly !== undefined) {
    filteredProperties = filteredProperties.filter(property => 
      property.petFriendly === filters.petFriendly
    );
  }
  
  // Display filtered properties
  if (filteredProperties.length === 0) {
    propertyGrid.innerHTML = `
      <div class="no-results">
        <i class="fa-solid fa-house-circle-exclamation"></i>
        <h3>No properties found</h3>
        <p>Try adjusting your search filters to find more properties.</p>
      </div>
    `;
  } else {
    filteredProperties.forEach(property => {
      propertyGrid.appendChild(createPropertyCard(property));
    });
  }
  
  // Update the result count
  const resultCount = document.getElementById('resultCount');
  if (resultCount) {
    resultCount.textContent = filteredProperties.length;
  }
}

// Function to get property ID from URL
function getPropertyIdFromUrl() {
  const urlParams = new URLSearchParams(window.location.search);
  return parseInt(urlParams.get('id'));
}

// Function to load property details (for property-detail.html page)
function loadPropertyDetails(propertyId) {
  const propertyDetail = document.getElementById('propertyDetail');
  
  if (!propertyDetail) return;
  
  const property = properties.find(p => p.id === propertyId);
  
  if (!property) {
    propertyDetail.innerHTML = `
      <div class="container">
        <div class="error-message">
          <h2>Property Not Found</h2>
          <p>The property you're looking for doesn't exist or has been removed.</p>
          <a href="index.html" class="btn btn-primary">Back to Home</a>
        </div>
      </div>
    `;
    return;
  }
  
  // Update page title
  document.title = `${property.title} | HomeRentals`;
  
  // Create breadcrumbs
  const breadcrumbsElement = document.getElementById('breadcrumbs');
  if (breadcrumbsElement) {
    breadcrumbsElement.innerHTML = `
      <div class="container">
        <ul class="breadcrumb-list">
          <li><a href="index.html">Home</a></li>
          <li><a href="properties.html">Properties</a></li>
          <li class="active">${property.title}</li>
        </ul>
      </div>
    `;
  }
  
  // Update property detail content
  propertyDetail.innerHTML = `
    <div class="property-image-gallery">
      <div class="main-image">
        <img src="${property.image}" alt="${property.title}">
        <div class="property-badge ${property.available ? '' : 'unavailable'}">
          ${property.available ? 'Available' : 'Unavailable'}
        </div>
      </div>
    </div>
    
    <div class="property-info">
      <div class="property-header">
        <div>
          <h1 class="property-title">${property.title}</h1>
          <div class="property-location"><i class="fa-solid fa-location-dot"></i> ${property.location}</div>
        </div>
        <div class="property-price">${formatPrice(property.price)} <span>/month</span></div>
      </div>
      
      <div class="property-overview">
        <h2>Overview</h2>
        <div class="property-features">
          <div class="feature-item">
            <i class="fa-solid fa-bed"></i>
            <span>${property.bedrooms}</span>
            <p>Bedrooms</p>
          </div>
          <div class="feature-item">
            <i class="fa-solid fa-bath"></i>
            <span>${property.bathrooms}</span>
            <p>Bathrooms</p>
          </div>
          <div class="feature-item">
            <i class="fa-solid fa-ruler-combined"></i>
            <span>${property.area}</span>
            <p>Square Feet</p>
          </div>
          <div class="feature-item">
            <i class="fa-solid fa-house"></i>
            <span>${property.propertyType.charAt(0).toUpperCase() + property.propertyType.slice(1)}</span>
            <p>Property Type</p>
          </div>
        </div>
        
        <div class="property-amenities">
          <h2>Amenities</h2>
          <ul class="amenities-list">
            <li class="${property.furnished ? 'available' : 'unavailable'}">
              <i class="${property.furnished ? 'fa-solid fa-check' : 'fa-solid fa-xmark'}"></i>
              Furnished
            </li>
            <li class="${property.parking ? 'available' : 'unavailable'}">
              <i class="${property.parking ? 'fa-solid fa-check' : 'fa-solid fa-xmark'}"></i>
              Parking
            </li>
            <li class="${property.petFriendly ? 'available' : 'unavailable'}">
              <i class="${property.petFriendly ? 'fa-solid fa-check' : 'fa-solid fa-xmark'}"></i>
              Pet Friendly
            </li>
          </ul>
        </div>
        
        <div class="property-description">
          <h2>Description</h2>
          <p>This beautiful ${property.propertyType} offers ${property.bedrooms} bedrooms and ${property.bathrooms} bathrooms with a total area of ${property.area} sq.ft. Located in ${property.location}, this property is perfect for comfortable living with all modern amenities.</p>
          <p>The property ${property.furnished ? 'comes fully furnished' : 'is unfurnished'} and ${property.parking ? 'provides parking space' : 'does not have parking facilities'}. It is also ${property.petFriendly ? 'pet-friendly' : 'not suitable for pets'}.</p>
        </div>
      </div>
      
      <div class="property-actions">
        <button class="btn btn-outline btn-full"><i class="fa-solid fa-heart"></i> Save to Favorites</button>
        <button class="btn btn-primary btn-full" ${property.available ? '' : 'disabled'}><i class="fa-solid fa-calendar-check"></i> Schedule a Visit</button>
      </div>
    </div>
  `;
  
  // Load map
  const mapContainer = document.getElementById('propertyMap');
  if (mapContainer) {
    // In a real app, we would initialize a map here using Google Maps or a similar service
    mapContainer.innerHTML = `
      <div class="map-placeholder">
        <i class="fa-solid fa-map-location-dot"></i>
        <p>Map view would be displayed here with the property location.</p>
        <p>Address: ${property.location}</p>
      </div>
    `;
  }
  
  // Load similar properties
  loadSimilarProperties(property);
}

// Function to load similar properties
function loadSimilarProperties(currentProperty) {
  const similarPropertiesContainer = document.getElementById('similarProperties');
  
  if (!similarPropertiesContainer) return;
  
  // Find properties with the same type or in the same location
  const similarProperties = properties
    .filter(p => 
      p.id !== currentProperty.id && 
      (p.propertyType === currentProperty.propertyType || 
       p.location.split(',')[0] === currentProperty.location.split(',')[0]) &&
      p.available
    )
    .slice(0, 3); // Limit to 3 similar properties
  
  if (similarProperties.length === 0) {
    similarPropertiesContainer.previousElementSibling.style.display = 'none';
    similarPropertiesContainer.style.display = 'none';
    return;
  }
  
  // Clear container
  similarPropertiesContainer.innerHTML = '';
  
  // Add similar properties
  similarProperties.forEach(property => {
    similarPropertiesContainer.appendChild(createPropertyCard(property));
  });
}

// Function to handle login form submission
function handleLogin(e) {
  e.preventDefault();
  
  const username = document.getElementById('loginUsername').value;
  const password = document.getElementById('loginPassword').value;
  
  // In a real app, this would communicate with a backend for authentication
  // For now, just show a success message and redirect
  
  alert(`Login successful! Welcome back, ${username}`);
  window.location.href = 'dashboard.html';
}

// Function to handle registration form submission
function handleRegistration(e) {
  e.preventDefault();
  
  const username = document.getElementById('regUsername').value;
  const email = document.getElementById('regEmail').value;
  const password = document.getElementById('regPassword').value;
  const confirmPassword = document.getElementById('regConfirmPassword').value;
  const userType = document.querySelector('input[name="userType"]:checked').value;
  
  // Simple validation
  if (password !== confirmPassword) {
    alert('Passwords do not match!');
    return;
  }
  
  // In a real app, this would send the registration data to a backend
  // For now, just show a success message and redirect
  
  alert(`Registration successful as ${userType}! Welcome, ${username}`);
  window.location.href = 'dashboard.html';
}

// Function to handle contact form submission
function handleContactForm(e) {
  e.preventDefault();
  
  const name = document.getElementById('contactName').value;
  const email = document.getElementById('contactEmail').value;
  const subject = document.getElementById('contactSubject').value;
  const message = document.getElementById('contactMessage').value;
  
  // In a real app, this would send the form data to a backend
  // For now, just show a success message
  
  alert(`Thank you for your message, ${name}! We will get back to you soon.`);
  e.target.reset();
}

// Authentication related functions
function updateAuthUI() {
  // In a real app, this would check if the user is logged in
  // and update the UI accordingly (show/hide login/logout buttons)
  
  const isLoggedIn = localStorage.getItem('isLoggedIn') === 'true';
  const userRole = localStorage.getItem('userRole') || 'client';
  
  const authButtons = document.querySelectorAll('.auth-buttons');
  const userMenus = document.querySelectorAll('.user-menu');
  const dashboardLinks = document.querySelectorAll('[data-dashboard-link]');
  
  if (isLoggedIn) {
    // Hide login/register buttons
    authButtons.forEach(container => {
      container.style.display = 'none';
    });
    
    // Show user menu
    userMenus.forEach(menu => {
      menu.style.display = 'flex';
      const usernameElement = menu.querySelector('.username');
      if (usernameElement) {
        usernameElement.textContent = localStorage.getItem('username') || 'User';
      }
    });
    
    // Update dashboard links based on user role
    dashboardLinks.forEach(link => {
      link.href = `dashboard-${userRole}.html`;
    });
  } else {
    // Show login/register buttons
    authButtons.forEach(container => {
      container.style.display = 'flex';
    });
    
    // Hide user menu
    userMenus.forEach(menu => {
      menu.style.display = 'none';
    });
  }
}

// Function to handle logout
function handleLogout() {
  // In a real app, this would communicate with a backend for logout
  // For now, just clear local storage and redirect
  
  localStorage.removeItem('isLoggedIn');
  localStorage.removeItem('username');
  localStorage.removeItem('userRole');
  
  alert('You have been logged out successfully!');
  window.location.href = 'index.html';
}