// Admin Panel JavaScript
document.addEventListener('DOMContentLoaded', function() {
    // Check authentication
    if (!localStorage.getItem('admin_session')) {
        window.location.href = 'admin-login.html';
        return;
    }
    
    // Initialize admin panel
    initAdminPanel();
});

function initAdminPanel() {
    // Navigation functionality
    initNavigation();
    
    // Content editing functionality
    initContentEditing();
    
    // Save functionality
    initSaveFunctionality();
    
    // Preview functionality
    initPreviewFunctionality();
    
    // Initialize questionnaire submissions
    initQuestionnaireSubmissions();
    
    // Initialize questionnaire editor
    initQuestionnaireEditor();
    
    // Load current content first
    loadCurrentContent().then(() => {
        // Initialize dynamic content management after content is loaded
        initDynamicContent();
    });
}

// Navigation functionality
function initNavigation() {
    const navLinks = document.querySelectorAll('.nav-link');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            // Remove active class from all links and sections
            navLinks.forEach(l => l.classList.remove('active'));
            document.querySelectorAll('.admin-section').forEach(section => {
                section.classList.remove('active');
            });
            
            // Add active class to clicked link
            this.classList.add('active');
            
            // Show corresponding section
            const targetSection = this.getAttribute('data-section');
            const targetElement = document.getElementById(targetSection);
            if (targetElement) {
                targetElement.classList.add('active');
            }
        });
    });
}

// Content editing functionality
function initContentEditing() {
    // Auto-save on input change
    const inputs = document.querySelectorAll('.form-control');
    inputs.forEach(input => {
        input.addEventListener('input', function() {
            // Mark as changed
            this.dataset.changed = 'true';
        });
    });
}

// Save functionality
function initSaveFunctionality() {
    const saveBtn = document.getElementById('saveBtn');
    const resetAllBtn = document.getElementById('resetAllBtn');
    
    if (saveBtn) {
        saveBtn.addEventListener('click', function() {
            saveContent();
        });
    }
    
    if (resetAllBtn) {
        resetAllBtn.addEventListener('click', function() {
            resetAllContent();
        });
    }
}

// Preview functionality
function initPreviewFunctionality() {
    const previewBtn = document.getElementById('previewBtn');
    const modal = document.getElementById('previewModal');
    const modalClose = document.querySelector('.modal-close');
    
    if (previewBtn) {
        previewBtn.addEventListener('click', function() {
            // Update preview with current content
            updatePreview();
            if (modal) {
                modal.classList.add('active');
            }
        });
    }
    
    if (modalClose && modal) {
        modalClose.addEventListener('click', function() {
            modal.classList.remove('active');
        });
        
        // Close modal when clicking outside
        modal.addEventListener('click', function(e) {
            if (e.target === modal) {
                modal.classList.remove('active');
            }
        });
        
        // Close modal with Escape key
        document.addEventListener('keydown', function(e) {
            if (e.key === 'Escape' && modal.classList.contains('active')) {
                modal.classList.remove('active');
            }
        });
    }
}

// Dynamic content management
function initDynamicContent() {
    // Benefits list management
    initBenefitsList();
    
    // Syllabus management
    initSyllabusManagement();
    
    // FAQ management
    initFAQManagement();
    
    // Photo management
    initPhotoManagement();
}

// Benefits list management
function initBenefitsList() {
    const addBenefitBtn = document.querySelector('.add-item[data-target="benefitsList"]');
    const benefitsList = document.getElementById('benefitsList');
    
    if (addBenefitBtn && benefitsList) {
        addBenefitBtn.addEventListener('click', function() {
            addListItem(benefitsList, 'benefit');
        });
        
        // Remove benefit items
        benefitsList.addEventListener('click', function(e) {
            if (e.target.classList.contains('remove-item')) {
                e.target.closest('.list-item').remove();
            }
        });
    }
}

// Syllabus management
function initSyllabusManagement() {
    const addSessionBtn = document.querySelector('.add-session');
    const syllabusEditor = document.getElementById('syllabusEditor');
    
    if (addSessionBtn && syllabusEditor) {
        addSessionBtn.addEventListener('click', function() {
            addSyllabusSession();
        });
        
        // Remove sessions and topics
        syllabusEditor.addEventListener('click', function(e) {
            if (e.target.classList.contains('remove-session')) {
                e.target.closest('.syllabus-item-editor').remove();
            }
            
            if (e.target.classList.contains('remove-topic')) {
                e.target.closest('.topic-item').remove();
            }
            
            if (e.target.classList.contains('add-topic')) {
                const sessionTopics = e.target.previousElementSibling;
                if (sessionTopics) {
                    addTopicItem(sessionTopics);
                }
            }
        });
    }
}

// FAQ management
function initFAQManagement() {
    const addFAQBtn = document.querySelector('.add-faq');
    const faqEditor = document.getElementById('faqEditor');
    
    if (addFAQBtn && faqEditor) {
        addFAQBtn.addEventListener('click', function() {
            addFAQItem();
        });
        
        // Remove FAQ items
        faqEditor.addEventListener('click', function(e) {
            if (e.target.classList.contains('remove-faq')) {
                e.target.closest('.faq-item-editor').remove();
            }
        });
    }
}

// Helper functions
function addListItem(container, type) {
    const listItem = document.createElement('div');
    listItem.className = 'list-item';
    listItem.innerHTML = `
        <input type="text" class="form-control" placeholder="הוסף ${type === 'benefit' ? 'יתרון' : 'פריט'} חדש">
        <button class="btn btn-danger btn-sm remove-item"><i class="fas fa-trash"></i></button>
    `;
    container.appendChild(listItem);
    
    // Add event listener to new input
    const newInput = listItem.querySelector('.form-control');
    if (newInput) {
        newInput.addEventListener('input', function() {
            this.dataset.changed = 'true';
        });
    }
}

function addSyllabusSession() {
    const syllabusEditor = document.getElementById('syllabusEditor');
    if (!syllabusEditor) return;
    
    const sessionDiv = document.createElement('div');
    sessionDiv.className = 'syllabus-item-editor';
    sessionDiv.innerHTML = `
        <div class="syllabus-header-editor">
            <input type="text" class="form-control session-title" placeholder="כותרת המפגש">
            <input type="text" class="form-control session-date" placeholder="תאריך">
            <button class="btn btn-danger btn-sm remove-session"><i class="fas fa-trash"></i></button>
        </div>
        <div class="session-topics">
            <div class="topic-item">
                <input type="text" class="form-control" placeholder="נושא המפגש">
                <button class="btn btn-danger btn-sm remove-topic"><i class="fas fa-trash"></i></button>
            </div>
        </div>
        <button class="btn btn-success btn-sm add-topic">
            <i class="fas fa-plus"></i> הוסף נושא
        </button>
    `;
    syllabusEditor.appendChild(sessionDiv);
    
    // Add event listeners to new inputs
    const newInputs = sessionDiv.querySelectorAll('.form-control');
    newInputs.forEach(input => {
        input.addEventListener('input', function() {
            this.dataset.changed = 'true';
        });
    });
}

function addTopicItem(container) {
    const topicItem = document.createElement('div');
    topicItem.className = 'topic-item';
    topicItem.innerHTML = `
        <input type="text" class="form-control" placeholder="נושא המפגש">
        <button class="btn btn-danger btn-sm remove-topic"><i class="fas fa-trash"></i></button>
    `;
    container.appendChild(topicItem);
    
    // Add event listener to new input
    const newInput = topicItem.querySelector('.form-control');
    if (newInput) {
        newInput.addEventListener('input', function() {
            this.dataset.changed = 'true';
        });
    }
}

function addFAQItem() {
    const faqEditor = document.getElementById('faqEditor');
    if (!faqEditor) return;
    
    const faqItem = document.createElement('div');
    faqItem.className = 'faq-item-editor';
    faqItem.innerHTML = `
        <div class="faq-question-editor">
            <input type="text" class="form-control" placeholder="שאלה">
            <button class="btn btn-danger btn-sm remove-faq"><i class="fas fa-trash"></i></button>
        </div>
        <div class="faq-answer-editor">
            <textarea class="form-control" rows="3" placeholder="תשובה"></textarea>
        </div>
    `;
    faqEditor.appendChild(faqItem);
    
    // Add event listeners to new inputs
    const newInputs = faqItem.querySelectorAll('.form-control');
    newInputs.forEach(input => {
        input.addEventListener('input', function() {
            this.dataset.changed = 'true';
        });
    });
}

// Save content functionality
async function saveContent() {
    const saveBtn = document.getElementById('saveBtn');
    if (!saveBtn) return;
    
    const originalText = saveBtn.innerHTML;
    
    // Show loading state
    saveBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> שומר...';
    saveBtn.disabled = true;
    
    try {
        // Collect all content
        const content = collectContent();
        
        // Try to save to server first
        const token = localStorage.getItem('admin_token');
        if (token) {
            try {
                const response = await fetch('/api/content', {
                    method: 'PUT',
                    headers: {
                        'Content-Type': 'application/json',
                        'Authorization': `Bearer ${token}`
                    },
                    body: JSON.stringify(content)
                });
                
                if (response.ok) {
                    console.log('Content saved to server successfully');
                } else {
                    console.warn('Server save failed, using localStorage only');
                }
            } catch (error) {
                console.warn('Server not available, using localStorage only:', error);
            }
        }
        
        // Always save to localStorage as backup
        localStorage.setItem('neshimatlev_content', JSON.stringify(content));
        
        // Save colors separately for compatibility
        if (content.colors) {
            try {
                localStorage.setItem('siteColors', JSON.stringify(content.colors));
                console.log('Colors saved to localStorage:', content.colors);
            } catch (error) {
                console.error('Error saving colors to localStorage:', error);
                // Fallback to sessionStorage
                try {
                    sessionStorage.setItem('siteColors', JSON.stringify(content.colors));
                    console.log('Colors saved to sessionStorage as fallback');
                } catch (sessionError) {
                    console.error('SessionStorage also failed:', sessionError);
                }
            }
        }
        
        // Apply colors to main site
        if (content.colors) {
            // Send message to main site to refresh colors
            window.postMessage({
                type: 'APPLY_COLORS',
                colors: content.colors
            }, '*');
        }
        
        // Show success notification
        showNotification('השינויים נשמרו בהצלחה!', 'success');
        
    } catch (error) {
        console.error('Save error:', error);
        showNotification('שגיאה בשמירת השינויים', 'error');
    } finally {
        // Reset button
        saveBtn.innerHTML = originalText;
        saveBtn.disabled = false;
        
        // Mark all inputs as unchanged
        document.querySelectorAll('.form-control').forEach(input => {
            delete input.dataset.changed;
        });
    }
}

// Collect all content from the admin panel
function collectContent() {
    const content = {
        hero: {
            title: getElementValue('heroTitle'),
            subtitle: getElementValue('heroSubtitle'),
            emotionalIntro: getElementValue('heroEmotionalIntro'),
            tagline: getElementValue('heroTagline'),
            primaryBtnText: getElementValue('primaryBtnText'),
            secondaryBtnText: getElementValue('secondaryBtnText')
        },
        process: {
            step1: {
                icon: getElementValue('process1Icon'),
                title: getElementValue('process1Title'),
                description: getElementValue('process1Description')
            },
            step2: {
                icon: getElementValue('process2Icon'),
                title: getElementValue('process2Title'),
                description: getElementValue('process2Description')
            },
            step3: {
                icon: getElementValue('process3Icon'),
                title: getElementValue('process3Title'),
                description: getElementValue('process3Description')
            }
        },
        workshop: {
            title: getElementValue('workshopTitle'),
            description: getElementValue('workshopDescription'),
            details: getElementValue('workshopDetails'),
            benefits: Array.from(document.querySelectorAll('#benefitsList .list-item input')).map(input => input.value).filter(Boolean)
        },
        testimonials: Array.from(document.querySelectorAll('.testimonial-item-editor')).map(testimonial => ({
            text: testimonial.querySelector('.testimonial-text')?.value || '',
            author: testimonial.querySelector('.testimonial-author')?.value || ''
        })),
        syllabus: Array.from(document.querySelectorAll('.syllabus-item-editor')).map(session => ({
            title: session.querySelector('.session-title')?.value || '',
            date: session.querySelector('.session-date')?.value || '',
            topics: Array.from(session.querySelectorAll('.topic-item input')).map(input => input.value).filter(Boolean)
        })),
        about: {
            name: getElementValue('instructorName'),
            title: getElementValue('instructorTitle'),
            description: getElementValue('instructorDescription')
        },
        pricing: {
            earlyBirdPrice: getElementValue('earlyBirdPrice'),
            regularPrice: getElementValue('regularPrice'),
            paymentCount: getElementValue('paymentCount'),
            earlyBirdEndDate: getElementValue('earlyBirdEndDate')
        },
        faq: Array.from(document.querySelectorAll('.faq-item-editor')).map(faq => ({
            question: faq.querySelector('.faq-question-editor input')?.value || '',
            answer: faq.querySelector('.faq-answer-editor textarea')?.value || ''
        })),
        aboutPhoto: getElementValue('aboutPhoto'), // Add aboutPhoto to content
        colors: {
            primary: document.getElementById('primaryColor')?.value || '#00d4aa',
            secondary: document.getElementById('secondaryColor')?.value || '#0099cc',
            accent: document.getElementById('accentColor')?.value || '#ffd700',
            bgPrimary: document.getElementById('bgPrimaryColor')?.value || '#667eea',
            bgSecondary: document.getElementById('bgSecondaryColor')?.value || '#764ba2',
            bgTertiary: document.getElementById('bgTertiaryColor')?.value || '#f093fb'
        },
        socialMedia: {
            facebook: getElementValue('facebookUrl'),
            instagram: getElementValue('instagramUrl'),
            youtube: getElementValue('youtubeUrl'),
            whatsapp: getElementValue('whatsappNumber')
        },
        questionnaire: {
            content: {
                title: getElementValue('questionnaireTitle'),
                subtitle: getElementValue('questionnaireSubtitle'),
                intro: getElementValue('questionnaireIntro'),
                description: getElementValue('questionnaireDescription'),
                privacyNote: getElementValue('privacyNote'),
                closing: {
                    thanks: getElementValue('closingThanks'),
                    encouragement: getElementValue('closingEncouragement'),
                    followup: getElementValue('closingFollowup')
                }
            },
            questions: collectQuestionsFromForm()
        }
    };
    
    return content;
}

