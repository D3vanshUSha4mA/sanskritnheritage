document.addEventListener('DOMContentLoaded', function() {
  console.log("1. Map Controller Initialized");
  
  const mapElement = document.getElementById('institutions-map');
  if (!mapElement) return;

  const region = mapElement.getAttribute('data-region');
  console.log("2. Region set to:", region);
  
  const initialCoords = region === 'global' ? [20.0, 0.0] : [22.5937, 78.9629];
  const initialZoom = region === 'global' ? 2 : 5;

  const map = L.map('institutions-map').setView(initialCoords, initialZoom);

  L.tileLayer('https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png', {
    attribution: '&copy; OpenStreetMap',
    maxZoom: 19
  }).addTo(map);

  // Fetch data dynamically
  async function fetchAndRenderMapData() {
    try {
      console.log(`3. Requesting data from backend...`);
      const response = await fetch(`https://sanskritnheritage.onrender.com/api/institutions/${region}`);
      
      const institutions = await response.json();
      console.log("4. Data received from backend:", institutions);

      if (institutions.length === 0) {
        console.warn("🚨 WARNING: The database is empty for this region!");
      }

      // Render Markers
      institutions.forEach(inst => {
        // Using default blue pins
        const marker = L.marker([inst.lat, inst.lng]).addTo(map);
        
        // Upgraded Popup with Contact Details
        const popupHtml = `
          <div class="popup-content">
            <h4 style="margin: 0 0 8px 0; color: #4a2c11;">${inst.name}</h4>
            <p style="margin: 0 0 12px 0; font-size: 14px;">${inst.description}</p>
            
            <div class="contact-info" style="font-size: 13px; border-top: 1px solid #eee; padding-top: 8px;">
              <div style="margin-bottom: 4px;">
                <strong>Email:</strong> <a href="mailto:${inst.email}" style="color: #d35400; text-decoration: none;">${inst.email}</a>
              </div>
              <div>
                <strong>Website:</strong> <a href="${inst.website}" target="_blank" style="color: #d35400; text-decoration: none;">Visit Portal ↗</a>
              </div>
            </div>
          </div>
        `;

        marker.bindPopup(popupHtml, { minWidth: 250 });
        
        // Open popup automatically when hovering over the pin
        marker.on('mouseover', function() { this.openPopup(); });
      });
      
      console.log("5. Markers successfully drawn on map.");
      
    } catch (error) {
      console.error("🚨 Error fetching map data:", error);
    }
  }

  fetchAndRenderMapData();
});