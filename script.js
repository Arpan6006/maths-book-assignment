let currentPage = 1;
const totalPages = 30;

// Initialize the book when page loads
document.addEventListener('DOMContentLoaded', function() {
    initializeBook();
    setupEventListeners();
    setupMathRendering();
});

function initializeBook() {
    const pageWrapper = document.querySelector('.page-wrapper');
    
    // Create all pages
    bookContent.forEach((pageData, index) => {
        const page = createPage(pageData, index + 1);
        pageWrapper.appendChild(page);
    });
    
    // Show first page
    showPage(1);
    updateProgress();
    
    // Render math after a short delay
    setTimeout(renderMathContent, 100);
}

function createPage(pageData, pageNumber) {
    const page = document.createElement('div');
    page.className = `page ${pageData.type}-page`;
    page.dataset.page = pageNumber;
    
    let pageContent = '';
    
    if (pageData.type === 'content' && pageData.title) {
        pageContent = `
            <div class="page-header">
                <h2 class="page-title">${pageData.title}</h2>
                <div class="page-number">Page ${pageData.pageNumber}</div>
            </div>
            <div class="page-content">
                ${pageData.content}
            </div>
        `;
    } else {
        pageContent = `<div class="page-content">${pageData.content}</div>`;
    }
    
    page.innerHTML = pageContent;
    
    // Add click handlers for navigation
    page.addEventListener('click', (e) => {
        const rect = page.getBoundingClientRect();
        const clickX = e.clientX - rect.left;
        const pageWidth = rect.width;
        
        // Click on right side = next page, left side = previous page
        if (clickX > pageWidth / 2) {
            nextPage();
        } else {
            previousPage();
        }
    });
    
    return page;
}

function setupEventListeners() {
    // Navigation buttons
    document.getElementById('prevBtn').addEventListener('click', (e) => {
        e.stopPropagation();
        previousPage();
    });
    
    document.getElementById('nextBtn').addEventListener('click', (e) => {
        e.stopPropagation();
        nextPage();
    });
    
    // Keyboard navigation
    document.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowRight' || e.key === ' ') {
            e.preventDefault();
            nextPage();
        } else if (e.key === 'ArrowLeft') {
            e.preventDefault();
            previousPage();
        }
    });
    
    // Table of Contents click handlers
    document.addEventListener('click', (e) => {
        if (e.target.closest('.toc-item')) {
            const tocItem = e.target.closest('.toc-item');
            const targetPage = parseInt(tocItem.dataset.page);
            if (targetPage) {
                goToPage(targetPage);
            }
        }
    });
}

function setupMathRendering() {
    if (typeof renderMathInElement !== 'undefined') {
        // KaTeX is loaded, set up auto-rendering options
        const mathElements = document.querySelectorAll('.math-notation');
        mathElements.forEach(element => {
            try {
                katex.render(element.textContent, element, {
                    throwOnError: false,
                    displayMode: false
                });
            } catch (e) {
                console.warn('KaTeX rendering failed:', e);
            }
        });
    }
}

function renderMathContent() {
    if (typeof renderMathInElement !== 'undefined') {
        renderMathInElement(document.body, {
            delimiters: [
                {left: "$$", right: "$$", display: true},
                {left: "$", right: "$", display: false},
                {left: "\\(", right: "\\)", display: false},
                {left: "\\[", right: "\\]", display: true}
            ],
            throwOnError: false
        });
    }
}

function showPage(pageNumber) {
    const pages = document.querySelectorAll('.page');
    
    pages.forEach((page, index) => {
        const pageNum = index + 1;
        if (pageNum === pageNumber) {
            page.style.display = 'flex';
            page.style.opacity = '1';
            page.style.transform = 'none';
            // Add animation class
            setTimeout(() => {
                page.classList.add('fade-in');
            }, 50);
        } else {
            page.style.display = 'none';
            page.style.opacity = '0';
        }
    });
    
    // Update navigation buttons
    document.getElementById('prevBtn').disabled = pageNumber === 1;
    document.getElementById('nextBtn').disabled = pageNumber === totalPages;
    
    // Update page indicator
    document.getElementById('pageIndicator').textContent = `Page ${pageNumber} of ${totalPages}`;
    
    // Re-render math content for the current page
    setTimeout(renderMathContent, 100);
}

function nextPage() {
    if (currentPage < totalPages) {
        currentPage++;
        showPage(currentPage);
        updateProgress();
        addPageTransition('next');
    }
}

function previousPage() {
    if (currentPage > 1) {
        currentPage--;
        showPage(currentPage);
        updateProgress();
        addPageTransition('prev');
    }
}

function goToPage(pageNumber) {
    if (pageNumber >= 1 && pageNumber <= totalPages) {
        currentPage = pageNumber;
        showPage(currentPage);
        updateProgress();
        addPageTransition('jump');
    }
}

