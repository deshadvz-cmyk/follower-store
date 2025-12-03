const carousel = document.getElementById('service-carousel-container');
    const cards = Array.from(carousel.getElementsByClassName('service-card'));
    const socialIcons = document.querySelectorAll('.social-icons-services .social-box');
    const dotsContainer = document.getElementById('carousel-dots');
    
    let activeIndex = 0; // index of the current visible card

    // 1. إنشاء النقاط (Dots) تلقائياً
    cards.forEach((card, index) => {
        const dot = document.createElement('span');
        dot.classList.add('dot');
        if (index === 0) {
            dot.classList.add('active');
        }
        dot.addEventListener('click', () => {
            scrollToCard(index);
        });
        dotsContainer.appendChild(dot);
    });

    const dots = Array.from(dotsContainer.getElementsByClassName('dot'));

    // 2. وظيفة التمرير إلى البطاقة المطلوبة
    function scrollToCard(index) {
        if (index >= 0 && index < cards.length) {
            cards[index].scrollIntoView({
                behavior: 'smooth',
                block: 'nearest',
                inline: 'center'
            });
            activeIndex = index;
            updateUI(index);
        }
    }

    // 3. وظيفة تحديث الأيقونات والنقاط النشطة
    function updateUI(index) {
        // تحديث النقاط
        dots.forEach((dot, i) => {
            dot.classList.toggle('active', i === index);
        });
        
        // تحديث الأيقونات العلوية
        socialIcons.forEach((icon, i) => {
            // بما أن الأيقونات مرتبة بشكل معكوس (RTL)، نحسب المؤشر الصحيح
            const reversedIndex = cards.length - 1 - index;
            icon.classList.toggle('active', i === reversedIndex);
        });
    }

    // 4. وظيفة التنقل بالأسهم
    window.moveCarousel = (direction) => {
        const newIndex = activeIndex + direction;
        scrollToCard(newIndex);
    };

    // 5. ربط الأيقونات العلوية بالتمرير
    socialIcons.forEach((icon, i) => {
        icon.addEventListener('click', () => {
            // حساب مؤشر البطاقة الصحيح (بسبب الترتيب المعكوس في الـ HTML)
            const targetIndex = cards.length - 1 - i; 
            scrollToCard(targetIndex);
        });
    });

    // 6. مراقبة التمرير اليدوي لتحديث الـ UI
    let scrollTimeout;
    carousel.addEventListener('scroll', () => {
        clearTimeout(scrollTimeout);
        scrollTimeout = setTimeout(() => {
            // حساب أقرب بطاقة لمركز الرؤية
            const scrollCenter = carousel.scrollLeft + carousel.offsetWidth / 2;
            let closestCardIndex = 0;
            let minDistance = Infinity;

            cards.forEach((card, index) => {
                const cardCenter = card.offsetLeft + card.offsetWidth / 2;
                const distance = Math.abs(cardCenter - scrollCenter);
                
                if (distance < minDistance) {
                    minDistance = distance;
                    closestCardIndex = index;
                }
            });
            
            if (closestCardIndex !== activeIndex) {
                activeIndex = closestCardIndex;
                updateUI(activeIndex);
            }
        }, 100); 
    });

    // تعيين البطاقة الأولى (Instagram) كنشطة عند التحميل
    updateUI(0);
    // --- 1. تفعيل مفتاح التبديل "قبل / بعد" في قسم النتائج ---

    document.addEventListener('DOMContentLoaded', function() {
        const toggleButtons = document.querySelectorAll('.toggle-btn');
        const mainCounter = document.querySelector('.counter-box.main h4');
        const sideCounters = document.querySelectorAll('.counter-box.side h4');
        const sideParagraphs = document.querySelectorAll('.counter-box.side p');

        // بيانات المحاكاة (يجب تحديثها لتناسب البيانات الحقيقية)
        const data = {
            before: {
                main: '1,055,00', // عدد المتابعين الحالي قبل الزيادة
                side1: '268', // عدد يتابع قبل
                side2: '565'  // عدد المنشورات
            },
            after: {
                main: '5,659,00', // عدد المتابعين بعد الزيادة
                side1: '268', // عدد يتابع بعد
                side2: '565' // عدد المنشورات
            }
        };

        // العدادات الجانبية تحتاج إلى تغيير النص الوصفي أيضاً
        const sideInfo = {
            before: ['يتابع', 'منشور'],
            after: ['يتابع', 'منشور']
        };

        function updateStats(view) {
            // تحديث الأرقام
            mainCounter.textContent = data[view].main;
            sideCounters[0].textContent = data[view].side1;
            sideCounters[1].textContent = data[view].side2;
            
            // تحديث النص الوصفي (يتابع/منشور)
            sideParagraphs[0].textContent = sideInfo[view][0];
            sideParagraphs[1].textContent = sideInfo[view][1];
            
            // تحديث اللون الرئيسي للرقم الكبير (للتأكيد على التغيير)
            if (view === 'after') {
                mainCounter.style.color = 'var(--highlight-green)'; // اللون الأخضر الفاتح
            } else {
                mainCounter.style.color = 'var(--primary-purple)'; // اللون البنفسجي أو لون عادي
            }
        }

        toggleButtons.forEach(button => {
            button.addEventListener('click', function() {
                // إزالة التفعيل من جميع الأزرار
                toggleButtons.forEach(btn => {
                    btn.classList.remove('active');
                    btn.classList.add('inactive');
                });
                
                // تفعيل الزر المضغوط
                this.classList.remove('inactive');
                this.classList.add('active');

                // تحديث الإحصائيات بناءً على الزر المضغوط
                const view = this.getAttribute('data-view');
                updateStats(view);
            });
        });
        
        // تشغيل الحالة الافتراضية عند التحميل
        updateStats('after'); 
    });


    // --- 2. تفعيل التفاعل مع النجوم (تقييم وهمي) ---

    document.addEventListener('DOMContentLoaded', function() {
        const starsContainers = document.querySelectorAll('.stars');

        starsContainers.forEach(container => {
            container.querySelectorAll('i').forEach((star, index) => {
                star.addEventListener('mouseover', () => {
                    // تأثير التظليل عند التمرير (لون أغمق قليلاً)
                    container.querySelectorAll('i').forEach((s, i) => {
                        if (i <= index) {
                            s.style.opacity = 1;
                        } else {
                            s.style.opacity = 0.5;
                        }
                    });
                });

                container.addEventListener('mouseout', () => {
                    // إعادة النجوم إلى حالتها الأصلية عند مغادرة حاوية النجوم
                    container.querySelectorAll('i').forEach(s => {
                        s.style.opacity = 1;
                    });
                });
            });
        });
    });

    // ملاحظة: لا حاجة لإضافة JS لتفعيل offcanvas إذا كان Bootstrap مربوطاً، حيث يتم التفعيل عبر attributes:
    // data-bs-toggle="offcanvas" و data-bs-target="#offcanvasNavbar"
    