// Helper function to safely get element value
function getElementValue(elementId) {
    const element = document.getElementById(elementId);
    return element ? element.value : '';
}

// Load current content
async function loadCurrentContent() {
    try {
        // Try to load from server first
        const response = await fetch('/api/content');
        if (response.ok) {
            const content = await response.json();
            populateContent(content);
            return;
        }
    } catch (error) {
        console.log('Server not available, loading from localStorage');
    }
    
    // Fallback to localStorage
    const savedContent = localStorage.getItem('neshimatlev_content');
    if (savedContent) {
        try {
            const content = JSON.parse(savedContent);
            populateContent(content);
    } catch (error) {
            console.error('Error parsing localStorage content:', error);
        }
    }
}

// Populate content in the admin panel
function populateContent(content) {
    if (!content) return;
    
    // Hero section
    if (content.hero) {
        setElementValue('heroTitle', content.hero.title);
        setElementValue('heroSubtitle', content.hero.subtitle);
        setElementValue('heroEmotionalIntro', content.hero.emotionalIntro);
        setElementValue('heroTagline', content.hero.tagline);
        setElementValue('primaryBtnText', content.hero.primaryBtnText);
        setElementValue('secondaryBtnText', content.hero.secondaryBtnText);
    }
    
    // Process section
    if (content.process) {
        if (content.process.step1) {
            setElementValue('process1Icon', content.process.step1.icon);
            setElementValue('process1Title', content.process.step1.title);
            setElementValue('process1Description', content.process.step1.description);
        }
        if (content.process.step2) {
            setElementValue('process2Icon', content.process.step2.icon);
            setElementValue('process2Title', content.process.step2.title);
            setElementValue('process2Description', content.process.step2.description);
        }
        if (content.process.step3) {
            setElementValue('process3Icon', content.process.step3.icon);
            setElementValue('process3Title', content.process.step3.title);
            setElementValue('process3Description', content.process.step3.description);
        }
    }
    
    // Workshop section
    if (content.workshop) {
        setElementValue('workshopTitle', content.workshop.title);
        setElementValue('workshopDescription', content.workshop.description);
        setElementValue('workshopDetails', content.workshop.details);
        
        // Populate benefits
        if (content.workshop.benefits) {
            const benefitsList = document.getElementById('benefitsList');
            if (benefitsList) {
                benefitsList.innerHTML = '';
                content.workshop.benefits.forEach(benefit => {
                    const listItem = document.createElement('div');
                    listItem.className = 'list-item';
                    listItem.innerHTML = `
                        <input type="text" class="form-control" value="${escapeHtml(benefit)}">
                        <button class="btn btn-danger btn-sm remove-item"><i class="fas fa-trash"></i></button>
                    `;
                    benefitsList.appendChild(listItem);
                });
            }
        }
    }
    
    // Testimonials section
    if (content.testimonials) {
        const testimonialsEditor = document.getElementById('testimonialsEditor');
        if (testimonialsEditor) {
            testimonialsEditor.innerHTML = '';
            content.testimonials.forEach(testimonial => {
                const testimonialItem = document.createElement('div');
                testimonialItem.className = 'testimonial-item-editor';
                testimonialItem.innerHTML = `
                    <div class="testimonial-content-editor">
                        <textarea class="form-control testimonial-text" rows="3" placeholder="טקסט ההמלצה">${escapeHtml(testimonial.text)}</textarea>
                        <input type="text" class="form-control testimonial-author" placeholder="שם הממליץ" value="${escapeHtml(testimonial.author)}">
                        <button class="btn btn-danger btn-sm remove-testimonial"><i class="fas fa-trash"></i></button>
                    </div>
                `;
                testimonialsEditor.appendChild(testimonialItem);
            });
        }
    }
    
    // Syllabus section
    if (content.syllabus) {
        const syllabusEditor = document.getElementById('syllabusEditor');
        if (syllabusEditor) {
            syllabusEditor.innerHTML = '';
            content.syllabus.forEach(session => {
                const sessionDiv = document.createElement('div');
                sessionDiv.className = 'syllabus-item-editor';
                
                let topicsHTML = '';
                if (session.topics) {
                    session.topics.forEach(topic => {
                        topicsHTML += `
                            <div class="topic-item">
                                <input type="text" class="form-control" value="${escapeHtml(topic)}">
                                <button class="btn btn-danger btn-sm remove-topic"><i class="fas fa-trash"></i></button>
                            </div>
                        `;
                    });
                }
                
                sessionDiv.innerHTML = `
                    <div class="syllabus-header-editor">
                        <input type="text" class="form-control session-title" value="${escapeHtml(session.title || '')}">
                        <input type="text" class="form-control session-date" value="${escapeHtml(session.date || '')}">
                        <button class="btn btn-danger btn-sm remove-session"><i class="fas fa-trash"></i></button>
                    </div>
                    <div class="session-topics">
                        ${topicsHTML}
                    </div>
                    <button class="btn btn-success btn-sm add-topic">
                        <i class="fas fa-plus"></i> הוסף נושא
                    </button>
                `;
                syllabusEditor.appendChild(sessionDiv);
            });
        }
    }
    
    // About section
    if (content.about) {
        setElementValue('instructorName', content.about.name);
        setElementValue('instructorTitle', content.about.title);
        setElementValue('instructorDescription', content.about.description);
    }
    
    // Pricing section
    if (content.pricing) {
        setElementValue('earlyBirdPrice', content.pricing.earlyBirdPrice);
        setElementValue('regularPrice', content.pricing.regularPrice);
        setElementValue('paymentCount', content.pricing.paymentCount);
        setElementValue('earlyBirdEndDate', content.pricing.earlyBirdEndDate);
    }
    
    // FAQ section
    if (content.faq) {
        const faqEditor = document.getElementById('faqEditor');
        if (faqEditor) {
            faqEditor.innerHTML = '';
            content.faq.forEach(faq => {
                const faqItem = document.createElement('div');
                faqItem.className = 'faq-item-editor';
                faqItem.innerHTML = `
                    <div class="faq-question-editor">
                        <input type="text" class="form-control" value="${escapeHtml(faq.question || '')}">
                        <button class="btn btn-danger btn-sm remove-faq"><i class="fas fa-trash"></i></button>
                    </div>
                    <div class="faq-answer-editor">
                        <textarea class="form-control" rows="3">${escapeHtml(faq.answer || '')}</textarea>
                    </div>
                `;
                faqEditor.appendChild(faqItem);
            });
        }
    }

    // About Photo
    if (content.aboutPhoto) {
        setElementValue('aboutPhoto', content.aboutPhoto);
    }
    
    // Colors
    if (content.colors) {
        if (content.colors.primary) {
            setElementValue('primaryColor', content.colors.primary);
            setElementValue('primaryColorText', content.colors.primary);
        }
        if (content.colors.secondary) {
            setElementValue('secondaryColor', content.colors.secondary);
            setElementValue('secondaryColorText', content.colors.secondary);
        }
        if (content.colors.accent) {
            setElementValue('accentColor', content.colors.accent);
            setElementValue('accentColorText', content.colors.accent);
        }
        if (content.colors.bgPrimary) {
            setElementValue('bgPrimaryColor', content.colors.bgPrimary);
            setElementValue('bgPrimaryColorText', content.colors.bgPrimary);
        }
        if (content.colors.bgSecondary) {
            setElementValue('bgSecondaryColor', content.colors.bgSecondary);
            setElementValue('bgSecondaryColorText', content.colors.bgSecondary);
        }
        if (content.colors.bgTertiary) {
            setElementValue('bgTertiaryColor', content.colors.bgTertiary);
            setElementValue('bgTertiaryColorText', content.colors.bgTertiary);
        }
    }
    
    // Social Media
    if (content.socialMedia) {
        if (content.socialMedia.facebook) setElementValue('facebookUrl', content.socialMedia.facebook);
        if (content.socialMedia.instagram) setElementValue('instagramUrl', content.socialMedia.instagram);
        if (content.socialMedia.youtube) setElementValue('youtubeUrl', content.socialMedia.youtube);
        if (content.socialMedia.whatsapp) setElementValue('whatsappNumber', content.socialMedia.whatsapp);
    }
    
    // Questionnaire
    if (content.questionnaire) {
        if (content.questionnaire.content) {
            const qContent = content.questionnaire.content;
            if (qContent.title) setElementValue('questionnaireTitle', qContent.title);
            if (qContent.subtitle) setElementValue('questionnaireSubtitle', qContent.subtitle);
            if (qContent.intro) setElementValue('questionnaireIntro', qContent.intro);
            if (qContent.description) setElementValue('questionnaireDescription', qContent.description);
            if (qContent.privacyNote) setElementValue('privacyNote', qContent.privacyNote);
            if (qContent.closing) {
                if (qContent.closing.thanks) setElementValue('closingThanks', qContent.closing.thanks);
                if (qContent.closing.encouragement) setElementValue('closingEncouragement', qContent.closing.encouragement);
                if (qContent.closing.followup) setElementValue('closingFollowup', qContent.closing.followup);
            }
        }
        if (content.questionnaire.questions) {
            displayQuestions(content.questionnaire.questions);
        }
    }
}

// Helper function to safely set element value
function setElementValue(elementId, value) {
    const element = document.getElementById(elementId);
    if (element && value !== undefined) {
        element.value = value;
    }
}

