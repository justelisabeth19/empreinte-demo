// Get all elements
const canvas = document.getElementById('empreinteCanvas');
const ctx = canvas.getContext('2d');

// Get all sliders
const distanceSlider = document.getElementById('distance');
const vitesseSlider = document.getElementById('vitesse');
const lieuxSlider = document.getElementById('lieux');
const momentSlider = document.getElementById('moment');
const meteoSlider = document.getElementById('meteo');
const deniveleSlider = document.getElementById('denivele');
const typeMarcheSlider = document.getElementById('typeMarche');

// Get all value displays
const distanceValue = document.getElementById('distance-value');
const vitesseValue = document.getElementById('vitesse-value');
const lieuxValue = document.getElementById('lieux-value');
const momentValue = document.getElementById('moment-value');
const meteoValue = document.getElementById('meteo-value');
const deniveleValue = document.getElementById('denivele-value');
const typeValue = document.getElementById('type-value');

// Labels
const momentLabels = ['Matin', 'Après-midi', 'Soir', 'Nuit'];
const meteoLabels = ['Ensoleillé', 'Nuageux', 'Pluvieux', 'Brumeux'];

// Update value displays and slider gradients
function updateValues() {
  const distance = parseFloat(distanceSlider.value);
  const vitesse = parseFloat(vitesseSlider.value);
  const lieux = parseInt(lieuxSlider.value);
  const moment = parseInt(momentSlider.value);
  const meteo = parseInt(meteoSlider.value);
  const denivele = parseInt(deniveleSlider.value);
  const typeMarche = parseInt(typeMarcheSlider.value);

  distanceValue.textContent = `${distance.toFixed(1)} km`;
  vitesseValue.textContent = `${vitesse.toFixed(1)} km/h`;
  lieuxValue.textContent = lieux;
  momentValue.textContent = momentLabels[moment];
  meteoValue.textContent = meteoLabels[meteo];
  deniveleValue.textContent = `${denivele} m`;
  
  if (typeMarche < 30) {
    typeValue.textContent = 'Solo';
  } else if (typeMarche > 70) {
    typeValue.textContent = 'Collective';
  } else {
    typeValue.textContent = 'Mixte';
  }
  
  // Update slider gradients
  updateSliderGradient(distanceSlider, distance, 0, 20, '#ec4899');
  updateSliderGradient(vitesseSlider, vitesse, 0, 10, '#f97316');
  updateSliderGradient(lieuxSlider, lieux, 1, 8, '#a855f7');
  updateSliderGradient(momentSlider, moment, 0, 3, '#eab308');
  updateSliderGradient(meteoSlider, meteo, 0, 3, '#3b82f6');
  updateSliderGradient(deniveleSlider, denivele, 0, 500, '#22c55e');
  updateSliderGradient(typeMarcheSlider, typeMarche, 0, 100, '#14b8a6');
}

// Update slider background gradient
function updateSliderGradient(slider, value, min, max, color) {
  const percentage = ((value - min) / (max - min)) * 100;
  slider.style.background = `linear-gradient(to right, ${color} 0%, ${color} ${percentage}%, #e5e5e5 ${percentage}%, #e5e5e5 100%)`;
}

// Generate color palette based on lieux and meteo
function generatePalette(count, meteo) {
  const basePalettes = {
    0: ['#FF6B9D', '#FFA500', '#FFE066', '#A78BFA', '#60E0C2', '#FF6B6B', '#4ECDC4', '#95E1D3'], // sunny - 8 colors
    1: ['#A78BFA', '#8B9FDE', '#60D5E0', '#B4E7CE', '#E0C4FF', '#C9ADA7', '#9B86BD', '#A8DADC'], // cloudy - 8 colors
    2: ['#5B8DEE', '#7DD3C0', '#4ECDC4', '#45B7D1', '#96CEB4', '#6C91BF', '#89CFF0', '#7CB9E8'], // rainy - 8 colors
    3: ['#D4A5F9', '#C4B5FD', '#B8D4E8', '#A0E7E5', '#E8D5F2', '#DDA0DD', '#C5B4E3', '#B19CD9']  // foggy - 8 colors
  };
  
  return basePalettes[meteo].slice(0, Math.max(1, Math.min(count, 8)));
}