document.addEventListener('DOMContentLoaded', () => {

    // -----------------------------------------------------
    // 1. وظيفة الأنميشن الجديدة (Animation Function)
    // -----------------------------------------------------
    function applyEntranceAnimation() {
        // تحديد العناصر الرئيسية التي ستتحرك
        // نختار العناصر الرئيسية (مثل Header، Main، Footer، والأقسام الرئيسية)
        const mainElements = document.querySelectorAll(
            '.main-header, .auth-container, .social-bar, .stats-grid, .features-section, .services-section, .payment-section, .results-section, .reviews-section, .footer-cta'
        );

        // تصفية جميع العناصر القابلة للحركة في تسلسل
        const elementsToAnimate = [];

        // جمع العناصر الرئيسية (تأخذ حركة علوية)
        mainElements.forEach(element => {
            elementsToAnimate.push({ element: element, type: 'top' });
        });

        // جمع البطاقات الفرعية داخل الأقسام (تأخذ حركة جانبية)
        document.querySelectorAll('.stat-box, .feature-item, .review-card').forEach(element => {
            elementsToAnimate.push({ element: element, type: 'right' });
        });
        
        // إعداد جميع العناصر المستهدفة للحركة في وضع الإخفاء
        elementsToAnimate.forEach(item => {
            item.element.classList.add('initial-hidden');
        });

        // تطبيق الحركة مع تأخير متسلسل
        elementsToAnimate.forEach((item, index) => {
            const delay = index * 75; // 75 مللي ثانية تأخير بين كل عنصر وآخر

            setTimeout(() => {
                // إزالة كلاس الإخفاء
                item.element.classList.remove('initial-hidden');

                // تطبيق كلاس الحركة
                const animationClass = item.type === 'top' ? 'animate-top-show' : 'animate-right-show';
                item.element.classList.add(animationClass);

                // **تمت إزالة الـ setTimeout لإزالة الكلاس**
                // **حيث أن CSS property 'forwards' تضمن ثبات العنصر في النهاية (100%)**

            }, delay);
        });
    }
    
    // تشغيل وظيفة الحركة عند تحميل الصفحة
    applyEntranceAnimation();
    
    // -----------------------------------------------------
    // 2. الكود الأصلي للدوران (Carousel Logic)
    // -----------------------------------------------------

    const carouselContainer = document.getElementById('service-carousel-container');
    const cards = carouselContainer ? carouselContainer.querySelectorAll('.service-card') : [];
    
    // إيجاد مؤشر البطاقة النشطة (Instagram)
    let currentIndex = cards.length > 0 ? Array.from(cards).findIndex(card => card.id === 'card-instagram') : 0;
    
    function updateCarousel(newIndex) {
        if (cards.length === 0) return;
        
        // تعديل المؤشر للتأكد من أنه ضمن النطاق (التفاف)
        if (newIndex >= cards.length) newIndex = 0;
        if (newIndex < 0) newIndex = cards.length - 1;
        
        currentIndex = newIndex;
        // حساب الإزاحة (100% لكل بطاقة) - يستخدم الـ % لأن التصميم RTL
        const offset = -currentIndex * 100;
        carouselContainer.style.transform = `translateX(${offset}%)`;

        // تحديث الأيقونات النشطة في شريط الخدمات
        const socialIcons = document.querySelectorAll('.social-icons-services .social-box');
        socialIcons.forEach(icon => icon.classList.remove('active'));
        const targetId = cards[currentIndex].id.replace('card-', '');
        const activeIcon = document.querySelector(`.social-icons-services .social-box[data-target="card-${targetId}"]`);
        if (activeIcon) {
            activeIcon.classList.add('active');
        }
    }

    // ربط وظيفة التنقل مع الأسهم في HTML
    window.moveCarousel = (direction) => {
        updateCarousel(currentIndex + direction);
    };
    
    // ربط النقر على أيقونات التواصل الاجتماعي في شريط الخدمات
    document.querySelectorAll('.social-icons-services .social-box').forEach(icon => {
        icon.addEventListener('click', function() {
            const targetId = this.getAttribute('data-target');
            const targetIndex = Array.from(cards).findIndex(card => card.id === targetId);
            if (targetIndex !== -1) {
                updateCarousel(targetIndex);
            }
        });
    });
    
    // تحديث العرض الأولي
    updateCarousel(currentIndex);
});