// Helper function to escape HTML
function escapeHtml(text) {
    if (!text) return '';
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

// Update preview
function updatePreview() {
    const content = collectContent();
    
    // Store content for preview
    sessionStorage.setItem('preview_content', JSON.stringify(content));
    
    // Reload preview frame
    const previewFrame = document.getElementById('previewFrame');
    if (previewFrame) {
        previewFrame.src = 'index.html?preview=true';
    }
}

// Show notification
function showNotification(message, type = 'success') {
    const notification = document.getElementById('successNotification');
    if (!notification) return;
    
    const messageSpan = notification.querySelector('span');
    if (messageSpan) {
        messageSpan.textContent = message;
    }
    
    notification.classList.add('show');
    
    // Auto hide after 3 seconds
    setTimeout(() => {
        notification.classList.remove('show');
    }, 3000);
}

// Logo Management Functions
function initLogoManagement() {
    console.log('Initializing logo management...');
    
    const mainLogoUpload = document.getElementById('mainLogoUpload');
    const headerLogoUpload = document.getElementById('headerLogoUpload');
    const uploadLogosBtn = document.getElementById('uploadLogosBtn');
    const resetLogosBtn = document.getElementById('resetLogosBtn');
    const downloadLogosBtn = document.getElementById('downloadLogosBtn');

    console.log('Logo elements found:', {
        mainLogoUpload: !!mainLogoUpload,
        headerLogoUpload: !!headerLogoUpload,
        uploadLogosBtn: !!uploadLogosBtn,
        resetLogosBtn: !!resetLogosBtn,
        downloadLogosBtn: !!downloadLogosBtn
    });

    if (mainLogoUpload) {
        mainLogoUpload.addEventListener('change', function(e) {
            console.log('Main logo upload triggered');
            handleLogoUpload(e, 'main');
        });
    }

    if (headerLogoUpload) {
        headerLogoUpload.addEventListener('change', function(e) {
            console.log('Header logo upload triggered');
            handleLogoUpload(e, 'header');
        });
    }

    if (uploadLogosBtn) {
        uploadLogosBtn.addEventListener('click', function() {
            console.log('Upload logos button clicked');
            // Trigger file uploads
            mainLogoUpload?.click();
        });
    }

    if (resetLogosBtn) {
        resetLogosBtn.addEventListener('click', function() {
            console.log('Reset logos button clicked');
            resetLogos();
        });
    }

    if (downloadLogosBtn) {
        downloadLogosBtn.addEventListener('click', function() {
            console.log('Download logos button clicked');
            downloadLogos();
        });
    }

    const refreshSiteBtn = document.getElementById('refreshSiteBtn');
    if (refreshSiteBtn) {
        refreshSiteBtn.addEventListener('click', function() {
            console.log('Refresh site button clicked');
            refreshMainSiteLogos();
        });
    }

    const refreshPreviewBtn = document.getElementById('refreshPreviewBtn');
    if (refreshPreviewBtn) {
        refreshPreviewBtn.addEventListener('click', function() {
            console.log('Refresh preview button clicked');
            refreshLogoPreviews();
        });
    }
}

async function handleLogoUpload(event, type) {
    console.log('handleLogoUpload called with type:', type);
    
    const file = event.target.files[0];
    if (!file) {
        console.log('No file selected');
        return;
    }

    console.log('File selected:', {
        name: file.name,
        type: file.type,
        size: file.size
    });

    // Validate file type
    if (!file.type.startsWith('image/')) {
        console.log('Invalid file type:', file.type);
        showNotification('אנא בחר קובץ תמונה בלבד', 'error');
        return;
    }

    // Validate file size (max 5MB)
    if (file.size > 5 * 1024 * 1024) {
        console.log('File too large:', file.size);
        showNotification('גודל הקובץ חייב להיות פחות מ-5MB', 'error');
        return;
    }

    try {
        console.log('Preparing to upload file...');
        const formData = new FormData();
        formData.append('logo', file);
        formData.append('type', type);

        console.log('Sending request to /api/upload-logo...');
        const response = await fetch('/api/upload-logo', {
            method: 'POST',
            body: formData
        });

        console.log('Response status:', response.status);
        console.log('Response ok:', response.ok);

        if (response.ok) {
            const result = await response.json();
            console.log('Upload successful:', result);
            showNotification('הלוגו הועלה בהצלחה!', 'success');
            
            // Update preview
            updateLogoPreview(type, result.filename);
            
            // Refresh main site logos
            refreshMainSiteLogos();
        } else {
            const error = await response.json();
            console.log('Upload failed:', error);
            showNotification(error.message || 'שגיאה בהעלאת הלוגו', 'error');
        }
    } catch (error) {
        console.error('Error uploading logo:', error);
        showNotification('שגיאה בהעלאת הלוגו', 'error');
    }
}

function updateLogoPreview(type, filename) {
    console.log('Updating logo preview for type:', type, 'filename:', filename);
    
    const previewId = type === 'main' ? 'mainLogoPreview' : 'headerLogoPreview';
    const preview = document.getElementById(previewId);
    
    if (preview) {
        // Force reload by changing src with timestamp
        const newSrc = `uploads/${filename}?t=${Date.now()}`;
        console.log('Setting preview src to:', newSrc);
        
        // Clear the current src first
        preview.src = '';
        
        // Set the new src after a small delay
        setTimeout(() => {
            preview.src = newSrc;
            preview.style.display = 'block';
            
            // Force the image to reload
            preview.onload = function() {
                console.log('Image loaded successfully');
            };
            
            preview.onerror = function() {
                console.log('Image failed to load, showing fallback');
                preview.style.display = 'none';
                const fallback = preview.nextElementSibling;
                if (fallback && fallback.classList.contains('logo-placeholder-preview')) {
                    fallback.style.display = 'flex';
                }
            };
            
            // Hide fallback
            const fallback = preview.nextElementSibling;
            if (fallback && fallback.classList.contains('logo-placeholder-preview')) {
                fallback.style.display = 'none';
            }
            
            console.log('Preview updated successfully');
        }, 100);
    } else {
        console.log('Preview element not found:', previewId);
    }
}

function refreshMainSiteLogos() {
    console.log('Refreshing main site logos...');
    
    // Force refresh by opening the main site in a new tab/window
    const mainSiteUrl = window.location.origin + '/index.html?refresh=' + Date.now();
    
    // Try to refresh the main site if it's open in another tab
    try {
        // Send a message to refresh the main site
        window.postMessage({ type: 'REFRESH_LOGOS', timestamp: Date.now() }, '*');
        
        // Also try to open the main site to force a refresh
        window.open(mainSiteUrl, '_blank');
    } catch (error) {
        console.log('Could not refresh main site automatically');
    }
    
    // Show a message to the user
    showNotification('הלוגו הועלה בהצלחה! אנא רענן את דף הבית כדי לראות את השינוי', 'success');
}

function resetLogos() {
    if (confirm('האם אתה בטוח שברצונך לאפס את הלוגואים ללוגו ברירת מחדל?')) {
        // Remove uploaded logo files
        fetch('/api/reset-logos', {
            method: 'POST'
        }).then(response => {
            if (response.ok) {
                showNotification('הלוגואים אופסו בהצלחה!', 'success');
                
                // Update previews to show fallback
                const mainPreview = document.getElementById('mainLogoPreview');
                const headerPreview = document.getElementById('headerLogoPreview');
                
                if (mainPreview) {
                    mainPreview.style.display = 'none';
                    const mainFallback = mainPreview.nextElementSibling;
                    if (mainFallback && mainFallback.classList.contains('logo-placeholder-preview')) {
                        mainFallback.style.display = 'flex';
                    }
                }
                
                if (headerPreview) {
                    headerPreview.style.display = 'none';
                    const headerFallback = headerPreview.nextElementSibling;
                    if (headerFallback && headerFallback.classList.contains('logo-placeholder-preview')) {
                        headerFallback.style.display = 'flex';
                    }
                }
                
                refreshMainSiteLogos();
            } else {
                showNotification('שגיאה באיפוס הלוגואים', 'error');
            }
        }).catch(error => {
            console.error('Error resetting logos:', error);
            showNotification('שגיאה באיפוס הלוגואים', 'error');
        });
    }
}

function downloadLogos() {
    // Create download links for current logos
    const mainLogoLink = document.createElement('a');
    mainLogoLink.href = 'uploads/logo.png';
    mainLogoLink.download = 'logo.png';
    mainLogoLink.click();
    
    const headerLogoLink = document.createElement('a');
    headerLogoLink.href = 'uploads/logo-small.png';
    headerLogoLink.download = 'logo-small.png';
    headerLogoLink.click();
}

function refreshLogoPreviews() {
    console.log('Refreshing logo previews...');
    
    // Refresh main logo preview
    const mainPreview = document.getElementById('mainLogoPreview');
    if (mainPreview) {
        mainPreview.src = 'uploads/logo.png?t=' + Date.now();
        mainPreview.style.display = 'block';
        
        const fallback = mainPreview.nextElementSibling;
        if (fallback && fallback.classList.contains('logo-placeholder-preview')) {
            fallback.style.display = 'none';
        }
    }
    
    // Refresh header logo preview
    const headerPreview = document.getElementById('headerLogoPreview');
    if (headerPreview) {
        headerPreview.src = 'uploads/logo-small.png?t=' + Date.now();
        headerPreview.style.display = 'block';
        
        const fallback = headerPreview.nextElementSibling;
        if (fallback && fallback.classList.contains('logo-placeholder-preview')) {
            fallback.style.display = 'none';
        }
    }
    
    showNotification('תצוגה מקדימה רועננה!', 'success');
}

// Test function to debug logo preview issues
function debugLogoPreview() {
    console.log('=== DEBUGGING LOGO PREVIEW ===');
    
    const mainPreview = document.getElementById('mainLogoPreview');
    const headerPreview = document.getElementById('headerLogoPreview');
    
    console.log('Main preview element:', mainPreview);
    console.log('Header preview element:', headerPreview);
    
    if (mainPreview) {
        console.log('Main preview src:', mainPreview.src);
        console.log('Main preview display:', mainPreview.style.display);
        console.log('Main preview naturalWidth:', mainPreview.naturalWidth);
        console.log('Main preview naturalHeight:', mainPreview.naturalHeight);
    }
    
    if (headerPreview) {
        console.log('Header preview src:', headerPreview.src);
        console.log('Header preview display:', headerPreview.style.display);
        console.log('Header preview naturalWidth:', headerPreview.naturalWidth);
        console.log('Header preview naturalHeight:', headerPreview.naturalHeight);
    }
    
    // Test if we can load the image directly
    const testImg = new Image();
    testImg.onload = function() {
        console.log('Test image loaded successfully:', this.width, 'x', this.height);
    };
    testImg.onerror = function() {
        console.log('Test image failed to load');
    };
    testImg.src = 'uploads/logo.png?t=' + Date.now();
}

// Color Management Functions
function initColorManagement() {
    const primaryColor = document.getElementById('primaryColor');
    const primaryColorText = document.getElementById('primaryColorText');
    const secondaryColor = document.getElementById('secondaryColor');
    const secondaryColorText = document.getElementById('secondaryColorText');
    const accentColor = document.getElementById('accentColor');
    const accentColorText = document.getElementById('accentColorText');
    const bgPrimaryColor = document.getElementById('bgPrimaryColor');
    const bgPrimaryColorText = document.getElementById('bgPrimaryColorText');
    const bgSecondaryColor = document.getElementById('bgSecondaryColor');
    const bgSecondaryColorText = document.getElementById('bgSecondaryColorText');
    const bgTertiaryColor = document.getElementById('bgTertiaryColor');
    const bgTertiaryColorText = document.getElementById('bgTertiaryColorText');
    
    const applyColorsBtn = document.getElementById('applyColorsBtn');
    const resetColorsBtn = document.getElementById('resetColorsBtn');
    const previewColorsBtn = document.getElementById('previewColorsBtn');
    
    // Load saved colors after a short delay to ensure DOM is ready
    setTimeout(() => {
        loadSavedColors();
    }, 100);
    
    // Sync color picker with text input
    if (primaryColor && primaryColorText) {
        primaryColor.addEventListener('input', () => {
            primaryColorText.value = primaryColor.value;
        });
        
        primaryColorText.addEventListener('input', () => {
            if (primaryColorText.value.match(/^#[0-9A-F]{6}$/i)) {
                primaryColor.value = primaryColorText.value;
            }
        });
    }
    
    if (secondaryColor && secondaryColorText) {
        secondaryColor.addEventListener('input', () => {
            secondaryColorText.value = secondaryColor.value;
        });
        
        secondaryColorText.addEventListener('input', () => {
            if (secondaryColorText.value.match(/^#[0-9A-F]{6}$/i)) {
                secondaryColor.value = secondaryColorText.value;
            }
        });
    }
    
    if (accentColor && accentColorText) {
        accentColor.addEventListener('input', () => {
            accentColorText.value = accentColor.value;
        });
        
        accentColorText.addEventListener('input', () => {
            if (accentColorText.value.match(/^#[0-9A-F]{6}$/i)) {
                accentColor.value = accentColorText.value;
            }
        });
    }
    
    if (bgPrimaryColor && bgPrimaryColorText) {
        bgPrimaryColor.addEventListener('input', () => {
            bgPrimaryColorText.value = bgPrimaryColor.value;
        });
        
        bgPrimaryColorText.addEventListener('input', () => {
            if (bgPrimaryColorText.value.match(/^#[0-9A-F]{6}$/i)) {
                bgPrimaryColor.value = bgPrimaryColorText.value;
            }
        });
    }
    
    if (bgSecondaryColor && bgSecondaryColorText) {
        bgSecondaryColor.addEventListener('input', () => {
            bgSecondaryColorText.value = bgSecondaryColor.value;
        });
        
        bgSecondaryColorText.addEventListener('input', () => {
            if (bgSecondaryColorText.value.match(/^#[0-9A-F]{6}$/i)) {
                bgSecondaryColor.value = bgSecondaryColorText.value;
            }
        });
    }
    
    if (bgTertiaryColor && bgTertiaryColorText) {
        bgTertiaryColor.addEventListener('input', () => {
            bgTertiaryColorText.value = bgTertiaryColor.value;
        });
        
        bgTertiaryColorText.addEventListener('input', () => {
            if (bgTertiaryColorText.value.match(/^#[0-9A-F]{6}$/i)) {
                bgTertiaryColor.value = bgTertiaryColorText.value;
            }
        });
    }
    
    // Colors are now saved with the main save button - no separate apply needed
    
    // Reset main colors
    const resetMainColorsBtn = document.getElementById('resetMainColorsBtn');
    if (resetMainColorsBtn) {
        resetMainColorsBtn.addEventListener('click', resetMainColors);
    }
    
    // Preview main colors
    const previewMainColorsBtn = document.getElementById('previewMainColorsBtn');
    if (previewMainColorsBtn) {
        previewMainColorsBtn.addEventListener('click', previewMainColors);
    }
    
    // Reset background colors
    const resetBgColorsBtn = document.getElementById('resetBgColorsBtn');
    if (resetBgColorsBtn) {
        resetBgColorsBtn.addEventListener('click', resetBgColors);
    }
    
    // Preview background colors
    const previewBgColorsBtn = document.getElementById('previewBgColorsBtn');
    if (previewBgColorsBtn) {
        previewBgColorsBtn.addEventListener('click', previewBgColors);
    }
    
    // Load colors when color sections are shown
    const mainColorsSection = document.getElementById('main-colors');
    const backgroundColorsSection = document.getElementById('background-colors');
    
    if (mainColorsSection) {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    console.log('Main colors section is visible, reloading colors...');
                    loadSavedColors();
                }
            });
        });
        observer.observe(mainColorsSection);
    }
    
    if (backgroundColorsSection) {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    console.log('Background colors section is visible, reloading colors...');
                    loadSavedColors();
                }
            });
        });
        observer.observe(backgroundColorsSection);
    }
    
    // Also try to load colors multiple times to ensure they load
    let loadAttempts = 0;
    const maxLoadAttempts = 5;
    
    function attemptLoadColors() {
        loadAttempts++;
        console.log(`Attempt ${loadAttempts} to load colors...`);
        
        const primaryColor = document.getElementById('primaryColor');
        if (primaryColor) {
            console.log('Color elements found, loading saved colors...');
            loadSavedColors();
        } else if (loadAttempts < maxLoadAttempts) {
            console.log('Color elements not found yet, retrying...');
            setTimeout(attemptLoadColors, 200);
        } else {
            console.error('Failed to find color elements after multiple attempts');
        }
    }
    
    // Start the loading attempts
    attemptLoadColors();
    
    // Safari-specific warning
    const isSafari = /^((?!chrome|android).)*safari/i.test(navigator.userAgent);
    if (isSafari) {
        console.log('Safari detected - using enhanced localStorage handling');
        
        // Check if localStorage is available
        try {
            localStorage.setItem('safari_test', 'test');
            localStorage.removeItem('safari_test');
            console.log('localStorage is working in Safari');
        } catch (error) {
            console.warn('localStorage not available in Safari (private browsing?), using sessionStorage fallback');
            showNotification('הדפדפן Safari בגלישה פרטית - הצבעים יישמרו רק לסשן הנוכחי', 'warning');
        }
    }
}

