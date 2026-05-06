/* JavaScript for RCA & Cable Replacement Dashboard */

// Data for Ishikawa Cause Categories
const ishikawaCauses = {
  'materiales': {
    badge: 'Materiales',
    title: 'Causas Asociadas a Materiales',
    causes: [
      { title: 'Aislamiento antiguo degradado', desc: 'El cable anterior de acometida llevaba más de 12 años en servicio bajo carga cíclica severa, lo que causó el envejecimiento térmico natural del polímero.', critical: true },
      { title: 'Terminales con sellado elástico deficiente', desc: 'Las terminales antiguas presentaban desgaste y pérdida de elasticidad en la silicona exterior, permitiendo microfiltraciones.', critical: false },
      { title: 'Sensibilidad a la arborescencia (Water Treeing)', desc: 'El cable antiguo de media tensión no contaba con barreras de bloqueo de humedad avanzadas como las del nuevo XLPE trifásico 2/0 AWG suministrado.', critical: true }
    ]
  },
  'mano-obra': {
    badge: 'Mano de Obra',
    title: 'Causas Asociadas a Mano de Obra (Instalación)',
    causes: [
      { title: 'Excesivo esfuerzo de tracción y doblado', desc: 'Durante la instalación original, el cable fue forzado con un radio de curvatura inferior al mínimo especificado de 12 veces su diámetro exterior.', critical: true },
      { title: 'Deficiente sellado en la transición terminal-cable', desc: 'La aplicación de cintas de control de campo eléctrico y sellantes en el extremo interior del cable original fue deficiente, facilitando el ingreso de condensación.', critical: true },
      { title: 'Falta de auditoría de montaje', desc: 'No se realizaron verificaciones de torque ni de limpieza crítica durante la preparación de la pantalla metálica y semiconductora de la acometida antigua.', critical: false }
    ]
  },
  'metodos': {
    badge: 'Métodos',
    title: 'Causas Asociadas a Métodos de Operación',
    causes: [
      { title: 'Ausencia de comisionamiento estandarizado', desc: 'La acometida anterior se energizó sin registrar firmas de impedancia base ni pruebas dieléctricas previas (Tangente Delta u otras).', critical: false },
      { title: 'Estrategia de mantenimiento reactivo', desc: 'Se aplicaba mantenimiento correctivo ("correr a la falla") en acometidas, en lugar de pruebas predictivas periódicas para cables de MT de activos críticos.', critical: true }
    ]
  },
  'maquinaria': {
    badge: 'Equipos',
    title: 'Causas Asociadas a Maquinaria y Equipos',
    causes: [
      { title: 'Ciclos térmicos del Transformador', desc: 'Las fluctuaciones periódicas de carga en el transformador de 500 KVA inducen contracción y expansión térmica en las bornas de media tensión.', critical: false },
      { title: 'Estrés térmico por falso contacto', desc: 'Resistencia de contacto elevada en los terminales bimetálicos de AT del trafo por falta de apriete técnico controlado.', critical: true }
    ]
  },
  'medio-ambiente': {
    badge: 'Medio Ambiente',
    title: 'Causas Asociadas a Medio Ambiente',
    causes: [
      { title: 'Presencia permanente de humedad y condensación', desc: 'El ducto subterráneo de paso de la acometida actúa como recolector de agua lluvia debido a drenajes inoperantes.', critical: true },
      { title: 'Inundaciones recurrentes de cárcamos', desc: 'Cámaras de inspección y cárcamos de cables sin drenajes de bombeo activos expusieron al cable anterior a condiciones de inmersión prolongada.', critical: true }
    ]
  },
  'medicion': {
    badge: 'Medición',
    title: 'Causas Asociadas a Medición y Control',
    causes: [
      { title: 'Falta de pruebas periódicas de aislamiento', desc: 'No se habían programado mediciones predictivas de resistencia de aislamiento (megado) en el tramo de MT en los últimos 4 años.', critical: true },
      { title: 'Ausencia de monitoreo de descargas parciales', desc: 'No se contaba con mediciones de descargas parciales en los terminales interiores, perdiendo la oportunidad de alertar sobre tracking eléctrico.', critical: false }
    ]
  }
};

