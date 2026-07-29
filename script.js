function findFit() {
  // Get input values
  const chest = parseInt(document.getElementById("chest").value);
  const waist = parseInt(document.getElementById("waist").value);
  const hips = parseInt(document.getElementById("hips").value);
  const clothingType = document.getElementById("clothingType").value;

  // Basic calculation (estimate only)
  let sizeUS = "M", sizeEU = "38", sizeUK = "10";

  if (waist < 70) { 
    sizeUS = "S"; 
    sizeEU = "36"; 
    sizeUK = "8"; 
  }
  else if (waist > 80) { 
    sizeUS = "L"; 
    sizeEU = "40"; 
    sizeUK = "12"; 
  }

  // Store recommendations
  const shein = sizeUS;
  const ounass = (sizeUS === "M") ? "XS" : sizeUS;
  const trendyol = sizeEU;

  // Display results
  let html = `
    <h3>Recommended Sizes</h3>
    <table>
      <tr><th>System</th><th>Size</th></tr>
      <tr><td>US</td><td>${sizeUS}</td></tr>
      <tr><td>EU</td><td>${sizeEU}</td></tr>
      <tr><td>UK</td><td>${sizeUK}</td></tr>
    </table>

    <h3>Store Recommendations</h3>
    <table>
      <tr><th>Store</th><th>Your Size</th></tr>
      <tr><td>Shein</td><td>${shein}</td></tr>
      <tr><td>Ounass</td><td>${ounass}</td></tr>
      <tr><td>Trendyol</td><td>${trendyol}</td></tr>
    </table>
  `;

  if (clothingType) {
    html += `<p><b>Clothing Type Selected:</b> ${clothingType}</p>`;
  }

  html += `
    <div class="links">
      <a href="https://www.shein.com" target="_blank">🔗 Go to Shein</a>
      <a href="https://www.ounass.ae" target="_blank">🔗 Go to Ounass</a>
      <a href="https://www.trendyol.com" target="_blank">🔗 Go to Trendyol</a>
    </div>
  `;

  document.getElementById("result").innerHTML = html;
}