function loadSavedColors() {
    console.log('Loading saved colors...');
    
    // Safari-specific localStorage check
    let savedColors = {};
    try {
        const storedColors = localStorage.getItem('siteColors');
        console.log('Raw localStorage value:', storedColors);
        
        if (storedColors) {
            savedColors = JSON.parse(storedColors);
        }
    } catch (error) {
        console.error('Error reading from localStorage (Safari issue?):', error);
        // Try to use sessionStorage as fallback
        try {
            const sessionColors = sessionStorage.getItem('siteColors');
            if (sessionColors) {
                savedColors = JSON.parse(sessionColors);
                console.log('Using sessionStorage fallback:', savedColors);
            }
        } catch (sessionError) {
            console.error('SessionStorage also failed:', sessionError);
        }
    }
    
    console.log('Found saved colors:', savedColors);
    
    if (savedColors.primary) {
        const primaryColor = document.getElementById('primaryColor');
        const primaryColorText = document.getElementById('primaryColorText');
        if (primaryColor) {
            primaryColor.value = savedColors.primary;
            console.log('Set primary color to:', savedColors.primary);
        } else {
            console.error('Primary color element not found!');
        }
        if (primaryColorText) {
            primaryColorText.value = savedColors.primary;
            console.log('Set primary color text to:', savedColors.primary);
        } else {
            console.error('Primary color text element not found!');
        }
    }
    
    if (savedColors.secondary) {
        const secondaryColor = document.getElementById('secondaryColor');
        const secondaryColorText = document.getElementById('secondaryColorText');
        if (secondaryColor) {
            secondaryColor.value = savedColors.secondary;
            console.log('Set secondary color to:', savedColors.secondary);
        }
        if (secondaryColorText) {
            secondaryColorText.value = savedColors.secondary;
            console.log('Set secondary color text to:', savedColors.secondary);
        }
    }
    
    if (savedColors.accent) {
        const accentColor = document.getElementById('accentColor');
        const accentColorText = document.getElementById('accentColorText');
        if (accentColor) {
            accentColor.value = savedColors.accent;
            console.log('Set accent color to:', savedColors.accent);
        }
        if (accentColorText) {
            accentColorText.value = savedColors.accent;
            console.log('Set accent color text to:', savedColors.accent);
        }
    }
    
    if (savedColors.bgPrimary) {
        const bgPrimaryColor = document.getElementById('bgPrimaryColor');
        const bgPrimaryColorText = document.getElementById('bgPrimaryColorText');
        if (bgPrimaryColor) {
            bgPrimaryColor.value = savedColors.bgPrimary;
            console.log('Set bg primary color to:', savedColors.bgPrimary);
        }
        if (bgPrimaryColorText) {
            bgPrimaryColorText.value = savedColors.bgPrimary;
            console.log('Set bg primary color text to:', savedColors.bgPrimary);
        }
    }
    
    if (savedColors.bgSecondary) {
        const bgSecondaryColor = document.getElementById('bgSecondaryColor');
        const bgSecondaryColorText = document.getElementById('bgSecondaryColorText');
        if (bgSecondaryColor) {
            bgSecondaryColor.value = savedColors.bgSecondary;
            console.log('Set bg secondary color to:', savedColors.bgSecondary);
        }
        if (bgSecondaryColorText) {
            bgSecondaryColorText.value = savedColors.bgSecondary;
            console.log('Set bg secondary color text to:', savedColors.bgSecondary);
        }
    }
    
    if (savedColors.bgTertiary) {
        const bgTertiaryColor = document.getElementById('bgTertiaryColor');
        const bgTertiaryColorText = document.getElementById('bgTertiaryColorText');
        if (bgTertiaryColor) {
            bgTertiaryColor.value = savedColors.bgTertiary;
            console.log('Set bg tertiary color to:', savedColors.bgTertiary);
        }
        if (bgTertiaryColorText) {
            bgTertiaryColorText.value = savedColors.bgTertiary;
            console.log('Set bg tertiary color text to:', savedColors.bgTertiary);
        }
    }
    
    console.log('Finished loading saved colors');
}

function applyColors() {
    console.log('Applying colors...');
    
    const primaryColor = document.getElementById('primaryColor')?.value || '#00d4aa';
    const secondaryColor = document.getElementById('secondaryColor')?.value || '#0099cc';
    const accentColor = document.getElementById('accentColor')?.value || '#ffd700';
    const bgPrimaryColor = document.getElementById('bgPrimaryColor')?.value || '#667eea';
    const bgSecondaryColor = document.getElementById('bgSecondaryColor')?.value || '#764ba2';
    const bgTertiaryColor = document.getElementById('bgTertiaryColor')?.value || '#f093fb';
    
    console.log('Color values collected:', {
        primary: primaryColor,
        secondary: secondaryColor,
        accent: accentColor,
        bgPrimary: bgPrimaryColor,
        bgSecondary: bgSecondaryColor,
        bgTertiary: bgTertiaryColor
    });
    
    // Save colors to localStorage
    const colors = { 
        primary: primaryColor, 
        secondary: secondaryColor, 
        accent: accentColor,
        bgPrimary: bgPrimaryColor,
        bgSecondary: bgSecondaryColor,
        bgTertiary: bgTertiaryColor
    };
    
    console.log('Saving colors to localStorage:', colors);
    
    // Safari-compatible localStorage saving
    try {
        localStorage.setItem('siteColors', JSON.stringify(colors));
        console.log('Colors saved to localStorage successfully');
    } catch (error) {
        console.error('localStorage save failed (Safari issue?):', error);
        
        // Fallback to sessionStorage
        try {
            sessionStorage.setItem('siteColors', JSON.stringify(colors));
            console.log('Colors saved to sessionStorage as fallback');
        } catch (sessionError) {
            console.error('SessionStorage also failed:', sessionError);
            alert('שגיאה בשמירת הצבעים. ייתכן שאתה בגלישה פרטית או שיש בעיה עם הדפדפן.');
        }
    }
    
    // Apply colors to current page
    applyColorsToPage(primaryColor, secondaryColor, accentColor, bgPrimaryColor, bgSecondaryColor, bgTertiaryColor);
    
    // Send message to main site to refresh colors
    window.postMessage({
        type: 'APPLY_COLORS',
        colors: colors
    }, '*');
    
    // Also trigger a storage event to ensure main site updates
    localStorage.setItem('siteColors', JSON.stringify(colors));
    
    showNotification('הצבעים הוחלו בהצלחה!', 'success');
}

function applyColorsToPage(primary, secondary, accent, bgPrimary, bgSecondary, bgTertiary) {
    const style = document.createElement('style');
    style.id = 'dynamic-colors';
    style.textContent = `
        :root {
            --primary-color: ${primary};
            --secondary-color: ${secondary};
            --accent-color: ${accent};
            --bg-primary-color: ${bgPrimary};
            --bg-secondary-color: ${bgSecondary};
            --bg-tertiary-color: ${bgTertiary};
        }
        
        .btn-primary {
            background: linear-gradient(135deg, ${primary} 0%, ${secondary} 100%) !important;
        }
        
        .btn-primary:hover {
            box-shadow: 0 6px 20px ${primary}40 !important;
        }
        
        .btn-secondary {
            color: ${primary} !important;
            border-color: ${primary} !important;
        }
        
        .btn-secondary:hover {
            background: ${primary} !important;
        }
        
        .nav-link:hover,
        .nav-link.active {
            color: ${primary} !important;
            border-bottom-color: ${primary} !important;
        }
        
        .logo h1 {
            color: ${primary} !important;
        }
        
        .hero-tagline {
            color: ${primary} !important;
        }
        
        .process-item h3 {
            color: ${primary} !important;
        }
        
        .hero-emotional-intro {
            border-color: ${accent} !important;
        }
        
        .logo-fallback i:last-child {
            color: ${accent} !important;
        }
        
        .main-logo-placeholder {
            box-shadow: 0 10px 30px ${primary}20, 0 0 20px ${accent}10 !important;
        }
        
        .hero {
            background: linear-gradient(135deg, ${bgPrimary} 0%, ${bgSecondary} 50%, ${bgTertiary} 100%) !important;
        }
        
        .hero::before {
            background: linear-gradient(135deg, ${bgPrimary}20 0%, ${bgSecondary}20 50%, ${bgTertiary}20 100%) !important;
        }
    `;
    
    // Remove existing dynamic styles
    const existingStyle = document.getElementById('dynamic-colors');
    if (existingStyle) {
        existingStyle.remove();
    }
    
    document.head.appendChild(style);
}

function resetMainColors() {
    // Reset main colors to default
    const primaryColor = document.getElementById('primaryColor');
    const primaryColorText = document.getElementById('primaryColorText');
    const secondaryColor = document.getElementById('secondaryColor');
    const secondaryColorText = document.getElementById('secondaryColorText');
    const accentColor = document.getElementById('accentColor');
    const accentColorText = document.getElementById('accentColorText');
    
    if (primaryColor) primaryColor.value = '#00d4aa';
    if (primaryColorText) primaryColorText.value = '#00d4aa';
    if (secondaryColor) secondaryColor.value = '#0099cc';
    if (secondaryColorText) secondaryColorText.value = '#0099cc';
    if (accentColor) accentColor.value = '#ffd700';
    if (accentColorText) accentColorText.value = '#ffd700';
    
    showNotification('הצבעים הראשיים אופסו לברירת מחדל!', 'success');
}

function resetBgColors() {
    // Reset background colors to default
    const bgPrimaryColor = document.getElementById('bgPrimaryColor');
    const bgPrimaryColorText = document.getElementById('bgPrimaryColorText');
    const bgSecondaryColor = document.getElementById('bgSecondaryColor');
    const bgSecondaryColorText = document.getElementById('bgSecondaryColorText');
    const bgTertiaryColor = document.getElementById('bgTertiaryColor');
    const bgTertiaryColorText = document.getElementById('bgTertiaryColorText');
    
    if (bgPrimaryColor) bgPrimaryColor.value = '#667eea';
    if (bgPrimaryColorText) bgPrimaryColorText.value = '#667eea';
    if (bgSecondaryColor) bgSecondaryColor.value = '#764ba2';
    if (bgSecondaryColorText) bgSecondaryColorText.value = '#764ba2';
    if (bgTertiaryColor) bgTertiaryColor.value = '#f093fb';
    if (bgTertiaryColorText) bgTertiaryColorText.value = '#f093fb';
    
    showNotification('צבעי הרקע אופסו לברירת מחדל!', 'success');
}

function resetColors() {
    // Reset all colors to default
    resetMainColors();
    resetBgColors();
    
    // Remove saved colors
    localStorage.removeItem('siteColors');
    
    // Remove dynamic styles
    const existingStyle = document.getElementById('dynamic-colors');
    if (existingStyle) {
        existingStyle.remove();
    }
    
    showNotification('כל הצבעים אופסו לברירת מחדל!', 'success');
}

function previewMainColors() {
    const primaryColor = document.getElementById('primaryColor')?.value || '#00d4aa';
    const secondaryColor = document.getElementById('secondaryColor')?.value || '#0099cc';
    const accentColor = document.getElementById('accentColor')?.value || '#ffd700';
    
    // Get current background colors to maintain them
    const bgPrimaryColor = document.getElementById('bgPrimaryColor')?.value || '#667eea';
    const bgSecondaryColor = document.getElementById('bgSecondaryColor')?.value || '#764ba2';
    const bgTertiaryColor = document.getElementById('bgTertiaryColor')?.value || '#f093fb';
    
    applyColorsToPage(primaryColor, secondaryColor, accentColor, bgPrimaryColor, bgSecondaryColor, bgTertiaryColor);
    showNotification('תצוגה מקדימה של צבעים ראשיים מוחלת!', 'info');
}

