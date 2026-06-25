// Interactive JavaScript features for the Lumi Landing Page

document.addEventListener('DOMContentLoaded', () => {
  initFAQ();
  initDemoStepper();
  initMobileMenu();
});

// FAQ Accordion Handler
function initFAQ() {
  const faqQuestions = document.querySelectorAll('.faq-question');
  
  faqQuestions.forEach(question => {
    question.addEventListener('click', () => {
      const currentItem = question.closest('.faq-item');
      
      // Close other items if desired
      document.querySelectorAll('.faq-item').forEach(item => {
        if (item !== currentItem && item.classList.contains('active')) {
          item.classList.remove('active');
        }
      });
      
      // Toggle current item
      currentItem.classList.toggle('active');
    });
  });
}

// Interactive Stepper Handler
function initDemoStepper() {
  const stepButtons = document.querySelectorAll('.step-btn');
  const chatSteps = document.querySelectorAll('.chat-step');
  
  stepButtons.forEach(button => {
    button.addEventListener('click', () => {
      const stepNumber = button.getAttribute('data-step');
      
      // Update buttons
      stepButtons.forEach(btn => btn.classList.remove('active'));
      button.classList.add('active');
      
      // Update visible chats
      chatSteps.forEach(step => {
        step.classList.remove('active');
        if (step.id === `chat-step-${stepNumber}`) {
          step.classList.add('active');
        }
      });
    });
  });
}

// Mobile Menu Handler
function initMobileMenu() {
  const menuToggle = document.querySelector('.menu-toggle');
  const navLinks = document.querySelector('.nav-links');
  const navCta = document.querySelector('.nav-cta');
  const navbar = document.querySelector('.navbar');
  
  if (menuToggle) {
    menuToggle.addEventListener('click', () => {
      const isActive = navLinks.style.display === 'flex';
      
      if (isActive) {
        navLinks.style.display = '';
        if (navCta) navCta.style.display = '';
        menuToggle.classList.remove('open');
      } else {
        navLinks.style.display = 'flex';
        navLinks.style.flexDirection = 'column';
        navLinks.style.position = 'absolute';
        navLinks.style.top = '100%';
        navLinks.style.left = '0';
        navLinks.style.width = '100%';
        navLinks.style.backgroundColor = 'var(--bg-primary)';
        navLinks.style.borderBottom = '1px solid var(--border-color)';
        navLinks.style.padding = '20px';
        navLinks.style.gap = '20px';
        navLinks.style.zIndex = '999';
        
        if (navCta) {
          navCta.style.display = 'block';
          navCta.style.position = 'absolute';
          navCta.style.top = '240px';
          navCta.style.left = '20px';
          navCta.style.zIndex = '1000';
        }
        
        menuToggle.classList.add('open');
      }
    });
  }
}