// Get moment brightness
function getMomentBrightness(moment) {
  const brightness = [1.0, 0.85, 0.6, 0.3]; // matin (brightest), apres-midi, soir, nuit (darkest)
  return brightness[moment];
}

// Get meteo opacity
function getMeteoOpacity(meteo) {
  const opacities = [0.95, 0.75, 0.65, 0.5]; // sunny, cloudy, rainy, foggy
  return opacities[meteo];
}

// Adjust color brightness
function adjustBrightness(color, factor) {
  const hex = color.replace('#', '');
  const r = Math.min(255, Math.max(0, Math.floor(parseInt(hex.substr(0, 2), 16) * factor)));
  const g = Math.min(255, Math.max(0, Math.floor(parseInt(hex.substr(2, 2), 16) * factor)));
  const b = Math.min(255, Math.max(0, Math.floor(parseInt(hex.substr(4, 2), 16) * factor)));
  return `#${r.toString(16).padStart(2, '0')}${g.toString(16).padStart(2, '0')}${b.toString(16).padStart(2, '0')}`;
}

// Alias for adjustBrightness
function adjustColorBrightness(color, factor) {
  return adjustBrightness(color, factor);
}

// Draw different shape types
function drawShape(ctx, type, size, elongation) {
  ctx.beginPath();
  
  switch(type) {
    case 'circle':
      ctx.arc(0, 0, size / 2, 0, Math.PI * 2);
      break;
      
    case 'ellipse':
      ctx.ellipse(0, 0, size / 2, (size / 2) * elongation, 0, 0, Math.PI * 2);
      break;
      
    case 'pill':
      const radius = size / 2;
      const length = radius * elongation;
      ctx.arc(-length / 2, 0, radius, Math.PI / 2, -Math.PI / 2);
      ctx.lineTo(length / 2, -radius);
      ctx.arc(length / 2, 0, radius, -Math.PI / 2, Math.PI / 2);
      ctx.lineTo(-length / 2, radius);
      break;
      
    case 'blob':
      const points = 6;
      for (let i = 0; i < points; i++) {
        const angle = (Math.PI * 2 * i) / points;
        const nextAngle = (Math.PI * 2 * (i + 1)) / points;
        const r = size / 2 * (0.8 + Math.sin(i * 2) * 0.2);
        const nextR = size / 2 * (0.8 + Math.sin((i + 1) * 2) * 0.2);
        
        const x = Math.cos(angle) * r;
        const y = Math.sin(angle) * r * elongation;
        const nextX = Math.cos(nextAngle) * nextR;
        const nextY = Math.sin(nextAngle) * nextR * elongation;
        
        if (i === 0) ctx.moveTo(x, y);
        
        const cpX = (x + nextX) / 2;
        const cpY = (y + nextY) / 2;
        ctx.quadraticCurveTo(cpX, cpY, nextX, nextY);
      }
      ctx.closePath();
      break;
      
    case 'rounded-rect':
      const w = size * 0.8;
      const h = size * 0.8 * elongation;
      const r = size / 5;
      ctx.moveTo(-w/2 + r, -h/2);
      ctx.lineTo(w/2 - r, -h/2);
      ctx.quadraticCurveTo(w/2, -h/2, w/2, -h/2 + r);
      ctx.lineTo(w/2, h/2 - r);
      ctx.quadraticCurveTo(w/2, h/2, w/2 - r, h/2);
      ctx.lineTo(-w/2 + r, h/2);
      ctx.quadraticCurveTo(-w/2, h/2, -w/2, h/2 - r);
      ctx.lineTo(-w/2, -h/2 + r);
      ctx.quadraticCurveTo(-w/2, -h/2, -w/2 + r, -h/2);
      ctx.closePath();
      break;
  }
  
  ctx.fill();
}