function previewBgColors() {
    // Get current main colors to maintain them
    const primaryColor = document.getElementById('primaryColor')?.value || '#00d4aa';
    const secondaryColor = document.getElementById('secondaryColor')?.value || '#0099cc';
    const accentColor = document.getElementById('accentColor')?.value || '#ffd700';
    
    const bgPrimaryColor = document.getElementById('bgPrimaryColor')?.value || '#667eea';
    const bgSecondaryColor = document.getElementById('bgSecondaryColor')?.value || '#764ba2';
    const bgTertiaryColor = document.getElementById('bgTertiaryColor')?.value || '#f093fb';
    
    applyColorsToPage(primaryColor, secondaryColor, accentColor, bgPrimaryColor, bgSecondaryColor, bgTertiaryColor);
    showNotification('תצוגה מקדימה של צבעי רקע מוחלת!', 'info');
}

function previewColors() {
    const primaryColor = document.getElementById('primaryColor')?.value || '#00d4aa';
    const secondaryColor = document.getElementById('secondaryColor')?.value || '#0099cc';
    const accentColor = document.getElementById('accentColor')?.value || '#ffd700';
    const bgPrimaryColor = document.getElementById('bgPrimaryColor')?.value || '#667eea';
    const bgSecondaryColor = document.getElementById('bgSecondaryColor')?.value || '#764ba2';
    const bgTertiaryColor = document.getElementById('bgTertiaryColor')?.value || '#f093fb';
    
    applyColorsToPage(primaryColor, secondaryColor, accentColor, bgPrimaryColor, bgSecondaryColor, bgTertiaryColor);
    showNotification('תצוגה מקדימה של צבעים מוחלת!', 'info');
}

// Test color functionality
function testColorFunctionality() {
    console.log('=== TESTING COLOR FUNCTIONALITY ===');
    
    // Check if all color elements exist
    const colorElements = [
        'primaryColor', 'primaryColorText',
        'secondaryColor', 'secondaryColorText', 
        'accentColor', 'accentColorText',
        'bgPrimaryColor', 'bgPrimaryColorText',
        'bgSecondaryColor', 'bgSecondaryColorText',
        'bgTertiaryColor', 'bgTertiaryColorText'
    ];
    
    const missingElements = [];
    colorElements.forEach(id => {
        const element = document.getElementById(id);
        if (!element) {
            missingElements.push(id);
        } else {
            console.log(`${id}: ${element.value}`);
        }
    });
    
    if (missingElements.length > 0) {
        console.error('Missing color elements:', missingElements);
        alert('חסרים אלמנטים של צבעים: ' + missingElements.join(', '));
    } else {
        console.log('All color elements found!');
        
        // Test applying colors
        const testColors = {
            primary: '#ff0000',
            secondary: '#00ff00', 
            accent: '#0000ff',
            bgPrimary: '#ff00ff',
            bgSecondary: '#00ffff',
            bgTertiary: '#ffff00'
        };
        
        // Apply test colors
        applyColorsToPage(
            testColors.primary,
            testColors.secondary,
            testColors.accent,
            testColors.bgPrimary,
            testColors.bgSecondary,
            testColors.bgTertiary
        );
        
        console.log('Test colors applied!');
        alert('צבעי בדיקה הוחלו! בדוק את האתר כדי לראות את השינויים.');
    }
}

// Refresh colors on main site
function refreshMainSiteColors() {
    console.log('Refreshing colors on main site...');
    
    // Send message to main site to refresh colors
    window.postMessage({
        type: 'REFRESH_COLORS',
        timestamp: Date.now()
    }, '*');
    
    // Also trigger localStorage update
    const savedColors = JSON.parse(localStorage.getItem('siteColors') || '{}');
    if (Object.keys(savedColors).length > 0) {
        localStorage.setItem('siteColors', JSON.stringify(savedColors));
    }
    
    showNotification('הצבעים רועננו באתר הראשי!', 'success');
}

// Debug localStorage colors
function debugLocalStorageColors() {
    console.log('=== DEBUGGING STORAGE COLORS ===');
    
    // Check localStorage
    let localStorageColors = null;
    let sessionStorageColors = null;
    
    try {
        const savedColors = localStorage.getItem('siteColors');
        console.log('Raw localStorage siteColors:', savedColors);
        
        if (savedColors) {
            localStorageColors = JSON.parse(savedColors);
            console.log('Parsed localStorage colors:', localStorageColors);
        }
    } catch (error) {
        console.error('Error reading localStorage:', error);
    }
    
    // Check sessionStorage
    try {
        const sessionColors = sessionStorage.getItem('siteColors');
        console.log('Raw sessionStorage siteColors:', sessionColors);
        
        if (sessionColors) {
            sessionStorageColors = JSON.parse(sessionColors);
            console.log('Parsed sessionStorage colors:', sessionStorageColors);
        }
    } catch (error) {
        console.error('Error reading sessionStorage:', error);
    }
    
    // Check current form values
    const currentFormValues = {
        primary: document.getElementById('primaryColor')?.value,
        secondary: document.getElementById('secondaryColor')?.value,
        accent: document.getElementById('accentColor')?.value,
        bgPrimary: document.getElementById('bgPrimaryColor')?.value,
        bgSecondary: document.getElementById('bgSecondaryColor')?.value,
        bgTertiary: document.getElementById('bgTertiaryColor')?.value
    };
    console.log('Current form values:', currentFormValues);
    
    // Show comprehensive alert
    let alertMessage = '=== STORAGE DEBUG INFO ===\n\n';
    
    if (localStorageColors) {
        alertMessage += `LocalStorage: ${JSON.stringify(localStorageColors, null, 2)}\n\n`;
    } else {
        alertMessage += 'LocalStorage: No data found\n\n';
    }
    
    if (sessionStorageColors) {
        alertMessage += `SessionStorage: ${JSON.stringify(sessionStorageColors, null, 2)}\n\n`;
    } else {
        alertMessage += 'SessionStorage: No data found\n\n';
    }
    
    alertMessage += `Form Values: ${JSON.stringify(currentFormValues, null, 2)}`;
    
    alert(alertMessage);
}

// Force reload colors (available globally)
window.forceReloadColors = function() {
    console.log('Force reloading colors...');
    loadSavedColors();
};

// Force save current colors (available globally)
window.forceSaveColors = function() {
    console.log('Force saving current colors...');
    applyColors();
};

// Reset all content to default
async function resetAllContent() {
    if (!confirm('האם אתה בטוח שברצונך לאפס את כל התוכן לברירת המחדל?\n\nפעולה זו תמחק את כל השינויים ותחזיר את האתר למצבו המקורי.\n\nפעולה זו אינה הפיכה!')) {
        return;
    }
    
    console.log('Resetting all content to default...');
    
    try {
        // Reset all form inputs to default values
        resetAllFormFields();
        
        // Reset colors to default
        resetAllColors();
        
        // Reset social media to default
        resetSocialMedia();
        
        // Reset questionnaire to default
        resetQuestionnaireContent();
        
        // Reset about photo
        await resetAboutPhoto();
        
        // Clear all localStorage
        clearAllLocalStorage();
        
        // Clear all sessionStorage
        clearAllSessionStorage();
        
        // Reset main site content
        resetMainSiteContent();
        
        showNotification('כל התוכן אופס לברירת המחדל בהצלחה!', 'success');
        
        // Reload the page after a short delay to ensure everything is reset
        setTimeout(() => {
            window.location.reload();
        }, 2000);
        
    } catch (error) {
        console.error('Error resetting all content:', error);
        showNotification('שגיאה באיפוס התוכן', 'error');
    }
}

// Make reset all function available globally
window.resetAllContent = resetAllContent;

// Reset all form fields to default values
function resetAllFormFields() {
    console.log('Resetting all form fields...');
    
    // Hero section
    setElementValue('heroTitle', 'הזמן שלך לחזור לעצמך');
    setElementValue('heroSubtitle', 'תהליך רגשי עדין ומדויק לשחרור פחדים, עומס פנימי ורגשות כלואים – דרך נשימה מודעת, ליווי אישי ועבודה עם הלב.');
    setElementValue('heroEmotionalIntro', 'לפעמים אתה כבר לא יודע מה לא בסדר, אתה פשוט מרגיש שהכול נהיה כבד.\nפחות אנרגיה, פחות שקט, פחות שמחה.\nהראש רץ, הלב סגור, והגוף, כאילו שוכח איך לנשום עמוק.\nאם זה מרגיש לך מוכר, זה לא סתם.\nיש סיבה. ויש דרך אחרת.');
    setElementValue('heroTagline', 'זה לא טיפול, זו חוויה של ריפוי מבפנים, אחת ולתמיד.');
    setElementValue('primaryBtnText', '🎯 לבדוק אם זה מתאים לי');
    setElementValue('secondaryBtnText', '🔍 לחץ כאן לבדוק אם זה מתאים לך');
    
    // Process section
    setElementValue('process1Icon', '🌬️');
    setElementValue('process1Title', 'נשימה מודעת');
    setElementValue('process1Description', 'למד לנשום נכון ולשחרר מתח');
    setElementValue('process2Icon', '💝');
    setElementValue('process2Title', 'עבודה עם הלב');
    setElementValue('process2Description', 'חבר את הגוף והנפש יחד');
    setElementValue('process3Icon', '✨');
    setElementValue('process3Title', 'שחרור רגשי');
    setElementValue('process3Description', 'שחרר רגשות כלואים ותחושות שליליות');
    
    // Workshop section
    setElementValue('workshopTitle', 'סדנת נשימה וריפוי רגשי');
    setElementValue('workshopDescription', 'סדנה חווייתית ומעשית לשיפור הנשימה ושחרור רגשי');
    setElementValue('workshopDetails', 'הסדנה כוללת תרגילי נשימה, מדיטציה, ועבודה עם הגוף');
    
    // About section
    setElementValue('instructorName', 'מוטי בלזר');
    setElementValue('instructorTitle', 'מטפל בנשימה וריפוי רגשי');
    setElementValue('instructorDescription', 'מומחה בנשימה מודעת וריפוי רגשי עם ניסיון של שנים');
    
    // Pricing section
    setElementValue('earlyBirdPrice', '₪997');
    setElementValue('regularPrice', '₪1,497');
    setElementValue('paymentCount', '3');
    setElementValue('earlyBirdEndDate', '2024-12-31');
    
    console.log('All form fields reset to default');
}

// Clear all localStorage
function clearAllLocalStorage() {
    console.log('Clearing all localStorage...');
    
    const keysToRemove = [
        'neshimatlev_content',
        'siteColors',
        'socialMedia',
        'questionnaire_content',
        'questionnaire_questions',
        'admin_session',
        'admin_token',
        'admin_username'
    ];
    
    keysToRemove.forEach(key => {
        try {
            localStorage.removeItem(key);
            console.log(`Removed localStorage key: ${key}`);
        } catch (error) {
            console.error(`Error removing localStorage key ${key}:`, error);
        }
    });
}

// Clear all sessionStorage
function clearAllSessionStorage() {
    console.log('Clearing all sessionStorage...');
    
    const keysToRemove = [
        'preview_content',
        'siteColors'
    ];
    
    keysToRemove.forEach(key => {
        try {
            sessionStorage.removeItem(key);
            console.log(`Removed sessionStorage key: ${key}`);
        } catch (error) {
            console.error(`Error removing sessionStorage key ${key}:`, error);
        }
    });
}

// Reset main site content
function resetMainSiteContent() {
    console.log('Resetting main site content...');
    
    // Send message to main site to reset content
    window.postMessage({
        type: 'RESET_ALL_CONTENT',
        timestamp: Date.now()
    }, '*');
    
    // Also try to reset via localStorage change
    try {
        localStorage.setItem('neshimatlev_content', '');
        localStorage.removeItem('neshimatlev_content');
    } catch (error) {
        console.error('Error resetting main site content:', error);
    }
}

// Test color persistence (available globally)
window.testColorPersistence = function() {
    console.log('=== TESTING COLOR PERSISTENCE ===');
    
    // Set test colors
    const testColors = {
        primary: '#ff0000',
        secondary: '#00ff00',
        accent: '#0000ff',
        bgPrimary: '#ff00ff',
        bgSecondary: '#00ffff',
        bgTertiary: '#ffff00'
    };
    
    console.log('Setting test colors:', testColors);
    
    // Safari-compatible saving
    try {
        localStorage.setItem('siteColors', JSON.stringify(testColors));
        console.log('Test colors saved to localStorage');
    } catch (error) {
        console.error('localStorage failed, using sessionStorage:', error);
        sessionStorage.setItem('siteColors', JSON.stringify(testColors));
        console.log('Test colors saved to sessionStorage');
    }
    
    // Clear form values
    const colorElements = [
        'primaryColor', 'primaryColorText',
        'secondaryColor', 'secondaryColorText',
        'accentColor', 'accentColorText',
        'bgPrimaryColor', 'bgPrimaryColorText',
        'bgSecondaryColor', 'bgSecondaryColorText',
        'bgTertiaryColor', 'bgTertiaryColorText'
    ];
    
    colorElements.forEach(id => {
        const element = document.getElementById(id);
        if (element) {
            element.value = '#000000'; // Reset to black
        }
    });
    
    console.log('Form values cleared, now loading saved colors...');
    
    // Load saved colors
    setTimeout(() => {
        loadSavedColors();
        
        // Check if colors were loaded correctly
        setTimeout(() => {
            const loadedColors = {
                primary: document.getElementById('primaryColor')?.value,
                secondary: document.getElementById('secondaryColor')?.value,
                accent: document.getElementById('accentColor')?.value,
                bgPrimary: document.getElementById('bgPrimaryColor')?.value,
                bgSecondary: document.getElementById('bgSecondaryColor')?.value,
                bgTertiary: document.getElementById('bgTertiaryColor')?.value
            };
            
            console.log('Loaded colors:', loadedColors);
            
            const success = JSON.stringify(testColors) === JSON.stringify(loadedColors);
            console.log('Persistence test result:', success ? 'SUCCESS' : 'FAILED');
            
            alert(`Color persistence test: ${success ? 'SUCCESS' : 'FAILED'}\n\nExpected: ${JSON.stringify(testColors, null, 2)}\n\nLoaded: ${JSON.stringify(loadedColors, null, 2)}`);
        }, 100);
    }, 100);
};