// Select a cause in the Ishikawa Tab and render detailed cards
function selectBone(category) {
  // Reset active classes on bones
  document.querySelectorAll('.fishbone-bone-group').forEach(group => {
    group.classList.remove('active');
  });
  
  // Highlight the selected bone
  const boneEl = document.getElementById(`bone-${category}`);
  if (boneEl) {
    boneEl.classList.add('active');
  }
  
  // Get data and render it
  const data = ishikawaCauses[category];
  if (!data) return;
  
  document.getElementById('cause-badge').innerText = data.badge;
  document.getElementById('cause-title').innerText = data.title;
  
  const listContainer = document.getElementById('cause-list');
  listContainer.innerHTML = '';
  
  data.causes.forEach(cause => {
    const cardEl = document.createElement('div');
    cardEl.className = `cause-item-card ${cause.critical ? 'critical' : ''}`;
    
    cardEl.innerHTML = `
      <div class="cause-item-title">${cause.title} ${cause.critical ? '<span style="color:var(--accent-red); font-size:10px; font-weight:800;">[CRÍTICA]</span>' : ''}</div>
      <div class="cause-item-desc">${cause.desc}</div>
    `;
    listContainer.appendChild(cardEl);
  });
}

// Switch between tabs
function switchTab(event, tabId) {
  // Hide all tab panes
  document.querySelectorAll('.tab-pane').forEach(pane => {
    pane.classList.remove('active');
  });
  
  // Deactivate all tab buttons
  document.querySelectorAll('.tab-btn').forEach(btn => {
    btn.classList.remove('active');
  });
  
  // Show active tab and button
  document.getElementById(tabId).classList.add('active');
  event.currentTarget.classList.add('active');
}

// Highlight interactive 5 Whys steps
function highlightWhyStep(stepNum) {
  document.querySelectorAll('.why-step-card').forEach((card, idx) => {
    if (idx + 1 === stepNum) {
      card.style.borderColor = 'var(--accent-yellow)';
      card.style.boxShadow = '0 6px 24px var(--accent-yellow-glow)';
      card.querySelector('.why-number-badge').style.background = 'var(--accent-yellow)';
      card.querySelector('.why-number-badge').style.color = '#0b0f19';
      card.querySelector('.why-number-badge').style.borderColor = 'var(--accent-yellow)';
    } else {
      card.style.borderColor = 'var(--border-color)';
      card.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.15)';
      card.querySelector('.why-number-badge').style.background = 'rgba(59, 130, 246, 0.1)';
      card.querySelector('.why-number-badge').style.color = 'var(--accent-blue)';
      card.querySelector('.why-number-badge').style.borderColor = 'var(--accent-blue)';
    }
  });
}

// --- ELECTRICAL TEST SIMULATOR LAB ---
const testsData = [
  {
    id: 'insulation',
    name: 'Resistencia de Aislamiento',
    cardId: 'test-card-insulation',
    badgeId: 'badge-insulation',
    dataId: 'data-insulation',
    steps: [
      { label: 'Tensión Ensayo AT:', val: '5000 V CC' },
      { label: 'AT - BT:', val: '15,400 MΩ', class: 'success' },
      { label: 'AT - Tierra:', val: '12,800 MΩ', class: 'success' },
      { label: 'BT - Tierra:', val: '8,200 MΩ', class: 'success' }
    ]
  },
  {
    id: 'ip',
    name: 'Índice de Polarización',
    cardId: 'test-card-ip',
    badgeId: 'badge-ip',
    dataId: 'data-ip',
    steps: [
      { label: 'Fórmula:', val: 'R(10 min) / R(1 min)' },
      { label: 'Resistencia 1 min:', val: '5,100 MΩ' },
      { label: 'Resistencia 10 min:', val: '12,750 MΩ' },
      { label: 'Índice Calculado (IP):', val: '2.50 (Excelente)', class: 'success' }
    ]
  },
  {
    id: 'ttr',
    name: 'Relación de Transformación',
    cardId: 'test-card-ttr',
    badgeId: 'badge-ttr',
    dataId: 'data-ttr',
    steps: [
      { label: 'TAP Seleccionado:', val: 'TAP 3 (Nominal 13.8 kV)' },
      { label: 'Nominal Esperada:', val: '54.33 V/V' },
      { label: 'Fase A | Fase B | Fase C:', val: '54.31 | 54.34 | 54.32' },
      { label: 'Desviación Máxima:', val: '0.04% (Cumple)', class: 'success' }
    ]
  },
  {
    id: 'winding',
    name: 'Resistencia de Devanados',
    cardId: 'test-card-winding',
    badgeId: 'badge-winding',
    dataId: 'data-winding',
    steps: [
      { label: 'Devanado AT (H1-H2):', val: '1.450 Ω' },
      { label: 'Devanado BT (X1-X2):', val: '4.12 mΩ' },
      { label: 'Desequilibrio Fases AT:', val: '0.27% (Pasa)', class: 'success' },
      { label: 'Desequilibrio Fases BT:', val: '0.97% (Pasa)', class: 'success' }
    ]
  },
  {
    id: 'tandelta',
    name: 'Tangente Delta / Factor Disipación',
    cardId: 'test-card-tandelta',
    badgeId: 'badge-tandelta',
    dataId: 'data-tandelta',
    steps: [
      { label: 'CH (AT a Tierra):', val: '0.35%', class: 'success' },
      { label: 'CL (BT a Tierra):', val: '0.42%', class: 'success' },
      { label: 'CHL (Entre AT y BT):', val: '0.31%', class: 'success' }
    ]
  },
  {
    id: 'excitation',
    name: 'Corriente de Excitación',
    cardId: 'test-card-excitation',
    badgeId: 'badge-excitation',
    dataId: 'data-excitation',
    steps: [
      { label: 'Tensión de Prueba:', val: '10,000 V CA' },
      { label: 'Fase lateral A (H1):', val: '18.2 mA' },
      { label: 'Fase central B (H2):', val: '11.4 mA' },
      { label: 'Fase lateral C (H3):', val: '18.1 mA (Simétrica)', class: 'success' }
    ]
  },
  {
    id: 'vlf',
    name: 'Prueba de Tensión Aplicada VLF',
    cardId: 'test-card-vlf',
    badgeId: 'badge-vlf',
    dataId: 'data-vlf',
    steps: [
      { label: 'Tensión Ensayo VLF (0.1 Hz):', val: '22 kV RMS / 31 kV Pico' },
      { label: 'Tiempo de Ensayo (IEEE 400.2):', val: '30 Minutos' },
      { label: 'Corriente de Fuga Máxima:', val: '0.12 mA', class: 'success' },
      { label: 'Resultado de Aislamiento:', val: 'Sin Descarga Disruptiva (PASSED)', class: 'success' }
    ]
  }
];

