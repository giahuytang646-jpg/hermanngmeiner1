const accordionHeaders = document.querySelectorAll('.accordion-header');
accordionHeaders.forEach(header => {
    header.addEventListener('click', () => {
        const content = header.nextElementSibling;
        if (content.style.maxHeight) {
            content.style.maxHeight = null;
            header.classList.remove('active');
        } else {
            // Close other accordions
            // accordionHeaders.forEach(otherHeader => {
            //     if(otherHeader !== header) {
            //         otherHeader.nextElementSibling.style.maxHeight = null;
            //         otherHeader.classList.remove('active');
            //     }
            // });
            content.style.maxHeight = content.scrollHeight + 'px';
            header.classList.add('active');
        }
    });
});