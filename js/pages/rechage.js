        document.addEventListener('DOMContentLoaded', function() {
            const logBtn = document.getElementById('log-btn');
            const chargeBtn = document.getElementById('charge-btn');
            const logSection = document.getElementById('log-section');
            const chargeSection = document.getElementById('charge-section');

            function showCharge() {
                chargeSection.style.display = 'block';
                logSection.style.display = 'none';
                chargeBtn.classList.add('active-charge');
                chargeBtn.classList.remove('inactive-log');
                logBtn.classList.remove('active-charge');
                logBtn.classList.add('inactive-log');
            }

            function showLog() {
                chargeSection.style.display = 'none';
                logSection.style.display = 'block';
                logBtn.classList.add('active-charge');
                logBtn.classList.remove('inactive-log');
                chargeBtn.classList.remove('active-charge');
                chargeBtn.classList.add('inactive-log');
            }

            chargeBtn.addEventListener('click', showCharge);
            logBtn.addEventListener('click', showLog);

            // افتراضياً عرض صفحة الشحن
            showCharge(); 
        });