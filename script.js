document.getElementById("orderForm")?.addEventListener("submit", function(e) {
    e.preventDefault();
  
    const inputs = this.querySelectorAll("input, select, textarea");
    const name = inputs[0].value;
    const service = inputs[2].value;
    const message = inputs[3].value;
  
    const text = `Hello, my name is ${name}. I want to order a ${service}. Details: ${message}`;
    const url = `https://wa.me/2348065992181?text=${encodeURIComponent(text)}`;
  
    window.open(url, "_blank");
  });
  
  function contactUs() {
    window.open("https://wa.me/2348065992181", "_blank");
  }
  
  function openImage(src) {
    document.getElementById("lightbox").style.display = "flex";
    document.getElementById("lightboxImg").src = src;
  }
  
  function closeImage() {
    document.getElementById("lightbox").style.display = "none";
  }
  