// Selected add-on tracking
let selectedAddon = null;

// Show notification function
function showNotification(message) {
    const notification = document.getElementById('notification');
    const notificationText = document.getElementById('notification-text');
    
    notificationText.textContent = message;
    notification.classList.remove('hidden');
    notification.classList.add('show');
    
    setTimeout(() => {
        notification.classList.remove('show');
        setTimeout(() => {
            notification.classList.add('hidden');
        }, 300);
    }, 2500);
}

// Select add-on card
function selectAddon(card, addonName) {
    // Remove previous selection
    if (selectedAddon) {
        selectedAddon.classList.remove('selected');
    }
    
    // Add new selection
    card.classList.add('selected');
    selectedAddon = card;
    
    // Show notification
    showNotification(`Selected: ${addonName}`);
    
    // Simulate applying effect to document
    setTimeout(() => {
        applyAddonEffect(addonName);
    }, 500);
}

// Apply visual effect based on add-on
function applyAddonEffect(addonName) {
    const canvasImage = document.querySelector('.canvas-image');
    
    if (!canvasImage) return;
    
    // Remove all existing effect classes
    canvasImage.classList.remove('purple-filter', 'orange-filter', 'yellow-filter', 'green-filter', 'blue-filter', 'seafoam-filter', 'cyan-filter');
    
    // Apply effect based on color in add-on card
    const card = selectedAddon;
    if (card) {
        const preview = card.querySelector('.addon-preview');
        const bgColor = preview.style.backgroundColor;
        
        // Match color to filter
        if (bgColor.includes('b247c2')) {
            canvasImage.classList.add('purple-filter');
        } else if (bgColor.includes('f69500')) {
            canvasImage.classList.add('orange-filter');
        } else if (bgColor.includes('ffd000')) {
            canvasImage.classList.add('yellow-filter');
        } else if (bgColor.includes('50ec93')) {
            canvasImage.classList.add('green-filter');
        } else if (bgColor.includes('008cb8')) {
            canvasImage.classList.add('seafoam-filter');
        } else if (bgColor.includes('00c7ff')) {
            canvasImage.classList.add('cyan-filter');
        }
    }
    
    showNotification(`Applied: ${addonName}`);
}

// Close add-ons panel
function closePanel() {
    const panel = document.querySelector('.addons-panel');
    panel.classList.toggle('closed');
    
    if (panel.classList.contains('closed')) {
        showNotification('Add-ons panel closed');
    } else {
        showNotification('Add-ons panel opened');
    }
}

