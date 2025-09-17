
document.addEventListener('DOMContentLoaded', function() {
    console.log('🚀 Portfólio carregado!');
    
   
    initThemeToggle();
    initSmoothScrolling();
    initSkillsAnimation();
    initFormHandling();
});


function initThemeToggle() {
    const themeToggle = document.getElementById('themeToggle');
    const body = document.body;
    const icon = themeToggle.querySelector('i');
  
    const savedTheme = localStorage.getItem('theme') || 'light';
    setTheme(savedTheme);
    
    themeToggle.addEventListener('click', function() {
        const currentTheme = body.getAttribute('data-theme');
        const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
        setTheme(newTheme);
        console.log('🎨 Tema:', newTheme);
    });
    
    function setTheme(theme) {
        body.setAttribute('data-theme', theme);
        icon.className = theme === 'dark' ? 'bi bi-sun-fill' : 'bi bi-moon-fill';
        localStorage.setItem('theme', theme);
    }
}


function initSmoothScrolling() {
    const links = document.querySelectorAll('.smooth-scroll');
    
    links.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);
            
            if (targetElement) {
                const navbarHeight = 80;
                const targetPosition = targetElement.offsetTop - navbarHeight;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
                
                console.log('⚡ Navegando para:', targetId);
            }
        });
    });
}


function initSkillsAnimation() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const progressBars = entry.target.querySelectorAll('.progress-bar');
                progressBars.forEach(bar => {
                    const skill = bar.getAttribute('data-skill');
                    setTimeout(() => {
                        bar.style.width = skill + '%';
                        bar.style.transition = 'width 1.5s ease-in-out';
                    }, 200);
                });
            }
        });
    }, { threshold: 0.5 });
    
    const skillsSection = document.querySelector('#skills');
    if (skillsSection) {
        observer.observe(skillsSection);
    }
}


function initFormHandling() {
    const form = document.getElementById('contactForm');
    
    if (form) {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const button = form.querySelector('button[type="submit"]');
            const originalText = button.innerHTML;
            
           
            button.innerHTML = '<span class="spinner-border spinner-border-sm me-2"></span>Enviando...';
            button.disabled = true;
            
        
            setTimeout(() => {
         
                form.reset();
                button.innerHTML = originalText;
                button.disabled = false;
                
                showSuccessAlert();
                console.log('📧 Formulário enviado!');
            }, 2000);
        });
    }
}

function showSuccessAlert() {
   
    const alertHTML = `
        <div class="alert alert-success alert-dismissible fade show position-fixed top-0 start-50 translate-middle-x mt-3" style="z-index: 9999;" role="alert">
            <i class="bi bi-check-circle me-2"></i>
            Mensagem enviada com sucesso!
            <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
        </div>
    `;
    
    document.body.insertAdjacentHTML('afterbegin', alertHTML);
    
   
    setTimeout(() => {
        const alert = document.querySelector('.alert');
        if (alert) alert.remove();
    }, 5000);
}