// Main render function
function render() {
  // Get current values
  const distance = parseFloat(distanceSlider.value);
  const vitesse = parseFloat(vitesseSlider.value);
  const lieux = parseInt(lieuxSlider.value);
  const moment = parseInt(momentSlider.value);
  const meteo = parseInt(meteoSlider.value);
  const denivele = parseInt(deniveleSlider.value);
  const typeMarche = parseInt(typeMarcheSlider.value);

  // Make canvas fill container completely (width AND height)
  const container = canvas.parentElement;
  const width = container.clientWidth;
  const height = container.clientHeight;
  canvas.width = width;
  canvas.height = height;

  // Clear canvas
  ctx.clearRect(0, 0, width, height);

  // Dark background
  ctx.fillStyle = '#1a1a1a';
  ctx.fillRect(0, 0, width, height);

  // Generate color palette
  const palette = generatePalette(lieux, meteo);
  
  // LIEUX: Number of colors to use (1-8)
  const colorCount = Math.max(1, Math.min(lieux, 8));
  const activeColors = palette.slice(0, colorCount);

  // Calculate grid based on container dimensions
  const cols = 10; // More columns for wider canvas
  const rows = 7;
  const cellWidth = width / cols;
  const cellHeight = height / rows;

  const shapes = [];
  let shapeIndex = 0;

  // Create grid of shapes that fills entire space
  for (let row = 0; row < rows; row++) {
    for (let col = 0; col < cols; col++) {
      const baseColor = activeColors[shapeIndex % activeColors.length];
      
      // MOMENT: Adjust color brightness based on time of day
      const momentBrightness = getMomentBrightness(moment);
      const color = adjustColorBrightness(baseColor, momentBrightness);
      
      // DISTANCE: Progressive border radius
      const distanceFactor = distance / 20; // 0 to 1
      const isAffectedByDistance = Math.random() < distanceFactor;
      
      let borderRadius = 0;
      if (isAffectedByDistance) {
        const radiusVariation = 0.5 + Math.random() * 0.5;
        const maxRadius = Math.min(cellWidth, cellHeight) / 2;
        borderRadius = maxRadius * distanceFactor * radiusVariation;
      }

      // VITESSE: Progressive horizontal stretching
      const speedFactor = vitesse / 10; // 0 to 1
      const isAffectedBySpeed = Math.random() < speedFactor;
      
      let width = cellWidth;
      let xOffset = 0;
      
      if (isAffectedBySpeed) {
        // Stretch horizontally - can stretch up to 2x width
        const stretchAmount = 0.3 + (speedFactor * 1.2); // 0.3x to 1.5x extra
        width = cellWidth * (1 + stretchAmount);
        // Center the stretched shape in its original cell space
        xOffset = -(width - cellWidth) / 2;
      }

      const x = col * cellWidth + xOffset;
      const y = row * cellHeight;

      shapes.push({
        x,
        y,
        width: width,
        height: cellHeight,
        borderRadius,
        color
      });

      shapeIndex++;
    }
  }

  // Draw all shapes
  shapes.forEach(shape => {
    const shapeX = shape.x;
    const shapeY = shape.y;
    const w = shape.width;
    const h = shape.height;
    const r = shape.borderRadius;

    // TYPE MARCHE: Number of nested layers (1-4)
    const cohesion = typeMarche / 100; // 0 to 1
    const nestedLayers = Math.floor(cohesion * 3) + 1; // 1 to 4 layers

    // Draw nested layers from back to front
    for (let layer = nestedLayers - 1; layer >= 0; layer--) {
      const layerScale = 1 - (layer * 0.25); // Each layer is 25% smaller (more visible)
      const layerWidth = w * layerScale;
      const layerHeight = h * layerScale;
      const layerRadius = r * layerScale;
      
      // Center the layer
      const layerX = shapeX + (w - layerWidth) / 2;
      const layerY = shapeY + (h - layerHeight) / 2;

      // Add shadow for depth (only on inner layers)
      if (layer > 0) {
        ctx.save();
        ctx.shadowColor = 'rgba(0, 0, 0, 0.5)'; // Stronger shadow
        ctx.shadowBlur = 10;
        ctx.shadowOffsetX = 3;
        ctx.shadowOffsetY = 3;
      }

      // DENIVELE: Apply gradient based on elevation
      const gradientIntensity = denivele / 500; // 0 to 1
      
      if (gradientIntensity > 0) {
        // Create vertical gradient (dark bottom to light top)
        const gradient = ctx.createLinearGradient(layerX, layerY + layerHeight, layerX, layerY);
        
        // Darker at bottom
        const darkColor = adjustColorBrightness(shape.color, 1 - gradientIntensity * 0.4);
        // Lighter at top
        const lightColor = adjustColorBrightness(shape.color, 1 + gradientIntensity * 0.3);
        
        gradient.addColorStop(0, darkColor);
        gradient.addColorStop(1, lightColor);
        ctx.fillStyle = gradient;
      } else {
        // Make inner layers slightly darker for contrast
        const brightness = 1 - (layer * 0.1);
        ctx.fillStyle = adjustColorBrightness(shape.color, brightness);
      }

      ctx.beginPath();

      if (layerRadius > 0) {
        ctx.moveTo(layerX + layerRadius, layerY);
        ctx.lineTo(layerX + layerWidth - layerRadius, layerY);
        ctx.arcTo(layerX + layerWidth, layerY, layerX + layerWidth, layerY + layerRadius, layerRadius);
        ctx.lineTo(layerX + layerWidth, layerY + layerHeight - layerRadius);
        ctx.arcTo(layerX + layerWidth, layerY + layerHeight, layerX + layerWidth - layerRadius, layerY + layerHeight, layerRadius);
        ctx.lineTo(layerX + layerRadius, layerY + layerHeight);
        ctx.arcTo(layerX, layerY + layerHeight, layerX, layerY + layerHeight - layerRadius, layerRadius);
        ctx.lineTo(layerX, layerY + layerRadius);
        ctx.arcTo(layerX, layerY, layerX + layerRadius, layerY, layerRadius);
      } else {
        ctx.rect(layerX, layerY, layerWidth, layerHeight);
      }

      ctx.closePath();
      ctx.fill();

      if (layer > 0) {
        ctx.restore();
      }

      // METEO: Add vertical texture lines (only on outermost layer)
      if (layer === 0 && meteo > 0) {
        ctx.save();
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.4)';
        ctx.lineWidth = 1;
        
        // Number of lines based on meteo (0=none, 1=5 lines, 2=10 lines, 3=15 lines)
        const lineCount = meteo * 5;
        const lineSpacing = layerWidth / (lineCount + 1);
        
        for (let i = 1; i <= lineCount; i++) {
          const lineX = layerX + (i * lineSpacing);
          ctx.beginPath();
          ctx.moveTo(lineX, layerY);
          ctx.lineTo(lineX, layerY + layerHeight);
          ctx.stroke();
        }
        
        ctx.restore();
      }
    }
  });
}