function updateProgress() {
    const progressBar = document.getElementById('progressBar');
    const progress = (currentPage / totalPages) * 100;
    progressBar.style.width = `${progress}%`;
}

function addPageTransition(direction) {
    const currentPageElement = document.querySelector(`[data-page="${currentPage}"]`);
    if (currentPageElement) {
        currentPageElement.classList.remove('fade-in', 'slide-in-left', 'slide-in-right');
        
        setTimeout(() => {
            if (direction === 'next') {
                currentPageElement.classList.add('slide-in-right');
            } else if (direction === 'prev') {
                currentPageElement.classList.add('slide-in-left');
            } else {
                currentPageElement.classList.add('fade-in');
            }
        }, 10);
    }
}

// Interactive element functions
function checkMembership(button, element, isCorrect) {
    button.style.backgroundColor = isCorrect ? '#22c55e' : '#ef4444';
    button.style.color = 'white';
    button.style.border = `2px solid ${isCorrect ? '#22c55e' : '#ef4444'}`;
    
    const result = isCorrect ? `${element} ∈ S ✓` : `${element} ∉ S ✗`;
    button.innerHTML = result;
    
    setTimeout(() => {
        button.style.backgroundColor = '#fee2e2';
        button.style.color = '#374151';
        button.style.border = '2px solid transparent';
        button.innerHTML = element;
    }, 2000);
}

function toggleAnswer(element) {
    const revealContent = element.querySelector('.reveal-content');
    if (revealContent) {
        revealContent.classList.toggle('revealed');
    }
}

function selectQuizOption(option, isCorrect) {
    const allOptions = option.parentNode.querySelectorAll('.quiz-option');
    allOptions.forEach(opt => opt.classList.remove('selected'));
    
    option.classList.add('selected');
    
    if (isCorrect) {
        option.style.backgroundColor = '#22c55e';
        option.style.color = 'white';
        setTimeout(() => {
            option.innerHTML += ' ✓ Correct!';
        }, 200);
    } else {
        option.style.backgroundColor = '#ef4444';
        option.style.color = 'white';
        setTimeout(() => {
            option.innerHTML += ' ✗ Try again';
        }, 200);
        
        setTimeout(() => {
            option.style.backgroundColor = '';
            option.style.color = '';
            option.innerHTML = option.innerHTML.replace(' ✗ Try again', '');
            option.classList.remove('selected');
        }, 2000);
    }
}

// Touch/swipe support for mobile
let touchStartX = 0;
let touchEndX = 0;

document.addEventListener('touchstart', function(e) {
    touchStartX = e.changedTouches[0].screenX;
});

document.addEventListener('touchend', function(e) {
    touchEndX = e.changedTouches[0].screenX;
    handleSwipe();
});

function handleSwipe() {
    const swipeThreshold = 50;
    const swipeDistance = touchEndX - touchStartX;
    
    if (Math.abs(swipeDistance) > swipeThreshold) {
        if (swipeDistance > 0) {
            // Swipe right = previous page
            previousPage();
        } else {
            // Swipe left = next page
            nextPage();
        }
    }
}

// Prevent context menu on long press (mobile)
document.addEventListener('contextmenu', function(e) {
    e.preventDefault();
});

// Enhanced keyboard shortcuts
document.addEventListener('keydown', function(e) {
    switch(e.key) {
        case 'Home':
            e.preventDefault();
            goToPage(1);
            break;
        case 'End':
            e.preventDefault();
            goToPage(totalPages);
            break;
        case 'PageUp':
            e.preventDefault();
            previousPage();
            break;
        case 'PageDown':
            e.preventDefault();
            nextPage();
            break;
    }
    
    // Number key shortcuts (1-9 for pages 1-9, 0 for page 10)
    if (e.key >= '1' && e.key <= '9') {
        const pageNum = parseInt(e.key);
        if (pageNum <= totalPages) {
            goToPage(pageNum);
        }
    } else if (e.key === '0') {
        goToPage(10);
    }
});

// Accessibility improvements
document.addEventListener('DOMContentLoaded', function() {
    // Add ARIA labels
    document.getElementById('prevBtn').setAttribute('aria-label', 'Previous page');
    document.getElementById('nextBtn').setAttribute('aria-label', 'Next page');
    
    // Add focus indicators
    const focusableElements = document.querySelectorAll('button, .clickable, .toc-item');
    focusableElements.forEach(element => {
        element.addEventListener('focus', function() {
            this.style.outline = '2px solid #3B82F6';
            this.style.outlineOffset = '2px';
        });
        
        element.addEventListener('blur', function() {
            this.style.outline = '';
            this.style.outlineOffset = '';
        });
    });
});

// Performance optimization - lazy loading for complex pages
function optimizePageLoad() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const page = entry.target;
                // Load heavy content only when needed
                renderMathContent();
            }
        });
    });
    
    document.querySelectorAll('.page').forEach(page => {
        observer.observe(page);
    });
}

// Initialize optimization
setTimeout(optimizePageLoad, 1000);