// Tab switching
document.addEventListener('DOMContentLoaded', () => {
    const tabs = document.querySelectorAll('.launchpad-tab');
    
    tabs.forEach(tab => {
        tab.addEventListener('click', () => {
            tabs.forEach(t => t.classList.remove('active'));
            tab.classList.add('active');
            
            if (tab.textContent.includes('Discover')) {
                showNotification('Discover mode - Browse popular add-ons');
            } else {
                showNotification('Your add-ons - View installed add-ons');
            }
        });
    });
    
    // Search functionality
    const searchInput = document.querySelector('.launchpad-search-input');
    
    if (searchInput) {
        searchInput.addEventListener('input', (e) => {
            const searchTerm = e.target.value.toLowerCase();
            const addonCards = document.querySelectorAll('.addon-card');
            
            addonCards.forEach(card => {
                const addonText = card.querySelector('.addon-text').textContent.toLowerCase();
                
                if (addonText.includes(searchTerm)) {
                    card.style.display = 'block';
                } else {
                    card.style.display = 'none';
                }
            });
            
            if (searchTerm.length > 0) {
                const visibleCount = Array.from(addonCards).filter(card => card.style.display !== 'none').length;
                if (visibleCount === 0) {
                    showNotification('No add-ons found');
                }
            }
        });
    }
    
    // Main filter icon - Toggle dropdown
    const mainFilterIcon = document.querySelector('.launchpad-filter-icon-main');
    const filterDropdown = document.getElementById('filterDropdown');
    
    if (mainFilterIcon && filterDropdown) {
        mainFilterIcon.addEventListener('click', (e) => {
            e.stopPropagation();
            filterDropdown.classList.toggle('hidden');
            
            if (!filterDropdown.classList.contains('hidden')) {
                showNotification('Filter menu opened');
            }
        });
        
        // Close dropdown when clicking outside
        document.addEventListener('click', (e) => {
            if (!filterDropdown.contains(e.target) && !mainFilterIcon.contains(e.target)) {
                if (!filterDropdown.classList.contains('hidden')) {
                    filterDropdown.classList.add('hidden');
                }
            }
        });
    }
    
    // Collapsible filter sections
    const filterSectionHeaders = document.querySelectorAll('.filter-section-header');
    
    filterSectionHeaders.forEach(header => {
        header.addEventListener('click', () => {
            const sectionName = header.getAttribute('data-section');
            const content = document.querySelector(`[data-section-content="${sectionName}"]`);
            
            if (content) {
                // Toggle collapsed state
                header.classList.toggle('collapsed');
                content.classList.toggle('collapsed');
            }
        });
    });
    
    // Checkbox state management and filtering
    const filterCheckboxes = document.querySelectorAll('.filter-checkbox');
    const activeFilters = {
        price: new Set(),
        listing: new Set()
    };
    
    filterCheckboxes.forEach(checkbox => {
        checkbox.addEventListener('change', () => {
            const filterType = checkbox.getAttribute('data-filter-type');
            const filterValue = checkbox.getAttribute('data-filter-value');
            
            if (checkbox.checked) {
                activeFilters[filterType].add(filterValue);
                showNotification(`Filter added: ${checkbox.nextElementSibling.textContent}`);
            } else {
                activeFilters[filterType].delete(filterValue);
                showNotification(`Filter removed: ${checkbox.nextElementSibling.textContent}`);
            }
            
            // Apply filters
            applyFilters();
        });
    });
    
    // Apply filters to addon cards
    function applyFilters() {
        const addonCards = document.querySelectorAll('.addon-card');
        let visibleCount = 0;
        
        addonCards.forEach(card => {
            const priceType = card.getAttribute('data-price-type');
            const listingType = card.getAttribute('data-listing-type');
            
            // Check if card passes price filter
            const passPriceFilter = activeFilters.price.size === 0 || activeFilters.price.has(priceType);
            
            // Check if card passes listing filter
            const passListingFilter = activeFilters.listing.size === 0 || activeFilters.listing.has(listingType);
            
            // Show card only if it passes all active filters
            if (passPriceFilter && passListingFilter) {
                card.style.display = 'block';
                visibleCount++;
            } else {
                card.style.display = 'none';
            }
        });
        
        // Re-apply sort after filtering if sort is active
        if (sortState !== null) {
            sortAddons();
        }
        
        // Show notification about filter results
        if (activeFilters.price.size > 0 || activeFilters.listing.size > 0) {
            setTimeout(() => {
                showNotification(`Showing ${visibleCount} of ${addonCards.length} add-ons`);
            }, 300);
        }
    }
    
    // Sort and View State Management
    let sortState = null; // null, 'asc', 'desc'
    let viewState = 'grid'; // 'grid' or 'list'
    
    // Bottom filter icons (sort and view toggle)
    const filterIcons = document.querySelectorAll('.launchpad-filter-icon');
    const addonsGrid = document.querySelector('.addons-grid');
    
    if (filterIcons.length > 0) {
        // Sort icon (first in bottom set)
        const sortIcon = filterIcons[0];
        
        sortIcon.addEventListener('click', () => {
            // Cycle through sort states: null -> asc -> desc -> asc
            if (sortState === null) {
                sortState = 'asc';
                sortIcon.classList.add('sort-asc');
                sortIcon.classList.remove('sort-desc');
                showNotification('Sorting A-Z');
            } else if (sortState === 'asc') {
                sortState = 'desc';
                sortIcon.classList.add('sort-desc');
                sortIcon.classList.remove('sort-asc');
                showNotification('Sorting Z-A');
            } else {
                sortState = 'asc';
                sortIcon.classList.add('sort-asc');
                sortIcon.classList.remove('sort-desc');
                showNotification('Sorting A-Z');
            }
            
            sortAddons();
        });
        
        // View toggle icon (second in bottom set)
        const viewToggle = filterIcons[1];
        
        if (viewToggle) {
            viewToggle.addEventListener('click', () => {
                if (viewState === 'grid') {
                    viewState = 'list';
                    addonsGrid.classList.add('list-view');
                    viewToggle.classList.add('view-active');
                    showNotification('List view');
                } else {
                    viewState = 'grid';
                    addonsGrid.classList.remove('list-view');
                    viewToggle.classList.remove('view-active');
                    showNotification('Grid view');
                }
            });
        }
    }
    
    // Sort addons alphabetically
    function sortAddons() {
        if (sortState === null) return;
        
        const addonCards = Array.from(document.querySelectorAll('.addon-card'));
        
        // Only sort visible cards (respecting filters)
        const visibleCards = addonCards.filter(card => card.style.display !== 'none');
        const hiddenCards = addonCards.filter(card => card.style.display === 'none');
        
        // Sort visible cards by text content
        visibleCards.sort((a, b) => {
            const textA = a.querySelector('.addon-text').textContent.trim().replace(/\s+/g, ' ');
            const textB = b.querySelector('.addon-text').textContent.trim().replace(/\s+/g, ' ');
            
            if (sortState === 'asc') {
                return textA.localeCompare(textB);
            } else {
                return textB.localeCompare(textA);
            }
        });
        
        // Re-append sorted visible elements, then hidden ones
        const grid = document.querySelector('.addons-grid');
        visibleCards.forEach(card => {
            grid.appendChild(card);
        });
        hiddenCards.forEach(card => {
            grid.appendChild(card);
        });
    }
    
    // Nav items
    const navItems = document.querySelectorAll('.nav-item');
    
    navItems.forEach(item => {
        item.addEventListener('click', () => {
            navItems.forEach(i => i.classList.remove('active'));
            item.classList.add('active');
            
            const label = item.querySelector('span').textContent;
            
            if (label === 'Add-ons') {
                const panel = document.querySelector('.addons-panel');
                if (panel.classList.contains('closed')) {
                    panel.classList.remove('closed');
                }
            } else {
                showNotification(`Switched to: ${label}`);
            }
        });
    });
    
    // Header buttons
    const headerBtns = document.querySelectorAll('.icon-btn, .header-btn, .btn-secondary, .btn-primary');
    
    headerBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            if (btn.classList.contains('btn-primary')) {
                showNotification('Share dialog opened');
            } else if (btn.classList.contains('btn-secondary')) {
                showNotification('Download started');
            } else if (btn.title) {
                showNotification(`${btn.title} clicked`);
            }
        });
    });
    
    // Properties bar is non-clickable, matches Figma design
    
    // Double click on canvas to zoom
    const canvasDocument = document.querySelector('.canvas-document');
    let isZoomed = false;
    
    canvasDocument.addEventListener('dblclick', () => {
        if (!isZoomed) {
            canvasDocument.style.transform = 'scale(1.2)';
            canvasDocument.style.transition = 'transform 0.3s ease';
            document.querySelector('.zoom-control span').textContent = '60%';
            isZoomed = true;
            showNotification('Zoomed in to 60%');
        } else {
            canvasDocument.style.transform = 'scale(1)';
            document.querySelector('.zoom-control span').textContent = '50%';
            isZoomed = false;
            showNotification('Zoomed out to 50%');
        }
    });
    
    // Welcome message
    setTimeout(() => {
        showNotification('Welcome! Click on any add-on to apply effects');
    }, 500);
});

// Add CSS for effects dynamically
const style = document.createElement('style');
style.textContent = `
    .canvas-image {
        transition: all 0.5s ease;
    }
    
    .purple-filter {
        filter: sepia(0.3) hue-rotate(260deg) saturate(1.3) brightness(0.95);
    }
    
    .orange-filter {
        filter: sepia(0.5) hue-rotate(10deg) saturate(1.4) brightness(1.05);
    }
    
    .yellow-filter {
        filter: sepia(0.4) hue-rotate(35deg) saturate(1.3) brightness(1.1);
    }
    
    .green-filter {
        filter: sepia(0.2) hue-rotate(80deg) saturate(1.4) brightness(1.05);
    }
    
    .seafoam-filter {
        filter: sepia(0.3) hue-rotate(160deg) saturate(1.2) brightness(0.95);
    }
    
    .cyan-filter {
        filter: sepia(0.2) hue-rotate(180deg) saturate(1.3) brightness(1.05);
    }
`;
document.head.appendChild(style);