// Draw modular botanical-inspired geometric shapes
function drawModularShape(ctx, x, y, size, color, cohesion, meteo) {
  ctx.save();
  ctx.translate(x, y);
  
  // Choose shape pattern based on cohesion and randomness
  const shapeTypes = [
    'petal_quad',      // 4 petals
    'leaf_split',      // Split leaf
    'circle_quarters', // Circle divided in 4
    'flower_center',   // Flower with center
    'geometric_grid',  // Grid pattern
    'half_circles',    // Half circles arrangement
    'corner_rounds',   // Rounded corners
    'botanical_icon'   // Botanical icon style
  ];
  
  const shapeType = shapeTypes[Math.floor(Math.random() * shapeTypes.length)];
  
  // Line width based on meteo (rainy = thinner lines)
  const lineWidth = meteo === 2 ? 1.5 : 2;
  
  ctx.lineWidth = lineWidth;
  ctx.strokeStyle = '#000';
  ctx.fillStyle = color;
  
  switch(shapeType) {
    case 'petal_quad':
      // 4 petals in quadrants
      for (let i = 0; i < 4; i++) {
        const angle = (Math.PI / 2) * i;
        ctx.save();
        ctx.rotate(angle);
        ctx.beginPath();
        ctx.arc(size / 4, size / 4, size / 4, Math.PI, Math.PI * 1.5);
        ctx.lineTo(0, 0);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
        ctx.restore();
      }
      break;
      
    case 'leaf_split':
      // Left half
      ctx.beginPath();
      ctx.arc(size / 2, size / 2, size / 2, Math.PI / 2, Math.PI * 1.5);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      // Right half with different color
      ctx.fillStyle = adjustBrightness(color, 0.8);
      ctx.beginPath();
      ctx.arc(size / 2, size / 2, size / 2, -Math.PI / 2, Math.PI / 2);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      break;
      
    case 'circle_quarters':
      // 4 quarter circles
      for (let i = 0; i < 2; i++) {
        for (let j = 0; j < 2; j++) {
          const cx = i * size / 2 + size / 4;
          const cy = j * size / 2 + size / 4;
          ctx.fillStyle = (i + j) % 2 === 0 ? color : adjustBrightness(color, 0.7);
          ctx.beginPath();
          ctx.arc(cx, cy, size / 4, 0, Math.PI * 2);
          ctx.fill();
          ctx.stroke();
        }
      }
      break;
      
    case 'flower_center':
      // Center circle
      ctx.beginPath();
      ctx.arc(size / 2, size / 2, size / 6, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      // Petals around
      for (let i = 0; i < 4; i++) {
        const angle = (Math.PI / 2) * i;
        ctx.save();
        ctx.translate(size / 2, size / 2);
        ctx.rotate(angle);
        ctx.fillStyle = adjustBrightness(color, 0.8);
        ctx.beginPath();
        ctx.ellipse(0, -size / 3, size / 6, size / 4, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        ctx.restore();
      }
      break;
      
    case 'geometric_grid':
      // 2x2 grid with alternating fills
      for (let i = 0; i < 2; i++) {
        for (let j = 0; j < 2; j++) {
          ctx.fillStyle = (i + j) % 2 === 0 ? color : 'transparent';
          ctx.fillRect(i * size / 2, j * size / 2, size / 2, size / 2);
          ctx.strokeRect(i * size / 2, j * size / 2, size / 2, size / 2);
        }
      }
      break;
      
    case 'half_circles':
      // Top and bottom half circles
      ctx.beginPath();
      ctx.arc(size / 2, 0, size / 2, 0, Math.PI);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = adjustBrightness(color, 0.7);
      ctx.beginPath();
      ctx.arc(size / 2, size, size / 2, Math.PI, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      break;
      
    case 'corner_rounds':
      // Rounded corners pattern
      ctx.fillRect(0, 0, size, size);
      ctx.strokeRect(0, 0, size, size);
      ctx.fillStyle = adjustBrightness(color, 0.6);
      for (let i = 0; i < 2; i++) {
        for (let j = 0; j < 2; j++) {
          ctx.beginPath();
          ctx.arc(i * size, j * size, size / 3, 0, Math.PI * 2);
          ctx.fill();
          ctx.stroke();
        }
      }
      break;
      
    case 'botanical_icon':
      // Stylized botanical icon
      const centerX = size / 2;
      const centerY = size / 2;
      // Stem
      ctx.strokeStyle = adjustBrightness(color, 0.5);
      ctx.beginPath();
      ctx.moveTo(centerX, size);
      ctx.lineTo(centerX, size / 4);
      ctx.stroke();
      // Leaves
      ctx.fillStyle = color;
      for (let i = 0; i < 3; i++) {
        const y = size / 4 + (i * size / 6);
        const side = i % 2 === 0 ? -1 : 1;
        ctx.beginPath();
        ctx.ellipse(centerX + side * size / 6, y, size / 8, size / 6, side * Math.PI / 6, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
      }
      break;
  }
  
  ctx.restore();
}

// Add event listeners to all sliders
distanceSlider.addEventListener('input', () => {
  updateValues();
  render();
});

vitesseSlider.addEventListener('input', () => {
  updateValues();
  render();
});

lieuxSlider.addEventListener('input', () => {
  updateValues();
  render();
});

momentSlider.addEventListener('input', () => {
  updateValues();
  render();
});

meteoSlider.addEventListener('input', () => {
  updateValues();
  render();
});

deniveleSlider.addEventListener('input', () => {
  updateValues();
  render();
});

typeMarcheSlider.addEventListener('input', () => {
  updateValues();
  render();
});

// Initial render
updateValues();
render();