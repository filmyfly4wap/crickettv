<html>
<head>
  <meta http-equiv="Content-Type" content="text/html;charset=UTF-8">
  <link rel="stylesheet" href="style.css">
  <link href="https://fonts.googleapis.com/css2?family=Eagle+Lake&family=Poppins:wght@300;400;500;600;700&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/css/all.min.css">
</head>
<body><script>
(function () {

  const navbarHTML = `
    <footer class="footer-distributed">
      <div class="footer-container">

        <div class="footer-left">
          <div class="logo">
            <h3>CricketTV<span class="logo-highlight">.pages.dev</span></h3>
          </div>

          <div class="footer-links">
            <a href="/">Home</a><span class="sep">•</span>
            <a href="about-us.html">About Us</a><span class="sep">•</span>
            <a href="contact-us.html">Contact Us</a><span class="sep">•</span>
            <a href="privacy-policy.html">Privacy Policy</a><span class="sep">•</span>
            <a href="teams-condition.html">Terms & Conditions</a>
          </div>

          <p class="footer-company-name" id="copyright-box">
            Copyright © <strong>CricketTV</strong>. All rights reserved.
          </p>
        </div>

        <div class="footer-center">

          <div class="contact-item">
            <i class="fa-solid fa-location-dot"></i>
            <div class="contact-details">
              <strong style="color:#fff; display:block;">India</strong>
              Bihar
            </div>
          </div>

          <div class="contact-item">
            <i class="fa-solid fa-phone"></i>
            <div class="contact-details">+91 **********</div>
          </div>

          <div class="contact-item">
            <i class="fa-solid fa-envelope"></i>
            <div class="contact-details">
              <a href="mailto:helpfilmyfly4wap@gmail.com">
                helpfilmyfly4wap@gmail.com
              </a>
            </div>
          </div>

        </div>

        <div class="footer-right">

          <div class="footer-company-about">
            <div class="about-heading">About Us</div>
            <p>
              <strong>CricketTV</strong> — Hey dear, I'm Vishu Kumar from Bihar.
              I always try to share something new and useful through my knowledge
              to serve our visitors.
            </p>
          </div>

          <div class="footer-icons">
            <a href="#" aria-label="Facebook"><i class="fa-brands fa-facebook-f"></i></a>
            <a href="#" aria-label="Instagram"><i class="fa-brands fa-instagram"></i></a>
            <a href="#" aria-label="LinkedIn"><i class="fa-brands fa-linkedin-in"></i></a>
            <a href="#" aria-label="Twitter"><i class="fa-brands fa-x-twitter"></i></a>
            <a href="#" aria-label="YouTube"><i class="fa-brands fa-youtube"></i></a>
          </div>

        </div>

      </div>

      <div class="footer-bottom">
        Designed with passion for Cricket lovers.
      </div>
    </footer>
  `;

  // Insert Footer
  document.body.insertAdjacentHTML('beforeend', navbarHTML);

  // Footer Copyright Year
  document.getElementById('copyright-box').innerHTML =
    `Copyright © <strong>CricketTV</strong>. All rights reserved (2025 - ${new Date().getFullYear()}).`;

})();
</script></body>
</html>
