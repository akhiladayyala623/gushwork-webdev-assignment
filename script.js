document.addEventListener('DOMContentLoaded', () => {
    // --- Sticky Header Logic ---
    const stickyHeader = document.getElementById('sticky-header');
    const hero = document.querySelector('.hero');
    let lastScrollTop = 0;

    window.addEventListener('scroll', () => {
        const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
        const heroHeight = hero.offsetHeight;

        if (scrollTop > heroHeight) {
            if (scrollTop > lastScrollTop) {
                // Scrolling down
                stickyHeader.classList.add('visible');
            } else {
                // Scrolling up
                stickyHeader.classList.remove('visible');
            }
        } else {
            stickyHeader.classList.remove('visible');
        }
        lastScrollTop = scrollTop <= 0 ? 0 : scrollTop;
    }, { passive: true });


    // --- FAQ Accordion Logic ---
    const faqItems = document.querySelectorAll('.faq-item');
    faqItems.forEach(item => {
        const question = item.querySelector('.faq-question');
        question.addEventListener('click', () => {
            const isActive = item.classList.contains('active');
            
            // Close all other items
            faqItems.forEach(otherItem => {
                otherItem.classList.remove('active');
                otherItem.querySelector('.faq-icon').textContent = '+';
            });

            if (!isActive) {
                item.classList.add('active');
                item.querySelector('.faq-icon').textContent = '−';
            }
        });
    });


    // --- Manufacturing Process Carousel Logic ---
    const processData = [
        {
            step: "Raw Material",
            title: "High-Grade Raw Material Selection",
            desc: "Vacuum sizing tanks ensure precise outer diameter while internal pressure maintains perfect roundness and wall thickness uniformity.",
            features: ["PE100 grade material", "Optimal molecular weight distribution"],
            img: "https://picsum.photos/seed/process1/600/400"
        },
        {
            step: "Extrusion",
            title: "Precision Extrusion Process",
            desc: "Advanced extrusion lines melt and shape the HDPE material with extreme precision to ensure uniform wall thickness.",
            features: ["High-torque extruders", "Precise temperature control"],
            img: "https://picsum.photos/seed/process2/600/400"
        },
        {
            step: "Cooling",
            title: "Controlled Cooling Stage",
            desc: "Rapid cooling in water baths stabilizes the pipe structure and sets the final dimensions.",
            features: ["Multi-stage cooling", "Uniform heat dissipation"],
            img: "https://picsum.photos/seed/process3/600/400"
        },
        {
            step: "Sizing",
            title: "Accurate Sizing & Calibration",
            desc: "Calibration sleeves ensure the pipe meets exact diameter specifications within tight tolerances.",
            features: ["Vacuum calibration", "Real-time monitoring"],
            img: "https://picsum.photos/seed/process4/600/400"
        }
    ];

    let currentProcessIndex = 0;
    const steps = document.querySelectorAll('.step');
    const procTitle = document.querySelector('.process-text h3');
    const procDesc = document.querySelector('.process-text p');
    const procImg = document.getElementById('process-img');
    const procPrev = document.getElementById('proc-prev');
    const procNext = document.getElementById('proc-next');

    const updateProcess = (index) => {
        const data = processData[index];
        
        // Update UI
        procTitle.textContent = data.title;
        procDesc.textContent = data.desc;
        procImg.src = data.img;
        procImg.setAttribute('data-zoom', data.img.replace('600/400', '1200/800'));

        // Update steps
        steps.forEach((s, i) => {
            s.classList.toggle('active', i === index);
        });
    };

    procNext.addEventListener('click', () => {
        currentProcessIndex = (currentProcessIndex + 1) % processData.length;
        updateProcess(currentProcessIndex);
    });

    procPrev.addEventListener('click', () => {
        currentProcessIndex = (currentProcessIndex - 1 + processData.length) % processData.length;
        updateProcess(currentProcessIndex);
    });

    steps.forEach((step, index) => {
        step.addEventListener('click', () => {
            if (index < processData.length) {
                currentProcessIndex = index;
                updateProcess(index);
            }
        });
    });


    // --- Image Zoom Logic ---
    const zoomContainer = document.querySelector('.zoom-container');
    const img = document.getElementById('process-img');
    const lens = document.querySelector('.zoom-lens');
    const resultBox = document.getElementById('zoom-result');

    const initZoom = () => {
        zoomContainer.addEventListener('mouseenter', () => {
            if (window.innerWidth > 1024) {
                lens.style.display = 'block';
                resultBox.style.display = 'block';
                resultBox.style.backgroundImage = `url('${img.getAttribute('data-zoom')}')`;
            }
        });

        zoomContainer.addEventListener('mouseleave', () => {
            lens.style.display = 'none';
            resultBox.style.display = 'none';
        });

        zoomContainer.addEventListener('mousemove', (e) => {
            if (window.innerWidth <= 1024) return;

            const rect = zoomContainer.getBoundingClientRect();
            
            // Calculate lens position
            let x = e.pageX - rect.left - window.pageXOffset;
            let y = e.pageY - rect.top - window.pageYOffset;

            // Offset lens to center on cursor
            x = x - (lens.offsetWidth / 2);
            y = y - (lens.offsetHeight / 2);

            // Prevent lens from going outside image
            if (x > img.width - lens.offsetWidth) x = img.width - lens.offsetWidth;
            if (x < 0) x = 0;
            if (y > img.height - lens.offsetHeight) y = img.height - lens.offsetHeight;
            if (y < 0) y = 0;

            lens.style.left = x + 'px';
            lens.style.top = y + 'px';

            // Calculate zoom ratio
            const cx = resultBox.offsetWidth / lens.offsetWidth;
            const cy = resultBox.offsetHeight / lens.offsetHeight;

            // Set background position for result box
            resultBox.style.backgroundSize = (img.width * cx) + 'px ' + (img.height * cy) + 'px';
            resultBox.style.backgroundPosition = `-${x * cx}px -${y * cy}px`;
        });
    };

    initZoom();


    // --- Mobile Menu Toggle ---
    const mobileToggle = document.getElementById('mobile-toggle');
    const navLinks = document.querySelector('.nav-links');

    mobileToggle.addEventListener('click', () => {
        // Toggle mobile menu visibility (simplified for demo)
        alert('Mobile menu toggled! In a production app, this would open a side menu.');
    });
});
