tailwind.config = {
            theme: {
                extend: {
                    fontFamily: {
                        sans: ['Inter', 'sans-serif'],
                    },
                    colors: {
                        'link-blue': '#1D4ED8', /* Darker blue for links (Blue-700) */
                        'main-text': '#006affff', /* Dark gray for non-link text */
                    }
                }
            }
        }

document.querySelectorAll(".toggle").forEach(function(toggleLink) {
  toggleLink.addEventListener("click", function(e) {
    e.preventDefault();
    const parentLi = this.parentElement;
    parentLi.classList.toggle("open");
    const submenu = parentLi.querySelector(".submenu");
    if (submenu) {
      submenu.style.display = submenu.style.display === "block" ? "none" : "block";
    }
  });
});