function startTestSimulation() {
  const runBtn = document.getElementById('run-simulation-btn');
  const progressContainer = document.getElementById('test-progress-container');
  const progressBar = document.getElementById('test-progress-bar');
  
  // Disable button and show progress bar
  runBtn.disabled = true;
  runBtn.innerText = 'Simulando Ensayos Eléctricos...';
  progressContainer.style.display = 'block';
  progressBar.style.width = '0%';
  
  // Reset all cards to pending
  testsData.forEach(test => {
    const card = document.getElementById(test.cardId);
    const badge = document.getElementById(test.badgeId);
    const dataBlock = document.getElementById(test.dataId);
    
    card.classList.remove('passed', 'active-run');
    badge.className = 'test-badge pending';
    badge.innerText = 'Pendiente';
    
    // Reset data fields to ---
    let resetHtml = '';
    test.steps.forEach(s => {
      resetHtml += `<div class="test-data-row"><span>${s.label}</span> <span class="test-data-val">---</span></div>`;
    });
    dataBlock.innerHTML = resetHtml;
  });
  
  let currentTestIndex = 0;
  
  function runNextTest() {
    if (currentTestIndex >= testsData.length) {
      // Simulation complete!
      progressBar.style.width = '100%';
      runBtn.disabled = false;
      runBtn.innerHTML = '<span>✓</span> Ensayos Exitosos - Equipo Certificado';
      runBtn.style.background = 'linear-gradient(135deg, var(--accent-green) 0%, #047857 100%)';
      runBtn.style.boxShadow = '0 4px 14px var(--accent-green-glow)';
      
      // Delay before resetting button style
      setTimeout(() => {
        runBtn.innerHTML = '<span>▶️</span> Re-ejecutar Protocolo';
        runBtn.style.background = '';
        runBtn.style.boxShadow = '';
      }, 5000);
      return;
    }
    
    const test = testsData[currentTestIndex];
    const card = document.getElementById(test.cardId);
    const badge = document.getElementById(test.badgeId);
    const dataBlock = document.getElementById(test.dataId);
    
    // Set status to running
    card.classList.add('active-run');
    badge.className = 'test-badge running';
    badge.innerText = 'Midiendo...';
    
    // Calculate progress percentage
    let percentage = (currentTestIndex / testsData.length) * 100;
    progressBar.style.width = `${percentage}%`;
    
    // Simulate measurement time (1.2 seconds per test)
    setTimeout(() => {
      // Set to passed and update data fields
      card.classList.remove('active-run');
      card.classList.add('passed');
      badge.className = 'test-badge passed';
      badge.innerText = 'Aprobado';
      
      let finalHtml = '';
      test.steps.forEach(s => {
        finalHtml += `
          <div class="test-data-row">
            <span>${s.label}</span> 
            <span class="test-data-val ${s.class ? s.class : ''}">${s.val}</span>
          </div>`;
      });
      dataBlock.innerHTML = finalHtml;
      
      currentTestIndex++;
      runNextTest();
    }, 1200);
  }
  
  // Start the chain
  runNextTest();
}

// Initial initialization
window.addEventListener('DOMContentLoaded', () => {
  // Select "materiales" causes on load
  selectBone('materiales');
});