// Add debug button to admin panel
function addDebugButton() {
    const logoActions = document.querySelector('.logo-actions');
    if (logoActions) {
        const debugBtn = document.createElement('button');
        debugBtn.id = 'debugLogoBtn';
        debugBtn.className = 'btn btn-warning';
        debugBtn.innerHTML = '<i class="fas fa-bug"></i> Debug';
        debugBtn.addEventListener('click', debugLogoPreview);
        logoActions.appendChild(debugBtn);
    }
}

// Logout functionality
document.addEventListener('DOMContentLoaded', function() {
    const logoutBtn = document.getElementById('logoutBtn');
    if (logoutBtn) {
        logoutBtn.addEventListener('click', function() {
            if (confirm('האם אתה בטוח שברצונך להתנתק?')) {
                // Clear admin session
                localStorage.removeItem('admin_session');
                localStorage.removeItem('admin_token');
                localStorage.removeItem('admin_username');
                // Redirect to main site
                window.location.href = 'index.html';
            }
        });
    }
    
    // Initialize logo management
    initLogoManagement();
    initColorManagement();
    initSocialMediaManagement();
    addDebugButton(); // Add the debug button
    
    // Ensure colors are loaded after everything is initialized
    setTimeout(() => {
        console.log('Final color loading attempt...');
        loadSavedColors();
    }, 500);
});

// Keyboard shortcuts
document.addEventListener('keydown', function(e) {
    // Ctrl/Cmd + S to save
    if ((e.ctrlKey || e.metaKey) && e.key === 's') {
        e.preventDefault();
        saveContent();
    }
    
    // Ctrl/Cmd + P to preview
    if ((e.ctrlKey || e.metaKey) && e.key === 'p') {
        e.preventDefault();
        const previewBtn = document.getElementById('previewBtn');
        if (previewBtn) {
            previewBtn.click();
        }
    }
});

// Auto-save functionality (every 30 seconds)
setInterval(() => {
    const hasChanges = document.querySelectorAll('.form-control[data-changed="true"]').length > 0;
    if (hasChanges) {
        console.log('Auto-saving changes...');
        const content = collectContent();
        localStorage.setItem('neshimatlev_content', JSON.stringify(content));
        
        // Clear changed markers
        document.querySelectorAll('.form-control[data-changed="true"]').forEach(input => {
            delete input.dataset.changed;
        });
    }
}, 30000);

// Warn before leaving if there are unsaved changes
window.addEventListener('beforeunload', function(e) {
    const hasChanges = document.querySelectorAll('.form-control[data-changed="true"]').length > 0;
    if (hasChanges) {
        e.preventDefault();
        e.returnValue = 'יש לך שינויים שלא נשמרו. האם אתה בטוח שברצונך לעזוב?';
        return e.returnValue;
    }
});

// Social Media Management
function initSocialMediaManagement() {
    // Load saved social media links
    loadSavedSocialMedia();
    
    // Add event listeners
    const saveBtn = document.getElementById('saveSocialMediaBtn');
    const resetBtn = document.getElementById('resetSocialMediaBtn');
    const testBtn = document.getElementById('testSocialMediaBtn');
    
    if (saveBtn) {
        saveBtn.addEventListener('click', saveSocialMedia);
    }
    
    if (resetBtn) {
        resetBtn.addEventListener('click', resetSocialMedia);
    }
    
    if (testBtn) {
        testBtn.addEventListener('click', testSocialMediaLinks);
    }
}

function loadSavedSocialMedia() {
    const socialMedia = JSON.parse(localStorage.getItem('socialMedia') || '{}');
    
    setElementValue('facebookUrl', socialMedia.facebook || '');
    setElementValue('instagramUrl', socialMedia.instagram || '');
    setElementValue('youtubeUrl', socialMedia.youtube || '');
    setElementValue('whatsappNumber', socialMedia.whatsapp || '');
}

// Social media is now saved with the main save button - no separate save needed

function resetSocialMedia() {
    // Clear all social media inputs
    setElementValue('facebookUrl', '');
    setElementValue('instagramUrl', '');
    setElementValue('youtubeUrl', '');
    setElementValue('whatsappNumber', '');
    
    // Clear localStorage
    localStorage.removeItem('socialMedia');
    
    // Update main site
    updateMainSiteSocialMedia({});
    
    showNotification('קישורי הרשתות החברתיות אופסו!', 'info');
}

function testSocialMediaLinks() {
    const socialMedia = {
        facebook: getElementValue('facebookUrl'),
        instagram: getElementValue('instagramUrl'),
        youtube: getElementValue('youtubeUrl'),
        whatsapp: getElementValue('whatsappNumber')
    };
    
    let testResults = [];
    
    if (socialMedia.facebook) {
        testResults.push(`פייסבוק: ${socialMedia.facebook}`);
    }
    if (socialMedia.instagram) {
        testResults.push(`אינסטגרם: ${socialMedia.instagram}`);
    }
    if (socialMedia.youtube) {
        testResults.push(`יוטיוב: ${socialMedia.youtube}`);
    }
    if (socialMedia.whatsapp) {
        testResults.push(`וואטסאפ: ${socialMedia.whatsapp}`);
    }
    
    if (testResults.length > 0) {
        alert('קישורים לבדיקה:\n\n' + testResults.join('\n'));
    } else {
        alert('אין קישורים להצגה');
    }
}

function updateMainSiteSocialMedia(socialMedia) {
    // Send message to main site to update social media links
    window.postMessage({
        type: 'UPDATE_SOCIAL_MEDIA',
        socialMedia: socialMedia
    }, '*');
}

// Photo Management Functions
function initPhotoManagement() {
    console.log('Initializing photo management...');
    
    const aboutPhotoInput = document.getElementById('aboutPhotoInput');
    const saveAboutPhotoBtn = document.getElementById('saveAboutPhotoBtn');
    const resetAboutPhotoBtn = document.getElementById('resetAboutPhotoBtn');
    const previewAboutPhotoBtn = document.getElementById('previewAboutPhotoBtn');
    
    console.log('Photo elements found:', {
        aboutPhotoInput: !!aboutPhotoInput,
        saveAboutPhotoBtn: !!saveAboutPhotoBtn,
        resetAboutPhotoBtn: !!resetAboutPhotoBtn,
        previewAboutPhotoBtn: !!previewAboutPhotoBtn
    });
    
    console.log('About photo input element:', aboutPhotoInput);
    
    // About photo upload
    if (aboutPhotoInput) {
        aboutPhotoInput.addEventListener('change', function(e) {
            console.log('About photo upload triggered');
            handleAboutPhotoUpload(e);
        });
        console.log('About photo change event listener added');
            } else {
        console.error('aboutPhotoInput element not found!');
    }
    
    // Save about photo button
    if (saveAboutPhotoBtn) {
        saveAboutPhotoBtn.addEventListener('click', function() {
            console.log('Save about photo button clicked');
            // Check if there's a current photo in the preview
            const preview = document.getElementById('aboutPhotoPreview');
            if (preview && preview.querySelector('img')) {
                // If there's already a cropped image in preview, just save it
                const img = preview.querySelector('img');
                const currentSrc = img.src;
                if (currentSrc && currentSrc.includes('uploads/')) {
                    // Extract filename from src
                    const filename = currentSrc.split('uploads/')[1].split('?')[0];
                    showNotification('התמונה כבר נשמרה!', 'success');
                    triggerMainSiteRefresh();
                } else {
                    showNotification('אנא בחר תמונה תחילה', 'error');
                }
            } else {
                showNotification('אנא בחר תמונה תחילה', 'error');
            }
        });
    }
    
    // Reset about photo button
    if (resetAboutPhotoBtn) {
        resetAboutPhotoBtn.addEventListener('click', function() {
            console.log('Reset about photo button clicked');
            resetAboutPhoto();
        });
    }
    
    // Preview about photo button
    if (previewAboutPhotoBtn) {
        previewAboutPhotoBtn.addEventListener('click', function() {
            console.log('Preview about photo button clicked');
            previewAboutPhoto();
        });
    }
    
    // Load current photo
    loadCurrentAboutPhoto();
}

// Handle about photo upload
async function handleAboutPhotoUpload(event) {
    console.log('handleAboutPhotoUpload called');
    console.log('Event:', event);
    console.log('Event target:', event.target);
    console.log('Event target files:', event.target.files);
    
    const file = event.target.files[0];
    if (!file) {
        console.log('No file selected');
        return;
    }
    
    // Validate file type
    if (!file.type.startsWith('image/')) {
        showNotification('אנא בחר קובץ תמונה בלבד', 'error');
        return;
    }
    
    // Validate file size (5MB limit)
    if (file.size > 5 * 1024 * 1024) {
        showNotification('גודל הקובץ חייב להיות פחות מ-5MB', 'error');
        return;
    }
    
    // Show cropper modal instead of uploading directly
    showCropperModal(file);
}

// Update about photo preview
function updateAboutPhotoPreview(filename) {
    console.log('Updating about photo preview with filename:', filename);
    
    const preview = document.getElementById('aboutPhotoPreview');
    if (!preview) {
        console.log('Preview element not found');
        return;
    }
    
    // Clear existing content
    preview.innerHTML = '';
    
    // Create image element
    const img = document.createElement('img');
    img.src = `uploads/${filename}?t=${Date.now()}`;
    img.alt = 'תמונת פרופיל';
    img.style.cssText = `
        width: 100%;
        height: 100%;
        object-fit: cover;
        border-radius: 50%;
    `;
    
    // Add error handling
    img.onerror = function() {
        console.log('Image failed to load, showing fallback');
        preview.innerHTML = '<i class="fas fa-user-circle"></i><span>שגיאה בטעינת התמונה</span>';
    };
    
    img.onload = function() {
        console.log('Image loaded successfully');
        // Update save button state
        updateSaveButtonState(true);
    };
    
    preview.appendChild(img);
}

// Update save button state
function updateSaveButtonState(hasImage) {
    const saveBtn = document.getElementById('saveAboutPhotoBtn');
    if (saveBtn) {
        if (hasImage) {
            saveBtn.innerHTML = '<i class="fas fa-save"></i> שמור שינויים';
            saveBtn.className = 'btn btn-success';
        } else {
            saveBtn.innerHTML = '<i class="fas fa-upload"></i> בחר תמונה';
            saveBtn.className = 'btn btn-primary';
        }
    }
}

// Load current about photo
async function loadCurrentAboutPhoto() {
    try {
        const response = await fetch('/api/content');
        if (response.ok) {
            const content = await response.json();
            if (content.aboutPhoto) {
                updateAboutPhotoPreview(content.aboutPhoto);
            } else {
                updateSaveButtonState(false);
            }
        }
    } catch (error) {
        console.error('Error loading current about photo:', error);
        updateSaveButtonState(false);
    }
}

// Reset about photo
async function resetAboutPhoto() {
    try {
        const response = await fetch('/api/remove-about-photo', {
            method: 'DELETE'
        });
        
        if (response.ok) {
            const preview = document.getElementById('aboutPhotoPreview');
            if (preview) {
                preview.innerHTML = '<i class="fas fa-user-circle"></i><span>אין תמונה</span>';
            }
            updateSaveButtonState(false);
            showNotification('התמונה אופסה לברירת מחדל', 'success');
            triggerMainSiteRefresh();
        } else {
            showNotification('שגיאה באיפוס התמונה', 'error');
        }
    } catch (error) {
        console.error('Error resetting about photo:', error);
        showNotification('שגיאה באיפוס התמונה', 'error');
    }
}

// Preview about photo
function previewAboutPhoto() {
    const preview = document.getElementById('aboutPhotoPreview');
    if (preview && preview.querySelector('img')) {
        const img = preview.querySelector('img');
        const modal = document.getElementById('previewModal');
        const modalBody = modal.querySelector('.modal-body');
        
        modalBody.innerHTML = `
            <div style="text-align: center; padding: 2rem;">
                <h3>תצוגה מקדימה של תמונת הפרופיל</h3>
                <img src="${img.src}" alt="תמונת פרופיל" style="max-width: 100%; max-height: 400px; border-radius: 50%;">
            </div>
        `;
        
        modal.classList.add('active');
    } else {
        showNotification('אין תמונה להצגה', 'warning');
    }
}

