document.addEventListener('DOMContentLoaded', function() {
    // Get DOM elements
    const helpButton = document.getElementById('helpButton');
    const helpModal = document.getElementById('helpModal');
    const closeButton = document.querySelector('.close');
    const contactSupport = document.querySelector('.contact-support');
    const helpCategories = document.querySelectorAll('.help-categories li');
    const helpSections = document.querySelectorAll('.help-section');
    const helpSearch = document.getElementById('helpSearch');
    
    // Open modal when help button is clicked
    helpButton.addEventListener('click', function() {
        helpModal.style.display = 'block';
        document.body.style.overflow = 'hidden'; // Prevent scrolling
    });
    
    // Close modal when X is clicked
    closeButton.addEventListener('click', function() {
        helpModal.style.display = 'none';
        document.body.style.overflow = 'auto'; // Re-enable scrolling
    });
    
    // Close modal when clicking outside content
    window.addEventListener('click', function(event) {
        if (event.target === helpModal) {
            helpModal.style.display = 'none';
            document.body.style.overflow = 'auto';
        }
    });
    
    // Contact support button
    contactSupport.addEventListener('click', function() {
        alert('Support contact form would open here.');
        // In a real implementation, this would open a contact form or email client
    });
    
    // Category switching
    helpCategories.forEach(category => {
        category.addEventListener('click', function() {
            // Remove active class from all categories
            helpCategories.forEach(cat => cat.classList.remove('active'));
            
            // Add active class to clicked category
            this.classList.add('active');
            
            // Get the category to show
            const categoryToShow = this.getAttribute('data-category');
            
            // Hide all sections
            helpSections.forEach(section => {
                section.classList.remove('active');
            });
            
            // Show the selected section
            document.getElementById(categoryToShow).classList.add('active');
        });
    });
    
    // Search functionality
    helpSearch.addEventListener('input', function() {
        const searchTerm = this.value.toLowerCase();
        
        if (searchTerm.length > 2) {
            // Search through all articles
            const articles = document.querySelectorAll('.help-article');
            let foundResults = false;
            
            articles.forEach(article => {
                const text = article.textContent.toLowerCase();
                if (text.includes(searchTerm)) {
                    article.style.display = 'block';
                    foundResults = true;
                    
                    // Highlight matching text (simple version)
                    const regex = new RegExp(searchTerm, 'gi');
                    const highlightedText = article.innerHTML.replace(
                        regex, 
                        match => `<span class="highlight">${match}</span>`
                    );
                    article.innerHTML = highlightedText;
                } else {
                    article.style.display = 'none';
                }
            });
            
            // Show "no results" message if needed
            const noResults = document.getElementById('no-results');
            if (!foundResults) {
                if (!noResults) {
                    const noResultsDiv = document.createElement('div');
                    noResultsDiv.id = 'no-results';
                    noResultsDiv.textContent = 'No results found. Try different keywords.';
                    document.querySelector('.help-content').appendChild(noResultsDiv);
                }
            } else if (noResults) {
                noResults.remove();
            }
        } else {
            // Reset display if search term is too short or empty
            const articles = document.querySelectorAll('.help-article');
            articles.forEach(article => {
                article.style.display = 'block';
                // Remove highlighting
                article.innerHTML = article.textContent;
            });
            
            const noResults = document.getElementById('no-results');
            if (noResults) noResults.remove();
        }
    });
    
    // Keyboard shortcuts
    document.addEventListener('keydown', function(event) {
        // Open help with F1 key
        if (event.key === 'F1') {
            event.preventDefault();
            helpModal.style.display = 'block';
            document.body.style.overflow = 'hidden';
        }
        
        // Close help with Escape key
        if (event.key === 'Escape' && helpModal.style.display === 'block') {
            helpModal.style.display = 'none';
            document.body.style.overflow = 'auto';
        }
    });
});