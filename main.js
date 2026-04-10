 
        
        AOS.init({ duration: 1000, once: true });

        const textElement = document.getElementById("typing");
        const words = ["a Java Developer.", "a Frontend Coder.", "a UI Designer.", "a Software Student."];
        let wordIdx = 0;
        let charIdx = 0;

        function type() {
            if (charIdx < words[wordIdx].length) {
                textElement.textContent += words[wordIdx].charAt(charIdx);
                charIdx++;
                setTimeout(type, 150);
            } else {
                setTimeout(erase, 1500);
            }
        }

        function erase() {
            if (charIdx > 0) {
                textElement.textContent = words[wordIdx].substring(0, charIdx - 1);
                charIdx--;
                setTimeout(erase, 100);
            } else {
                wordIdx = (wordIdx + 1) % words.length;
                setTimeout(type, 500);
            }
        }

        document.addEventListener("DOMContentLoaded", type);

        
        window.onscroll = function() {
            let nav = document.querySelector('.navbar');
            if (window.scrollY > 50) nav.classList.add('scrolled');
            else nav.classList.remove('scrolled');
        };
    