// Remove about photo (global function for HTML onclick)
function removeAboutPhoto() {
    resetAboutPhoto();
}

// Trigger main site refresh
function triggerMainSiteRefresh() {
    // Send message to main site to refresh
    window.postMessage({
        type: 'REFRESH_ABOUT_PHOTO',
        timestamp: Date.now()
    }, '*');
}

// Cropper functionality
let cropper = null;
let currentFile = null;

function showCropperModal(file) {
    currentFile = file;
    const modal = document.getElementById('cropperModal');
    const image = document.getElementById('cropperImage');
    
    // Create object URL for the file
    const objectUrl = URL.createObjectURL(file);
    image.src = objectUrl;
    
    // Show modal
    modal.style.display = 'flex';
    
    // Initialize cropper
    cropper = new Cropper(image, {
        aspectRatio: 1, // Square aspect ratio for profile photo
        viewMode: 1,
        dragMode: 'move',
        autoCropArea: 0.5, // Medium initial crop area
        restore: false,
        guides: true,
        center: true,
        highlight: true,
        cropBoxMovable: true,
        cropBoxResizable: true,
        toggleDragModeOnDblclick: false,
        ready: function() {
            // Set initial crop box to be centered and resizable
            const containerData = cropper.getContainerData();
            const size = Math.min(containerData.width, containerData.height) * 0.5;
            const left = (containerData.width - size) / 2;
            const top = (containerData.height - size) / 2;
            
            cropper.setCropBoxData({
                left: left,
                top: top,
                width: size,
                height: size
            });
        }
    });
    
    // Add event listeners
    document.getElementById('cropBtn').onclick = cropAndUpload;
    document.getElementById('cancelCropBtn').onclick = closeCropperModal;
}

function closeCropperModal() {
    const modal = document.getElementById('cropperModal');
    modal.style.display = 'none';
    
    if (cropper) {
        cropper.destroy();
        cropper = null;
    }
    
    if (currentFile) {
        URL.revokeObjectURL(currentFile);
        currentFile = null;
    }
}

async function cropAndUpload() {
    if (!cropper || !currentFile) {
        showNotification('שגיאה בחיתוך התמונה', 'error');
        return;
    }
    
    try {
        // Get cropped canvas
        const canvas = cropper.getCroppedCanvas({
            width: 400,
            height: 400,
            imageSmoothingEnabled: true,
            imageSmoothingQuality: 'high',
        });
        
        // Convert canvas to blob
        canvas.toBlob(async (blob) => {
            try {
                // Show preview of cropped image
                const previewUrl = URL.createObjectURL(blob);
                showCroppedPreview(previewUrl);
                
                // Create FormData with cropped image
                const formData = new FormData();
                formData.append('aboutPhoto', blob, currentFile.name);
                
                console.log('Uploading cropped image...');
                const response = await fetch('/api/upload-about-photo', {
                    method: 'POST',
                    body: formData
                });
                
                if (!response.ok) {
                    throw new Error(`HTTP error! status: ${response.status}`);
                }
                
                const result = await response.json();
                console.log('Upload successful:', result);
                
                // Update preview
                updateAboutPhotoPreview(result.filename);
                
                // Show success message
                showNotification('התמונה נחתכה והועלתה בהצלחה!', 'success');
                
                // Close modal
                closeCropperModal();
                
                // Refresh main site
                triggerMainSiteRefresh();
                
            } catch (error) {
                console.error('Error uploading cropped image:', error);
                showNotification('שגיאה בהעלאת התמונה החתוכה: ' + error.message, 'error');
            }
        }, 'image/jpeg', 0.9);
        
    } catch (error) {
        console.error('Error cropping image:', error);
        showNotification('שגיאה בחיתוך התמונה', 'error');
    }
}

