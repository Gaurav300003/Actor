// -----------------------------
// Actor Portfolio Templates
// -----------------------------

// 1️⃣ Cinematic Dark - full-screen background image with overlay
function cinematicTemplate(data) {
  return `
<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<title>${data.name} - Cinematic Portfolio</title>
<style>
  body { margin:0; font-family:'Inter',sans-serif; color:white; }
  header { 
    height:100vh; 
    background: url('${data.image}') center/cover no-repeat; 
    display:flex; align-items:center; justify-content:center; 
    position:relative; 
  }
  header::after {
    content:""; 
    position:absolute; top:0; left:0; width:100%; height:100%; 
    background: rgba(0,0,0,0.6); 
  }
  .header-content { position:relative; text-align:center; z-index:1; }
  .header-content h1 { font-size:60px; margin-bottom:10px; }
  .header-content h2 { font-size:28px; color:#ccc; margin-bottom:20px; }
  .header-content p { font-size:18px; max-width:700px; margin:0 auto; }
  section { padding:60px 20px; text-align:center; }
  section h2 { font-size:36px; margin-bottom:20px; }
  section p { max-width:800px; margin:0 auto; font-size:18px; color:#ccc; }
</style>
</head>
<body>
  <header>
    <div class="header-content">
      <h1>${data.name}</h1>
      <h2>${data.role}</h2>
      <p>${data.bio}</p>
    </div>
  </header>

  <section>
    <h2>About Me</h2>
    <p>${data.bio}</p>
  </section>

  <section>
    <h2>Portfolio</h2>
    <div style="display:flex;flex-wrap:wrap;gap:20px;justify-content:center;">
      <img src="${data.image}" alt="Project 1" style="width:300px;height:200px;object-fit:cover;border-radius:10px;">
      <img src="${data.image}" alt="Project 2" style="width:300px;height:200px;object-fit:cover;border-radius:10px;">
      <img src="${data.image}" alt="Project 3" style="width:300px;height:200px;object-fit:cover;border-radius:10px;">
    </div>
  </section>

  <section>
    <h2>Contact Me</h2>
    <p>Email: example@example.com | Phone: +1 234 567 890</p>
  </section>
</body>
</html>`;
}

// 2️⃣ Luxury Gold - elegant layout with gold accents
function luxuryTemplate(data) {
  return `
<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<title>${data.name} - Luxury Portfolio</title>
<style>
  body { margin:0; font-family:'Inter',sans-serif; background:#0a0a0a; color:white; }
  header { text-align:center; padding:80px 20px; }
  header img { width:200px; height:200px; border-radius:50%; object-fit:cover; border:5px solid #d4af37; }
  header h1 { font-size:50px; color:#d4af37; margin:20px 0 10px; }
  header h2 { font-size:24px; color:#ccc; margin-bottom:20px; }
  header p { font-size:18px; color:#bbb; max-width:700px; margin:0 auto; }
  section { padding:60px 20px; text-align:center; }
  section h2 { font-size:36px; color:#d4af37; margin-bottom:20px; }
  section p { max-width:800px; margin:0 auto; font-size:18px; color:#ccc; }
  .portfolio img { width:300px; height:200px; object-fit:cover; border-radius:10px; margin:10px; }
</style>
</head>
<body>
  <header>
    <img src="${data.image}" alt="${data.name}">
    <h1>${data.name}</h1>
    <h2>${data.role}</h2>
    <p>${data.bio}</p>
  </header>

  <section>
    <h2>About Me</h2>
    <p>${data.bio}</p>
  </section>

  <section>
    <h2>Portfolio</h2>
    <div class="portfolio">
      <img src="${data.image}" alt="Project 1">
      <img src="${data.image}" alt="Project 2">
      <img src="${data.image}" alt="Project 3">
    </div>
  </section>

  <section>
    <h2>Contact Me</h2>
    <p>Email: example@example.com | Phone: +1 234 567 890</p>
  </section>
</body>
</html>`;
}

// 3️⃣ Modern Gradient - clean modern style with gradient background
function modernTemplate(data) {
  return `
<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<title>${data.name} - Modern Portfolio</title>
<style>
  body { margin:0; font-family:'Inter',sans-serif; background:linear-gradient(135deg,#667eea,#764ba2); color:white; }
  header { text-align:center; padding:100px 20px; }
  header img { width:180px; height:180px; border-radius:50%; object-fit:cover; border:3px solid rgba(255,255,255,0.5); }
  header h1 { font-size:48px; margin:20px 0 10px; }
  header h2 { font-size:24px; margin-bottom:15px; color:rgba(255,255,255,0.8); }
  header p { font-size:18px; max-width:700px; margin:0 auto; }
  section { padding:60px 20px; text-align:center; }
  section h2 { font-size:36px; margin-bottom:20px; }
  section p { max-width:800px; margin:0 auto; font-size:18px; color:rgba(255,255,255,0.9); }
  .portfolio img { width:300px; height:200px; object-fit:cover; border-radius:10px; margin:10px; box-shadow:0 8px 20px rgba(0,0,0,0.3); transition:transform 0.3s; }
  .portfolio img:hover { transform:scale(1.05); }
</style>
</head>
<body>
  <header>
    <img src="${data.image}" alt="${data.name}">
    <h1>${data.name}</h1>
    <h2>${data.role}</h2>
    <p>${data.bio}</p>
  </header>

  <section>
    <h2>About Me</h2>
    <p>${data.bio}</p>
  </section>

  <section>
    <h2>Portfolio</h2>
    <div class="portfolio">
      <img src="${data.image}" alt="Project 1">
      <img src="${data.image}" alt="Project 2">
      <img src="${data.image}" alt="Project 3">
    </div>
  </section>

  <section>
    <h2>Contact Me</h2>
    <p>Email: example@example.com | Phone: +1 234 567 890</p>
  </section>
</body>
</html>`;
}

// -----------------------------
// Generate Portfolio
// -----------------------------
function generate() {
  const name = document.getElementById("name").value || "John Doe";
  const role = document.getElementById("role").value || "Actor / Performer";
  const bio = document.getElementById("bio").value || "Passionate actor with experience in theater, TV, and film.";

  const imageInput = document.getElementById("image");
  const file = imageInput.files[0];

  if (!file) {
    alert("Please upload a profile image!");
    return;
  }

  const reader = new FileReader();
  reader.onload = function (e) {
    const imgSrc = e.target.result;

    const data = { name, role, bio, image: imgSrc };
    const template = document.getElementById("template").value;

    let html = "";
    if (template === "cinematic") html = cinematicTemplate(data);
    else if (template === "luxury") html = luxuryTemplate(data);
    else html = modernTemplate(data);

    document.getElementById("preview").srcdoc = html;
    window.generatedHTML = html;
  };

  reader.readAsDataURL(file);
}

// -----------------------------
// Download HTML
// -----------------------------
function download() {
  if (!window.generatedHTML) {
    alert("Generate your portfolio first!");
    return;
  }

  const blob = new Blob([window.generatedHTML], { type: "text/html" });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = "actor-portfolio.html";
  a.click();
}