function showCroppedPreview(imageUrl) {
    // Create a temporary preview modal
    const previewModal = document.createElement('div');
    previewModal.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: rgba(0, 0, 0, 0.8);
        display: flex;
        align-items: center;
        justify-content: center;
        z-index: 10002;
    `;
    
    previewModal.innerHTML = `
        <div style="
            background: white;
            border-radius: 12px;
            padding: 2rem;
            text-align: center;
            max-width: 400px;
            width: 90%;
        ">
            <h3 style="margin-bottom: 1rem; color: #333;">תצוגה מקדימה של התמונה החתוכה</h3>
            <div style="
                width: 200px;
                height: 200px;
                border-radius: 50%;
                overflow: hidden;
                margin: 0 auto 1rem;
                border: 3px solid #00d4aa;
            ">
                <img src="${imageUrl}" alt="תמונה חתוכה" style="
                    width: 100%;
                    height: 100%;
                    object-fit: cover;
                ">
            </div>
            <p style="color: #666; margin-bottom: 1rem;">התמונה תוצג כך בדף הפרופיל</p>
            <button onclick="this.parentElement.parentElement.remove(); URL.revokeObjectURL('${imageUrl}');" class="btn btn-primary">
                <i class="fas fa-check"></i> מעולה!
            </button>
        </div>
    `;
    
    document.body.appendChild(previewModal);
    
    // Auto-remove after 3 seconds
    setTimeout(() => {
        if (previewModal.parentElement) {
            previewModal.remove();
            URL.revokeObjectURL(imageUrl);
        }
    }, 3000);
}

// Questionnaire Submissions Management
function initQuestionnaireSubmissions() {
    console.log('Initializing questionnaire submissions management...');
    
    // Load submissions when the section is shown
    const questionnaireSection = document.getElementById('questionnaire');
    if (questionnaireSection) {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    loadQuestionnaireSubmissions();
                }
            });
        });
        observer.observe(questionnaireSection);
    }
    
    // Initialize buttons
    const refreshBtn = document.getElementById('refreshSubmissionsBtn');
    const exportBtn = document.getElementById('exportSubmissionsBtn');
    const clearBtn = document.getElementById('clearSubmissionsBtn');
    
    if (refreshBtn) {
        refreshBtn.addEventListener('click', loadQuestionnaireSubmissions);
    }
    
    if (exportBtn) {
        exportBtn.addEventListener('click', exportSubmissionsToCSV);
    }
    
    if (clearBtn) {
        clearBtn.addEventListener('click', clearAllSubmissions);
    }
}

async function loadQuestionnaireSubmissions() {
    try {
        console.log('Loading questionnaire submissions...');
        
        const token = localStorage.getItem('admin_token');
        if (!token) {
            throw new Error('No authentication token found');
        }
        
        const response = await fetch('/api/questionnaire-submissions', {
            headers: {
                'Authorization': `Bearer ${token}`
            }
        });
        
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        
        const data = await response.json();
        const submissions = data.submissions || [];
        
        console.log('Loaded submissions:', submissions);
        displayQuestionnaireSubmissions(submissions);
        
    } catch (error) {
        console.error('Error loading questionnaire submissions:', error);
        showNotification('שגיאה בטעינת השאלונים', 'error');
    }
}

function displayQuestionnaireSubmissions(submissions) {
    const container = document.getElementById('submissionsList');
    if (!container) {
        console.error('Submissions container not found');
        return;
    }
    
    if (submissions.length === 0) {
        container.innerHTML = `
            <div class="empty-state">
                <i class="fas fa-clipboard-list"></i>
                <h3>אין שאלונים עדיין</h3>
                <p>שאלונים שנשלחו יופיעו כאן</p>
            </div>
        `;
        return;
    }
    
    // Sort submissions by date (newest first)
    submissions.sort((a, b) => new Date(b.submittedAt) - new Date(a.submittedAt));
    
    container.innerHTML = submissions.map((submission, index) => `
        <div class="submission-card" data-id="${submission.id}">
            <div class="submission-header">
                <h4>שאלון #${submissions.length - index}</h4>
                <span class="submission-date">${formatDate(submission.submittedAt)}</span>
            </div>
            
            <div class="submission-content">
                <div class="submission-field">
                    <strong>שם:</strong> ${submission.name || 'לא צוין'}
                </div>
                <div class="submission-field">
                    <strong>טלפון:</strong> ${submission.phone || 'לא צוין'}
                </div>
                <div class="submission-field">
                    <strong>אימייל:</strong> ${submission.email || 'לא צוין'}
                </div>
                
                ${submission.feelings && submission.feelings.length > 0 ? `
                    <div class="submission-field">
                        <strong>רגשות:</strong>
                        <ul class="feelings-list">
                            ${submission.feelings.map(feeling => `<li>${feeling}</li>`).join('')}
                        </ul>
                    </div>
                ` : ''}
                
                ${submission.feelings_other ? `
                    <div class="submission-field">
                        <strong>רגשות נוספים:</strong> ${submission.feelings_other}
                    </div>
                ` : ''}
                
                ${submission.pastExperiences ? `
                    <div class="submission-field">
                        <strong>חוויות עבר:</strong> ${submission.pastExperiences}
                    </div>
                ` : ''}
                
                ${submission.emotionsSpace ? `
                    <div class="submission-field">
                        <strong>מקום רגשות:</strong> ${submission.emotionsSpace}
                    </div>
                ` : ''}
                
                ${submission.previousTherapy ? `
                    <div class="submission-field">
                        <strong>טיפולים קודמים:</strong> ${submission.previousTherapy}
                    </div>
                ` : ''}
                
                ${submission.currentNeeds ? `
                    <div class="submission-field">
                        <strong>צרכים נוכחיים:</strong> ${submission.currentNeeds}
                    </div>
                ` : ''}
                
                ${submission.desiredOutcome ? `
                    <div class="submission-field">
                        <strong>תוצאה רצויה:</strong> ${submission.desiredOutcome}
                    </div>
                ` : ''}
                
                ${submission.availability ? `
                    <div class="submission-field">
                        <strong>זמינות:</strong> ${submission.availability}
                    </div>
                ` : ''}
            </div>
            
            <div class="submission-actions">
                <button class="btn btn-sm btn-danger" onclick="deleteSubmission('${submission.id}')">
                    <i class="fas fa-trash"></i> מחק
                </button>
            </div>
        </div>
    `).join('');
}

function formatDate(dateString) {
    const date = new Date(dateString);
    return date.toLocaleDateString('he-IL', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
    });
}

async function deleteSubmission(submissionId) {
    if (!confirm('האם אתה בטוח שברצונך למחוק שאלון זה?')) {
        return;
    }
    
    try {
        const token = localStorage.getItem('admin_token');
        if (!token) {
            throw new Error('No authentication token found');
        }
        
        const response = await fetch(`/api/questionnaire-submissions/${submissionId}`, {
            method: 'DELETE',
            headers: {
                'Authorization': `Bearer ${token}`
            }
        });
        
        if (response.ok) {
            showNotification('השאלון נמחק בהצלחה', 'success');
            loadQuestionnaireSubmissions(); // Reload the list
        } else {
            throw new Error('Failed to delete submission');
        }
    } catch (error) {
        console.error('Error deleting submission:', error);
        showNotification('שגיאה במחיקת השאלון', 'error');
    }
}

function exportSubmissionsToCSV() {
    // This would need to be implemented on the server side
    showNotification('ייצוא ל-CSV יושק בקרוב', 'info');
}

async function clearAllSubmissions() {
    if (!confirm('האם אתה בטוח שברצונך למחוק את כל השאלונים? פעולה זו אינה הפיכה.')) {
        return;
    }
    
    try {
        const token = localStorage.getItem('admin_token');
        if (!token) {
            throw new Error('No authentication token found');
        }
        
        const response = await fetch('/api/questionnaire-submissions', {
            method: 'DELETE',
            headers: {
                'Authorization': `Bearer ${token}`
            }
        });
        
        if (response.ok) {
            showNotification('כל השאלונים נמחקו בהצלחה', 'success');
            loadQuestionnaireSubmissions(); // Reload the list
        } else {
            throw new Error('Failed to clear submissions');
        }
    } catch (error) {
        console.error('Error clearing submissions:', error);
        showNotification('שגיאה במחיקת השאלונים', 'error');
    }
}

// Questionnaire Editor Management
function initQuestionnaireEditor() {
    console.log('Initializing questionnaire editor...');
    
    // Load questionnaire content when the section is shown
    const questionnaireEditorSection = document.getElementById('questionnaire-editor');
    if (questionnaireEditorSection) {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    loadQuestionnaireContent();
                }
            });
        });
        observer.observe(questionnaireEditorSection);
    }
    
    // Initialize buttons
    const saveBtn = document.getElementById('saveQuestionnaireBtn');
    const resetBtn = document.getElementById('resetQuestionnaireBtn');
    const previewBtn = document.getElementById('previewQuestionnaireBtn');
    
    if (saveBtn) {
        saveBtn.addEventListener('click', saveQuestionnaireContent);
    }
    
    if (resetBtn) {
        resetBtn.addEventListener('click', resetQuestionnaireContent);
    }
    
    if (previewBtn) {
        previewBtn.addEventListener('click', previewQuestionnaire);
    }
}

async function loadQuestionnaireContent() {
    try {
        console.log('Loading questionnaire content...');
        
        // Load from localStorage first (for fallback)
        const content = JSON.parse(localStorage.getItem('questionnaire_content') || '{}');
        const questions = JSON.parse(localStorage.getItem('questionnaire_questions') || '[]');
        
        // Populate form fields
        populateQuestionnaireForm(content, questions);
        
        console.log('Questionnaire content loaded:', content, questions);
        
    } catch (error) {
        console.error('Error loading questionnaire content:', error);
        showNotification('שגיאה בטעינת תוכן השאלון', 'error');
    }
}

function populateQuestionnaireForm(content, questions) {
    // Populate header content
    if (content.title) document.getElementById('questionnaireTitle').value = content.title;
    if (content.subtitle) document.getElementById('questionnaireSubtitle').value = content.subtitle;
    if (content.intro) document.getElementById('questionnaireIntro').value = content.intro;
    if (content.description) document.getElementById('questionnaireDescription').value = content.description;
    if (content.privacyNote) document.getElementById('privacyNote').value = content.privacyNote;
    
    // Populate closing messages
    if (content.closing) {
        if (content.closing.thanks) document.getElementById('closingThanks').value = content.closing.thanks;
        if (content.closing.encouragement) document.getElementById('closingEncouragement').value = content.closing.encouragement;
        if (content.closing.followup) document.getElementById('closingFollowup').value = content.closing.followup;
    }
    
    // Populate questions
    displayQuestions(questions);
}

function displayQuestions(questions) {
    const container = document.getElementById('questionsContainer');
    if (!container) {
        console.error('Questions container not found');
        return;
    }
    
    if (questions.length === 0) {
        // Load default questions if none exist
        const defaultQuestions = [
            {
                id: 'name',
                type: 'text',
                label: 'שם מלא',
                required: true,
                placeholder: 'הכנס את שמך המלא'
            },
            {
                id: 'phone',
                type: 'tel',
                label: 'טלפון / וואטסאפ',
                required: true,
                placeholder: 'הכנס מספר טלפון'
            },
            {
                id: 'email',
                type: 'email',
                label: 'אימייל (אם יש)',
                required: false,
                placeholder: 'הכנס כתובת אימייל'
            },
            {
                id: 'feelings',
                type: 'checkbox',
                label: 'איך אתה מרגיש בתקופה האחרונה? (סמן כל מה שרלוונטי)',
                required: false,
                options: [
                    'עומס רגשי',
                    'קושי לנשום עמוק',
                    'חרדות / פחדים',
                    'תחושת תקיעות או בלבול',
                    'עצב / כעס / רגשות לא מוסברים',
                    'קושי להרגיש שמחה / חיבור לעצמי'
                ]
            },
            {
                id: 'pastExperiences',
                type: 'textarea',
                label: 'האם חווית טראומות, משברים או אתגרים משמעותיים בעבר? (אפשר לפרט)',
                required: false,
                placeholder: 'ספר על חוויות עבר משמעותיות...'
            },
            {
                id: 'emotionsSpace',
                type: 'textarea',
                label: 'האם אתה מרגיש שהרגש שלך מקבל מספיק מקום ביומיום?',
                required: false,
                placeholder: 'ספר על מקום הרגשות בחייך...'
            },
            {
                id: 'previousTherapy',
                type: 'textarea',
                label: 'האם התנסית בעבר בטיפול רגשי / נשימה / NLP / גוף-נפש?',
                required: false,
                placeholder: 'ספר על טיפולים קודמים...'
            },
            {
                id: 'currentNeeds',
                type: 'textarea',
                label: 'מה אתה מרגיש שאתה צריך כרגע?',
                required: false,
                placeholder: 'ספר על הצרכים הנוכחיים שלך...'
            },
            {
                id: 'desiredOutcome',
                type: 'textarea',
                label: 'מה היית רוצה שיקרה בעקבות תהליך כזה?',
                required: false,
                placeholder: 'ספר על התוצאות הרצויות...'
            },
            {
                id: 'availability',
                type: 'textarea',
                label: 'מתי אתה פנוי לשיחת היכרות קצרה (15 דק\', טלפונית / זום)?',
                required: false,
                placeholder: 'ציין זמנים פנויים...'
            }
        ];
        
        localStorage.setItem('questionnaire_questions', JSON.stringify(defaultQuestions));
        questions = defaultQuestions;
    }
    
    container.innerHTML = questions.map((question, index) => createQuestionEditorHTML(question, index)).join('');
    
    // Add event listeners to the new elements
    addQuestionEditorEventListeners();
}

function createQuestionEditorHTML(question, index) {
    const questionId = question.id || `question_${index}`;
    const questionType = question.type || 'text';
    const questionLabel = question.label || '';
    const questionPlaceholder = question.placeholder || '';
    const questionRequired = question.required || false;
    const questionOptions = question.options || [];
    
    let optionsHTML = '';
    if (questionType === 'checkbox' || questionType === 'radio') {
        optionsHTML = questionOptions.map((option, optionIndex) => `
            <div class="option-item">
                <input type="text" class="form-control option-text" value="${option}" placeholder="אפשרות ${optionIndex + 1}">
                <button type="button" class="btn btn-danger btn-sm remove-option" onclick="removeOption(this)">
                    <i class="fas fa-trash"></i>
                </button>
            </div>
        `).join('');
        
        optionsHTML += `
            <button type="button" class="btn btn-secondary btn-sm add-option" onclick="addOption(this)">
                <i class="fas fa-plus"></i> הוסף אפשרות
            </button>
        `;
    }
    
    return `
        <div class="question-editor-item" data-index="${index}">
            <div class="question-header">
                <h4>שאלה ${index + 1}</h4>
                <div class="question-actions">
                    <button type="button" class="btn btn-danger btn-sm" onclick="removeQuestion(${index})">
                        <i class="fas fa-trash"></i> מחק
                    </button>
                    <button type="button" class="btn btn-secondary btn-sm" onclick="moveQuestion(${index}, -1)" ${index === 0 ? 'disabled' : ''}>
                        <i class="fas fa-arrow-up"></i>
                    </button>
                    <button type="button" class="btn btn-secondary btn-sm" onclick="moveQuestion(${index}, 1)" ${index === 0 ? 'disabled' : ''}>
                        <i class="fas fa-arrow-down"></i>
                    </button>
                </div>
            </div>
            
            <div class="question-content">
                <div class="form-group">
                    <label>מזהה השאלה:</label>
                    <input type="text" class="form-control question-id" value="${questionId}" placeholder="מזהה ייחודי">
                </div>
                
                <div class="form-group">
                    <label>סוג השאלה:</label>
                    <select class="form-control question-type" onchange="updateQuestionType(this)">
                        <option value="text" ${questionType === 'text' ? 'selected' : ''}>טקסט</option>
                        <option value="email" ${questionType === 'email' ? 'selected' : ''}>אימייל</option>
                        <option value="tel" ${questionType === 'tel' ? 'selected' : ''}>טלפון</option>
                        <option value="textarea" ${questionType === 'textarea' ? 'selected' : ''}>אזור טקסט</option>
                        <option value="checkbox" ${questionType === 'checkbox' ? 'selected' : ''}>בחירה מרובה</option>
                        <option value="radio" ${questionType === 'radio' ? 'selected' : ''}>בחירה יחידה</option>
                    </select>
                </div>
                
                <div class="form-group">
                    <label>כותרת השאלה:</label>
                    <input type="text" class="form-control question-label" value="${questionLabel}" placeholder="כותרת השאלה">
                </div>
                
                <div class="form-group">
                    <label>טקסט מיקום:</label>
                    <input type="text" class="form-control question-placeholder" value="${questionPlaceholder}" placeholder="טקסט שיופיע בתוך השדה">
                </div>
                
                <div class="form-group">
                    <label>
                        <input type="checkbox" class="question-required" ${questionRequired ? 'checked' : ''}>
                        שדה חובה
                    </label>
                </div>
                
                <div class="question-options" style="display: ${(questionType === 'checkbox' || questionType === 'radio') ? 'block' : 'none'};">
                    <label>אפשרויות:</label>
                    <div class="options-container">
                        ${optionsHTML}
                    </div>
                </div>
            </div>
        </div>
    `;
}

function addQuestionEditorEventListeners() {
    // Add event listeners for question type changes
    document.querySelectorAll('.question-type').forEach(select => {
        select.addEventListener('change', function() {
            updateQuestionType(this);
        });
    });
}

function updateQuestionType(select) {
    const questionItem = select.closest('.question-editor-item');
    const optionsContainer = questionItem.querySelector('.question-options');
    const optionsContainerInner = questionItem.querySelector('.options-container');
    
    if (select.value === 'checkbox' || select.value === 'radio') {
        optionsContainer.style.display = 'block';
        if (!optionsContainerInner.children.length) {
            optionsContainerInner.innerHTML = `
                <div class="option-item">
                    <input type="text" class="form-control option-text" placeholder="אפשרות 1">
                    <button type="button" class="btn btn-danger btn-sm remove-option" onclick="removeOption(this)">
                        <i class="fas fa-trash"></i>
                    </button>
                </div>
                <button type="button" class="btn btn-secondary btn-sm add-option" onclick="addOption(this)">
                    <i class="fas fa-plus"></i> הוסף אפשרות
                </button>
            `;
        }
    } else {
        optionsContainer.style.display = 'none';
    }
}

function addOption(button) {
    const optionsContainer = button.previousElementSibling || button.parentElement.querySelector('.options-container');
    const optionCount = optionsContainer.querySelectorAll('.option-item').length;
    
    const optionHTML = `
        <div class="option-item">
            <input type="text" class="form-control option-text" placeholder="אפשרות ${optionCount + 1}">
            <button type="button" class="btn btn-danger btn-sm remove-option" onclick="removeOption(this)">
                <i class="fas fa-trash"></i>
            </button>
        </div>
    `;
    
    button.insertAdjacentHTML('beforebegin', optionHTML);
}

function removeOption(button) {
    button.closest('.option-item').remove();
}

function removeQuestion(index) {
    if (confirm('האם אתה בטוח שברצונך למחוק שאלה זו?')) {
        const questionItems = document.querySelectorAll('.question-editor-item');
        if (questionItems[index]) {
            questionItems[index].remove();
            reorderQuestionNumbers();
        }
    }
}

function moveQuestion(index, direction) {
    const questionItems = document.querySelectorAll('.question-editor-item');
    const newIndex = index + direction;
    
    if (newIndex >= 0 && newIndex < questionItems.length) {
        const currentItem = questionItems[index];
        const targetItem = questionItems[newIndex];
        
        if (direction > 0) {
            targetItem.parentNode.insertBefore(currentItem, targetItem.nextSibling);
        } else {
            targetItem.parentNode.insertBefore(currentItem, targetItem);
        }
        
        reorderQuestionNumbers();
    }
}

function reorderQuestionNumbers() {
    document.querySelectorAll('.question-editor-item').forEach((item, index) => {
        const header = item.querySelector('.question-header h4');
        if (header) {
            header.textContent = `שאלה ${index + 1}`;
        }
        item.dataset.index = index;
    });
}

function addNewQuestion() {
    const container = document.getElementById('questionsContainer');
    const questionCount = container.querySelectorAll('.question-editor-item').length;
    
    const newQuestion = {
        id: `question_${questionCount}`,
        type: 'text',
        label: '',
        placeholder: '',
        required: false,
        options: []
    };
    
    const questionHTML = createQuestionEditorHTML(newQuestion, questionCount);
    container.insertAdjacentHTML('beforeend', questionHTML);
    
    addQuestionEditorEventListeners();
}

// Questionnaire content is now saved with the main save button - no separate save needed

function collectQuestionsFromForm() {
    const questions = [];
    const questionItems = document.querySelectorAll('.question-editor-item');
    
    questionItems.forEach((item, index) => {
        const question = {
            id: item.querySelector('.question-id').value,
            type: item.querySelector('.question-type').value,
            label: item.querySelector('.question-label').value,
            placeholder: item.querySelector('.question-placeholder').value,
            required: item.querySelector('.question-required').checked,
            options: []
        };
        
        // Collect options for checkbox/radio questions
        if (question.type === 'checkbox' || question.type === 'radio') {
            const optionTexts = item.querySelectorAll('.option-text');
            optionTexts.forEach(optionInput => {
                if (optionInput.value.trim()) {
                    question.options.push(optionInput.value.trim());
                }
            });
        }
        
        questions.push(question);
    });
    
    return questions;
}

function resetQuestionnaireContent() {
    if (confirm('האם אתה בטוח שברצונך לאפס את תוכן השאלון לברירת המחדל? פעולה זו אינה הפיכה.')) {
        localStorage.removeItem('questionnaire_content');
        localStorage.removeItem('questionnaire_questions');
        loadQuestionnaireContent();
        showNotification('תוכן השאלון אופס לברירת המחדל', 'success');
    }
}

function previewQuestionnaire() {
    // Open questionnaire page in new tab for preview
    window.open('questionnaire.html', '_blank');
}

// Initialize questionnaire editor when admin panel loads
document.addEventListener('DOMContentLoaded', function() {
    if (document.getElementById('questionnaire-editor')) {
        initQuestionnaireEditor();
    }
});

 