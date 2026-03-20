const PERIODS = ["manha","tarde","noite"];
const PERIOD_LABEL = { manha:"Manhã", tarde:"Tarde", noite:"Noite" };
const SHIFT_LABEL = { manha_tarde:"Manhã + Tarde", tarde_noite:"Tarde + Noite" };
const SERVICE_MODE_LABEL = { instalacao:"Só instalação", manutencao:"Só manutenção", ambos:"Instalação + manutenção" };
const SERVICE_LABEL = { instalacao:"Instalação", manutencao:"Manutenção" };
const SERVICE_TAG = { instalacao:"INS", manutencao:"MAN" };
const WEEKDAY = ["DOM","SEG","TER","QUA","QUI","SEX","SÁB"];
const CURRENT_USER = "Usuário atual";

const state = {
  simpleMode: "regiao",
  currentRegion: null,
  currentTechId: null,
  filters: { date:"2026-03-23", mode:"todos", coordinator:"todos", region:"todas", status:"todos", search:"" },
  regions: ["Centro","Dourado","Jardim Amélia","Pedrosos","Passa Três"],
  technicians: [
    {
      id: 1, name: "Ronan Silva", coordinator: "João Freitas", region: "Centro", shift: "manha_tarde", serviceMode: "instalacao",
      capacity: {
        "2026-03-23": { manha:{instalacao:2,manutencao:0}, tarde:{instalacao:2,manutencao:0}, noite:{instalacao:0,manutencao:0} },
        "2026-03-24": { manha:{instalacao:2,manutencao:0}, tarde:{instalacao:2,manutencao:0}, noite:{instalacao:0,manutencao:0} },
        "2026-03-25": { manha:{instalacao:2,manutencao:0}, tarde:{instalacao:2,manutencao:0}, noite:{instalacao:0,manutencao:0} }
      },
      schedule: {
        "2026-03-23": { manha:[{client:"Maria de Fátima Rodrigues",service:"instalacao",location:"JD do Sul",os:"OS-2001"}], tarde:[{client:"Andrea Thomazella",service:"instalacao",location:"Cond Faz Sta Helena",os:"OS-2002"}], noite:[] },
        "2026-03-24": { manha:[], tarde:[], noite:[] },
        "2026-03-25": { manha:[{client:"Raildo Santana",service:"instalacao",location:"Passa Três",os:"OS-2003"}], tarde:[{client:"Marina do Prado",service:"instalacao",location:"Cid Planejada II",os:"OS-2004"}], noite:[] }
      }
    },
    {
      id: 2, name: "Carlos Antônio", coordinator: "João Freitas", region: "Jardim Amélia", shift: "tarde_noite", serviceMode: "manutencao",
      capacity: {
        "2026-03-23": { manha:{instalacao:0,manutencao:0}, tarde:{instalacao:0,manutencao:3}, noite:{instalacao:0,manutencao:2} },
        "2026-03-24": { manha:{instalacao:0,manutencao:0}, tarde:{instalacao:0,manutencao:2}, noite:{instalacao:0,manutencao:2} }
      },
      schedule: {
        "2026-03-23": { manha:[], tarde:[{client:"Maria Oliveira",service:"manutencao",location:"Jardim Amélia",os:"OS-1101"}], noite:[{client:"Escola Municipal",service:"manutencao",location:"Jardim Amélia",os:"OS-1102"}] },
        "2026-03-24": { manha:[], tarde:[{client:"NC Hab Padre A Bolin",service:"manutencao",location:"Jardim Amélia",os:"OS-1103"}], noite:[] }
      }
    },
    {
      id: 3, name: "Bruno Gabriel", coordinator: "Marina Alves", region: "Dourado", shift: "manha_tarde", serviceMode: "ambos",
      capacity: {
        "2026-03-23": { manha:{instalacao:2,manutencao:1}, tarde:{instalacao:2,manutencao:1}, noite:{instalacao:0,manutencao:0} },
        "2026-03-24": { manha:{instalacao:2,manutencao:1}, tarde:{instalacao:2,manutencao:1}, noite:{instalacao:0,manutencao:0} }
      },
      schedule: {
        "2026-03-23": { manha:[{client:"Lucas Pereira",service:"instalacao",location:"Dourado",os:"OS-1201"},{client:"Padaria Dourado",service:"manutencao",location:"Dourado",os:"OS-1202"}], tarde:[{client:"Alex Souza",service:"instalacao",location:"Dourado",os:"OS-1203"}], noite:[] },
        "2026-03-24": { manha:[{client:"Marcone Moreira",service:"instalacao",location:"Res Hípica Jaguari",os:"OS-1204"}], tarde:[{client:"Cristovânia da Silva",service:"instalacao",location:"JD Recreio",os:"OS-1205"}], noite:[] }
      }
    },
    {
      id: 4, name: "Adilson Almeida", coordinator: "Marina Alves", region: "Pedrosos", shift: "tarde_noite", serviceMode: "instalacao",
      capacity: {
        "2026-03-23": { manha:{instalacao:0,manutencao:0}, tarde:{instalacao:2,manutencao:0}, noite:{instalacao:1,manutencao:0} }
      },
      schedule: {
        "2026-03-23": { manha:[], tarde:[{client:"Rafael Martins",service:"instalacao",location:"Pedrosos",os:"OS-1301"}], noite:[] }
      }
    },
    {
      id: 5, name: "Anderson Hinho", coordinator: "Marina Alves", region: "Passa Três", shift: "manha_tarde", serviceMode: "manutencao",
      capacity: {
        "2026-03-23": { manha:{instalacao:0,manutencao:2}, tarde:{instalacao:0,manutencao:2}, noite:{instalacao:0,manutencao:0} }
      },
      schedule: {
        "2026-03-23": { manha:[{client:"Tatiane Villin",service:"manutencao",location:"Passa Três",os:"OS-1401"}], tarde:[{client:"Jéssica Pereira",service:"manutencao",location:"Passa Três",os:"OS-1402"}], noite:[] }
      }
    }
  ],
  reservations: [
    { date:"2026-03-23", region:"Centro", technician:"Ronan Silva", period:"tarde", service:"instalacao", os:"OS-RES-001", client:"Cliente reservado comercial", location:"Centro / Rua A", note:"Aguardando confirmação" }
  ],
  blocks: [
    { type:"regiao", target:"Pedrosos", period:"noite", startDate:"2026-03-23", endDate:"2026-03-23", reason:"Equipe reduzida no período noturno" }
  ],
  logs: [
    { ts:"2026-03-20 10:12", user:"Marina Alves", action:"Reserva criada", details:"Ronan Silva • 23/03/2026 • Instalação • Tarde • OS OS-RES-001 • Cliente Cliente reservado comercial • Localização Centro / Rua A" },
    { ts:"2026-03-20 10:25", user:"João Freitas", action:"Bloqueio aplicado", details:"Região Pedrosos • Noite • 23/03/2026 até 23/03/2026 • Motivo: Equipe reduzida no período noturno" }
  ]
};

function byId(id){ return document.getElementById(id); }
function pad(n){ return String(n).padStart(2,"0"); }
function formatDateBR(dateStr){ if(!dateStr) return "-"; const [y,m,d] = dateStr.split("-"); return `${d}/${m}/${y}`; }
function toDate(v){ return new Date(v + "T00:00:00"); }
function iso(d){ return d.toISOString().slice(0,10); }
function weekdayLabel(dateStr){ return WEEKDAY[toDate(dateStr).getDay()]; }
function capClone(cap){ return JSON.parse(JSON.stringify(cap)); }

function logAction(action, details){
  const now = new Date();
  const ts = `${now.getFullYear()}-${pad(now.getMonth()+1)}-${pad(now.getDate())} ${pad(now.getHours())}:${pad(now.getMinutes())}`;
  state.logs.unshift({ ts, user: CURRENT_USER, action, details });
}
function weekStart(dateStr){
  const d = toDate(dateStr);
  const day = d.getDay();
  const diff = (day === 0 ? -6 : 1 - day);
  d.setDate(d.getDate() + diff);
  return iso(d);
}
function weekDates(dateStr){
  const start = toDate(weekStart(dateStr));
  const out = [];
  for(let i=0;i<7;i++){
    const d = new Date(start);
    d.setDate(start.getDate()+i);
    out.push(iso(d));
  }
  return out;
}
function ensureDateStructure(tech, date){
  if(!tech.capacity[date]){
    tech.capacity[date] = { manha:{instalacao:0,manutencao:0}, tarde:{instalacao:0,manutencao:0}, noite:{instalacao:0,manutencao:0} };
  }
  if(!tech.schedule[date]){
    tech.schedule[date] = { manha:[], tarde:[], noite:[] };
  }
}
function getTechById(id){ return state.technicians.find(t => t.id === id); }
function isPeriodActive(tech, period){
  return (tech.shift === "manha_tarde" && ["manha","tarde"].includes(period)) ||
         (tech.shift === "tarde_noite" && ["tarde","noite"].includes(period));
}
function isBlocked(type, target, period, date){
  return state.blocks.some(b => b.type === type && b.target === target && b.period === period && date >= b.startDate && date <= b.endDate);
}
function getReservationsFor(tech, date, period, service=null){
  return state.reservations.filter(r => r.technician === tech.name && r.date === date && r.period === period && (!service || r.service === service));
}
function periodStats(tech, date, period){
  ensureDateStructure(tech, date);
  const cap = tech.capacity[date][period];
  const list = tech.schedule[date][period] || [];
  const reservations = getReservationsFor(tech, date, period);
  const occupied = {
    instalacao: list.filter(i => i.service === "instalacao").length,
    manutencao: list.filter(i => i.service === "manutencao").length
  };
  const reserved = {
    instalacao: reservations.filter(i => i.service === "instalacao").length,
    manutencao: reservations.filter(i => i.service === "manutencao").length
  };
  const totalCapacity = cap.instalacao + cap.manutencao;
  const totalOccupied = occupied.instalacao + occupied.manutencao + reserved.instalacao + reserved.manutencao;
  return { cap, occupied, reserved, totalCapacity, totalOccupied };
}
function getStatus(totalOccupied, totalCapacity, blocked, hasReserve=false){
  if(blocked || totalCapacity <= 0) return "bloqueado";
  if(hasReserve && totalOccupied < totalCapacity) return "reservado";
  const ratio = totalCapacity === 0 ? 0 : totalOccupied / totalCapacity;
  if(ratio >= 1) return "lotado";
  if(ratio >= 0.75) return "atencao";
  return "disponivel";
}
function techStatus(tech, date){
  let best = "disponivel";
  const weight = { disponivel:1, reservado:2, atencao:3, lotado:4, bloqueado:5 };
  PERIODS.forEach(period => {
    const active = isPeriodActive(tech, period);
    const blocked = isBlocked("tecnico", tech.name, period, date) || isBlocked("regiao", tech.region, period, date);
    const s = periodStats(tech, date, period);
    const reserveCount = s.reserved.instalacao + s.reserved.manutencao;
    const status = active ? getStatus(s.totalOccupied, s.totalCapacity, blocked, reserveCount > 0) : "bloqueado";
    if(weight[status] > weight[best]) best = status;
  });
  return best;
}
function availableCapacityForReservation(tech, date, period, service){
  if(!tech) return 0;
  if(!isPeriodActive(tech, period)) return 0;
  if(isBlocked("tecnico", tech.name, period, date) || isBlocked("regiao", tech.region, period, date)) return 0;
  const s = periodStats(tech, date, period);
  return Math.max(s.cap[service] - (s.occupied[service] + s.reserved[service]), 0);
}
function filteredTechnicians(){
  return state.technicians.filter(tech => {
    const coordinatorOk = state.filters.coordinator === "todos" || tech.coordinator === state.filters.coordinator;
    const modeOk = state.filters.mode === "todos" || tech.coordinator === state.filters.coordinator;
    const regionOk = state.filters.region === "todas" || tech.region === state.filters.region;
    const searchOk = tech.name.toLowerCase().includes(state.filters.search.toLowerCase());
    const statusOk = state.filters.status === "todos" || techStatus(tech, state.filters.date) === state.filters.status;
    return coordinatorOk && modeOk && regionOk && searchOk && statusOk;
  });
}
function aggregateRegions(){
  const map = {};
  filteredTechnicians().forEach(tech => {
    if(!map[tech.region]){
      map[tech.region] = { region: tech.region, periods: { manha:{occupied:0,capacity:0,reserved:0}, tarde:{occupied:0,capacity:0,reserved:0}, noite:{occupied:0,capacity:0,reserved:0} } };
    }
    PERIODS.forEach(period => {
      if(!isPeriodActive(tech, period)) return;
      const s = periodStats(tech, state.filters.date, period);
      map[tech.region].periods[period].occupied += s.totalOccupied;
      map[tech.region].periods[period].capacity += s.totalCapacity;
      map[tech.region].periods[period].reserved += s.reserved.instalacao + s.reserved.manutencao;
    });
  });
  return Object.values(map);
}

function populateFilters(){
  byId("filterDate").value = state.filters.date;
  const coordinators = [...new Set(state.technicians.map(t => t.coordinator))];
  byId("filterCoordinator").innerHTML = `<option value="todos">Todos</option>` + coordinators.map(c => `<option value="${c}">${c}</option>`).join("");
  byId("filterCoordinator").value = state.filters.coordinator;
  byId("filterRegion").innerHTML = `<option value="todas">Todas</option>` + state.regions.map(r => `<option value="${r}">${r}</option>`).join("");
  byId("filterRegion").value = state.filters.region;
  byId("filterMode").value = state.filters.mode;
  byId("filterStatus").value = state.filters.status;
  byId("filterSearch").value = state.filters.search;
}
function renderStats(){
  let totalCap = 0, totalOcc = 0, reservations = 0, lotados = 0;
  const blockedRegions = new Set();
  filteredTechnicians().forEach(tech => {
    if(techStatus(tech, state.filters.date) === "lotado") lotados++;
    PERIODS.forEach(period => {
      if(!isPeriodActive(tech, period)) return;
      const s = periodStats(tech, state.filters.date, period);
      totalCap += s.totalCapacity;
      totalOcc += s.totalOccupied;
      reservations += s.reserved.instalacao + s.reserved.manutencao;
      if(isBlocked("regiao", tech.region, period, state.filters.date)) blockedRegions.add(tech.region);
    });
  });
  const cards = [
    ["Capacidade total hoje", `${totalCap} OS`],
    ["OS ocupadas + reservadas", `${totalOcc}`],
    ["Reservas comerciais", `${reservations}`],
    ["Regiões bloqueadas", `${blockedRegions.size}`],
    ["Técnicos lotados", `${lotados}`]
  ];
  byId("stats").innerHTML = cards.map(([label,val]) => `<div class="stat"><div class="stat-label">${label}</div><div class="stat-val">${val}</div></div>`).join("");
}
function renderLogs(){
  byId("logsList").innerHTML = state.logs.length ? state.logs.map(log => `
    <div class="log-card">
      <h4>${log.action}</h4>
      <p>${log.details}</p>
      <div class="log-meta">
        <span class="badge atencao">Usuário: ${log.user}</span>
        <span class="badge atencao">${log.ts}</span>
      </div>
    </div>
  `).join("") : `<p class="empty-note">Sem registros.</p>`;
}
function renderCalendarGrid(){
  const grid = byId("calendarGrid");
  if(state.simpleMode === "regiao"){
    const rows = aggregateRegions().map(region => {
      function cell(period){
        const p = region.periods[period];
        const blocked = isBlocked("regiao", region.region, period, state.filters.date);
        const status = getStatus(p.occupied, p.capacity, blocked, p.reserved > 0);
        const detail = blocked ? "Bloqueado" : `${Math.max(p.capacity-p.occupied,0)} vagas${p.reserved > 0 ? ` • ${p.reserved} reserva(s)` : ""}`;
        return `<div class="cal-cell"><div class="cal-chip ${status}" data-region="${region.region}"><div><div class="name">${region.region}</div><div class="meta">${detail}</div></div><span class="badge ${status}">${status[0].toUpperCase()+status.slice(1)}</span></div></div>`;
      }
      return `<div class="cal-row-title">${region.region}</div>${cell("manha")}${cell("tarde")}${cell("noite")}`;
    }).join("");
    grid.innerHTML = `<div class="cal-head">Região</div><div class="cal-head">Manhã</div><div class="cal-head">Tarde</div><div class="cal-head">Noite</div>${rows}`;
    grid.querySelectorAll("[data-region]").forEach(el => el.addEventListener("click", () => openRegionModal(el.dataset.region)));
  } else {
    const rows = filteredTechnicians().map(tech => {
      function cell(period){
        if(!isPeriodActive(tech, period)){
          return `<div class="cal-cell"><div class="cal-chip bloqueado" data-tech="${tech.id}"><div><div class="name">${tech.name}</div><div class="meta">Fora do turno</div></div><span class="badge bloqueado">Bloqueado</span></div></div>`;
        }
        const s = periodStats(tech, state.filters.date, period);
        const blocked = isBlocked("tecnico", tech.name, period, state.filters.date) || isBlocked("regiao", tech.region, period, state.filters.date);
        const reserveCount = s.reserved.instalacao + s.reserved.manutencao;
        const status = getStatus(s.totalOccupied, s.totalCapacity, blocked, reserveCount > 0);
        const detail = blocked ? "Bloqueado" : `${s.totalOccupied}/${s.totalCapacity} OS • ${tech.region}`;
        return `<div class="cal-cell"><div class="cal-chip ${status}" data-tech="${tech.id}"><div><div class="name">${tech.name}</div><div class="meta">${detail}</div></div><span class="badge ${status}">${status[0].toUpperCase()+status.slice(1)}</span></div></div>`;
      }
      return `<div class="cal-row-title">${tech.name}<span class="meta">${tech.region}</span></div>${cell("manha")}${cell("tarde")}${cell("noite")}`;
    }).join("");
    grid.innerHTML = `<div class="cal-head">Técnico</div><div class="cal-head">Manhã</div><div class="cal-head">Tarde</div><div class="cal-head">Noite</div>${rows}`;
    grid.querySelectorAll("[data-tech]").forEach(el => el.addEventListener("click", () => openTechModal(Number(el.dataset.tech))));
  }
}
function populateWeekTechSelect(){
  const sel = byId("weekTechSelect");
  const techs = filteredTechnicians();
  const current = sel.value;
  sel.innerHTML = techs.map(t => `<option value="${t.name}">${t.name}</option>`).join("");
  if(techs.some(t => t.name === current)){
    sel.value = current;
  } else if(techs.length){
    sel.value = techs[0].name;
  }
}
function buildPeriodBoard(techName){
  const dates = weekDates(state.filters.date);
  const tech = state.technicians.find(t => t.name === techName);
  const board = {};
  dates.forEach(d => {
    board[d] = { manha:{ real:[], res:[], blocked:false, capacity:null }, tarde:{ real:[], res:[], blocked:false, capacity:null }, noite:{ real:[], res:[], blocked:false, capacity:null } };
    if(tech){
      ensureDateStructure(tech, d);
      PERIODS.forEach(period => {
        board[d][period].capacity = tech.capacity[d][period];
        board[d][period].blocked = isBlocked("tecnico", tech.name, period, d) || isBlocked("regiao", tech.region, period, d) || !isPeriodActive(tech, period);
        board[d][period].real = (tech.schedule[d][period] || []).map(item => ({...item}));
        board[d][period].res = getReservationsFor(tech, d, period).map(item => ({...item}));
      });
    }
  });
  return { dates, tech, board };
}
function periodCellHTML(periodData, period){
  const capacity = periodData.capacity || { instalacao:0, manutencao:0 };
  const realCount = periodData.real.length;
  const resCount = periodData.res.length;
  const totalCap = capacity.instalacao + capacity.manutencao;
  const status = periodData.blocked ? "bloqueado" : getStatus(realCount + resCount, totalCap, false, resCount > 0);
  const rows = [];
  rows.push(`<div class="period-cap"><span>${PERIOD_LABEL[period]}</span><strong>${periodData.blocked ? "Bloqueado" : `${realCount+resCount}/${totalCap}`}</strong></div>`);
  rows.push(`<div class="period-cap small-cap">INS ${capacity.instalacao} • MAN ${capacity.manutencao}</div>`);
  if(periodData.real.length){
    periodData.real.forEach(item => rows.push(`<div class="period-item real"><div class="item-top"><strong>${item.client}</strong><span>${SERVICE_TAG[item.service] || "OS"}</span></div><div class="item-sub">${item.location}</div></div>`));
  }
  if(periodData.res.length){
    periodData.res.forEach(item => rows.push(`<div class="period-item reserved"><div class="item-top"><strong>${item.client}</strong><span>RES</span></div><div class="item-sub">${item.location}</div></div>`));
  }
  if(!periodData.real.length && !periodData.res.length){
    rows.push(`<div class="period-empty">Sem item no período</div>`);
  }
  return `<div class="period-cell ${status}">${rows.join("")}</div>`;
}
function renderPeriodTable(){
  populateWeekTechSelect();
  const techName = byId("weekTechSelect").value;
  const { dates, tech, board } = buildPeriodBoard(techName);
  const table = byId("periodTable");
  let html = `<thead><tr><th class="sticky-col">PERÍODO</th>${dates.map(d => `<th>${formatDateBR(d).slice(0,5)} ${weekdayLabel(d)}</th>`).join("")}</tr><tr><th class="sticky-col tech-band" colspan="8">${techName ? `0 - ${techName.toUpperCase()}` : "SELECIONE UM TÉCNICO"}</th></tr></thead><tbody>`;
  PERIODS.forEach(period => {
    html += `<tr><td class="sticky-col period-name">${PERIOD_LABEL[period]}</td>`;
    dates.forEach(d => { html += `<td>${periodCellHTML(board[d][period], period)}</td>`; });
    html += `</tr>`;
  });
  html += `</tbody>`;
  table.innerHTML = html;
}
function metricRows(metrics){
  return `<div class="metric-list">
    <div class="metric-row"><span>Capacidade total</span><strong>${metrics.capacity}</strong></div>
    <div class="metric-row"><span>OS ocupadas</span><strong>${metrics.occupied}</strong></div>
    <div class="metric-row"><span>Reservas</span><strong>${metrics.reserved}</strong></div>
    <div class="metric-row"><span>Vagas disponíveis</span><strong>${Math.max(metrics.capacity-metrics.occupied-metrics.reserved,0)}</strong></div>
    <div class="metric-row"><span>Técnicos vinculados</span><strong>${metrics.techs.join(", ") || "-"}</strong></div>
  </div>`;
}
function openRegionModal(regionName){
  state.currentRegion = regionName;
  const techs = filteredTechnicians().filter(t => t.region === regionName);
  byId("regionModalTitle").textContent = `Overview da região - ${regionName}`;
  byId("regionModalSubtitle").textContent = `Data: ${formatDateBR(state.filters.date)} • Serviços, técnicos, clientes e reservas.`;
  const install = { capacity:0, occupied:0, reserved:0, techs:[] };
  const maint = { capacity:0, occupied:0, reserved:0, techs:[] };
  techs.forEach(tech => {
    install.techs.push(tech.name); maint.techs.push(tech.name);
    PERIODS.forEach(period => {
      if(!isPeriodActive(tech, period)) return;
      const s = periodStats(tech, state.filters.date, period);
      install.capacity += s.cap.instalacao; install.occupied += s.occupied.instalacao; install.reserved += s.reserved.instalacao;
      maint.capacity += s.cap.manutencao; maint.occupied += s.occupied.manutencao; maint.reserved += s.reserved.manutencao;
    });
  });
  byId("regionInstall").innerHTML = metricRows(install);
  byId("regionMaint").innerHTML = metricRows(maint);
  byId("regionClients").innerHTML = PERIODS.map(period => {
    const entries = [];
    techs.forEach(tech => {
      (tech.schedule[state.filters.date]?.[period] || []).forEach(item => entries.push({client:item.client, service:SERVICE_LABEL[item.service], tech:tech.name, location:item.location, os:item.os, reserved:false}));
      getReservationsFor(tech, state.filters.date, period).forEach(item => entries.push({client:item.client, service:SERVICE_LABEL[item.service], tech:tech.name, location:item.location, os:item.os, reserved:true}));
    });
    return `<div class="client-col"><h5>${PERIOD_LABEL[period]}</h5>${entries.length ? entries.map(e => `<div class="client-item ${e.reserved ? "reserved" : ""}"><strong>${e.client}</strong><span>${e.service}</span><span>${e.tech}</span><span>${e.location}</span><span>${e.os}${e.reserved ? " • Reserva comercial" : ""}</span></div>`).join("") : `<div class="empty-note">Sem item no período.</div>`}</div>`;
  }).join("");
  openModal("regionModal");
}
function openTechModal(id){
  state.currentTechId = id;
  const tech = getTechById(id);
  byId("techModalTitle").textContent = `Overview do técnico - ${tech.name}`;
  byId("techModalSubtitle").textContent = `Data: ${formatDateBR(state.filters.date)} • Clientes, reservas e capacidade detalhada.`;
  byId("techSummary").innerHTML = `<div class="metric-list">
    <div class="metric-row"><span>Coordenador</span><strong>${tech.coordinator}</strong></div>
    <div class="metric-row"><span>Região</span><strong>${tech.region}</strong></div>
    <div class="metric-row"><span>Turno</span><strong>${SHIFT_LABEL[tech.shift]}</strong></div>
    <div class="metric-row"><span>Serviços</span><strong>${SERVICE_MODE_LABEL[tech.serviceMode]}</strong></div>
  </div>`;
  byId("techCapacity").innerHTML = `<div class="metric-list">${PERIODS.map(period => {
    if(!isPeriodActive(tech, period)) return `<div class="metric-row"><span>${PERIOD_LABEL[period]}</span><strong>Fora do turno</strong></div>`;
    const s = periodStats(tech, state.filters.date, period);
    return `<div class="metric-row"><span>${PERIOD_LABEL[period]}</span><strong>INS ${s.occupied.instalacao+s.reserved.instalacao}/${s.cap.instalacao} • MAN ${s.occupied.manutencao+s.reserved.manutencao}/${s.cap.manutencao}</strong></div>`;
  }).join("")}</div>`;
  byId("techClients").innerHTML = PERIODS.map(period => {
    const entries = [];
    (tech.schedule[state.filters.date]?.[period] || []).forEach(item => entries.push({client:item.client, service:SERVICE_LABEL[item.service], location:item.location, os:item.os, reserved:false}));
    getReservationsFor(tech, state.filters.date, period).forEach(item => entries.push({client:item.client, service:SERVICE_LABEL[item.service], location:item.location, os:item.os, reserved:true}));
    return `<div class="client-col"><h5>${PERIOD_LABEL[period]}</h5>${entries.length ? entries.map(e => `<div class="client-item ${e.reserved ? "reserved" : ""}"><strong>${e.client}</strong><span>${e.service}</span><span>${e.location}</span><span>${e.os}${e.reserved ? " • Reserva comercial" : ""}</span></div>`).join("") : `<div class="empty-note">Sem item no período.</div>`}</div>`;
  }).join("");
  openModal("techModal");
}
function renderCoordinatorSummary(){
  const map = {};
  state.technicians.forEach(tech => {
    if(!map[tech.coordinator]) map[tech.coordinator] = { total:0, regions:new Set(), mt:0, tn:0 };
    map[tech.coordinator].total++;
    map[tech.coordinator].regions.add(tech.region);
    if(tech.shift === "manha_tarde") map[tech.coordinator].mt++;
    else map[tech.coordinator].tn++;
  });
  byId("coordinatorSummary").innerHTML = Object.entries(map).map(([coord,data]) => `<div class="log-card"><h4>${coord}</h4><p>${data.total} técnico(s) • ${data.regions.size} região(ões)</p><div class="log-meta"><span class="badge disponivel">Manhã + Tarde: ${data.mt}</span><span class="badge atencao">Tarde + Noite: ${data.tn}</span></div></div>`).join("");
}
function populateConfigForm(){
  byId("cfgTech").innerHTML = state.technicians.map(t => `<option value="${t.id}">${t.name}</option>`).join("");
  byId("cfgCoordinator").innerHTML = [...new Set(state.technicians.map(t => t.coordinator))].map(c => `<option value="${c}">${c}</option>`).join("");
  byId("cfgRegion").innerHTML = state.regions.map(r => `<option value="${r}">${r}</option>`).join("");
  byId("cfgDate").value = state.filters.date;
  loadConfigTech();
}
function setConfigInputState(shift, serviceMode){
  ["instalacao","manutencao"].forEach(service => {
    byId(`cap_manha_${service}`).disabled = shift !== "manha_tarde";
    byId(`cap_noite_${service}`).disabled = shift !== "tarde_noite";
    byId(`cap_tarde_${service}`).disabled = false;
  });
  if(serviceMode === "instalacao"){ ["manha","tarde","noite"].forEach(period => byId(`cap_${period}_manutencao`).disabled = true); }
  if(serviceMode === "manutencao"){ ["manha","tarde","noite"].forEach(period => byId(`cap_${period}_instalacao`).disabled = true); }
}
function loadConfigTech(){
  const tech = getTechById(Number(byId("cfgTech").value));
  const date = byId("cfgDate").value || state.filters.date;
  ensureDateStructure(tech, date);
  byId("cfgCoordinator").value = tech.coordinator;
  byId("cfgRegion").value = tech.region;
  byId("cfgShift").value = tech.shift;
  byId("cfgServiceMode").value = tech.serviceMode;
  ["manha","tarde","noite"].forEach(period => ["instalacao","manutencao"].forEach(service => {
    const el = byId(`cap_${period}_${service}`);
    el.disabled = false;
    el.value = tech.capacity[date][period][service];
  }));
  setConfigInputState(tech.shift, tech.serviceMode);
}
function populateQuickTargets(){
  const fill = (select, type) => {
    const values = type === "tecnico" ? state.technicians.map(t => t.name) : state.regions;
    select.innerHTML = values.map(v => `<option value="${v}">${v}</option>`).join("");
  };
  fill(byId("qaTarget"), byId("qaType").value);
  fill(byId("blockTarget"), byId("blockType").value);
}
function populateReserveForm(prefill={}){
  byId("reserveRegion").innerHTML = state.regions.map(r => `<option value="${r}">${r}</option>`).join("");
  byId("reserveRegion").value = prefill.region || state.currentRegion || state.filters.region || state.regions[0];
  const techs = state.technicians.filter(t => t.region === byId("reserveRegion").value);
  byId("reserveTech").innerHTML = techs.map(t => `<option value="${t.name}">${t.name}</option>`).join("");
  byId("reserveTech").value = prefill.tech || (state.currentTechId ? getTechById(state.currentTechId).name : techs[0]?.name || "");
  byId("reserveDate").value = prefill.date || state.filters.date;
  byId("reservePeriod").value = prefill.period || "tarde";
  byId("reserveService").value = prefill.service || "instalacao";
}
function openModal(id){ byId(id).classList.remove("hidden"); }
function closeModal(id){ byId(id).classList.add("hidden"); }
function renderAll(){
  populateFilters();
  renderStats();
  renderLogs();
  renderCalendarGrid();
  renderCoordinatorSummary();
  populateQuickTargets();
  renderPeriodTable();
}
function bindEvents(){
  byId("toggleSidebar").addEventListener("click", () => {
    byId("sidebar").classList.toggle("collapsed");
    byId("app").classList.toggle("sidebar-collapsed");
  });
  document.querySelectorAll(".menu-btn").forEach(btn => btn.addEventListener("click", () => {
    document.querySelectorAll(".menu-btn").forEach(b => b.classList.remove("active"));
    document.querySelectorAll(".view").forEach(v => v.classList.remove("active"));
    btn.classList.add("active");
    byId(`view-${btn.dataset.view}`).classList.add("active");
    if(btn.dataset.view === "configuracoes") populateConfigForm();
  }));
  document.querySelectorAll(".switch-btn").forEach(btn => btn.addEventListener("click", () => {
    document.querySelectorAll(".switch-btn").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    state.simpleMode = btn.dataset.mode;
    renderCalendarGrid();
  }));
  byId("applyFiltersBtn").addEventListener("click", () => {
    state.filters.date = byId("filterDate").value;
    state.filters.mode = byId("filterMode").value;
    state.filters.coordinator = byId("filterCoordinator").value;
    state.filters.region = byId("filterRegion").value;
    state.filters.status = byId("filterStatus").value;
    state.filters.search = byId("filterSearch").value.trim();
    renderAll();
  });
  byId("clearFiltersBtn").addEventListener("click", () => {
    state.filters = { date:"2026-03-23", mode:"todos", coordinator:"todos", region:"todas", status:"todos", search:"" };
    renderAll();
  });
  byId("weekTechSelect").addEventListener("change", renderPeriodTable);
  byId("goConfigBtn").addEventListener("click", () => document.querySelector('.menu-btn[data-view="configuracoes"]').click());
  byId("openLogsBtn").addEventListener("click", () => openModal("logsModal"));
  byId("openQuickAdjustBtn").addEventListener("click", () => { byId("qaDate").value = state.filters.date; openModal("quickAdjustModal"); });
  byId("openBlockBtn").addEventListener("click", () => { byId("blockStart").value = state.filters.date; byId("blockEnd").value = state.filters.date; openModal("blockModal"); });
  document.querySelectorAll("[data-close]").forEach(btn => btn.addEventListener("click", () => closeModal(btn.dataset.close)));

  byId("cfgTech").addEventListener("change", loadConfigTech);
  byId("cfgDate").addEventListener("change", loadConfigTech);
  byId("cfgShift").addEventListener("change", () => setConfigInputState(byId("cfgShift").value, byId("cfgServiceMode").value));
  byId("cfgServiceMode").addEventListener("change", () => setConfigInputState(byId("cfgShift").value, byId("cfgServiceMode").value));
  byId("cfgReloadBtn").addEventListener("click", loadConfigTech);

  byId("configForm").addEventListener("submit", e => {
    e.preventDefault();
    const tech = getTechById(Number(byId("cfgTech").value));
    const date = byId("cfgDate").value || state.filters.date;
    ensureDateStructure(tech, date);
    const before = {
      coordinator: tech.coordinator,
      region: tech.region,
      shift: tech.shift,
      serviceMode: tech.serviceMode,
      capacity: capClone(tech.capacity[date])
    };
    tech.coordinator = byId("cfgCoordinator").value;
    tech.region = byId("cfgRegion").value;
    tech.shift = byId("cfgShift").value;
    tech.serviceMode = byId("cfgServiceMode").value;
    ["manha","tarde","noite"].forEach(period => ["instalacao","manutencao"].forEach(service => {
      const el = byId(`cap_${period}_${service}`);
      tech.capacity[date][period][service] = el.disabled ? 0 : Number(el.value || 0);
    }));
    const after = tech.capacity[date];
    logAction("Capacidade/configuração alterada", `${tech.name} • ${formatDateBR(date)} • Coord ${before.coordinator} → ${tech.coordinator} • Região ${before.region} → ${tech.region} • Turno ${SHIFT_LABEL[before.shift]} → ${SHIFT_LABEL[tech.shift]} • Serviço ${SERVICE_MODE_LABEL[before.serviceMode]} → ${SERVICE_MODE_LABEL[tech.serviceMode]} • Antes M ${before.capacity.manha.instalacao}/${before.capacity.manha.manutencao} T ${before.capacity.tarde.instalacao}/${before.capacity.tarde.manutencao} N ${before.capacity.noite.instalacao}/${before.capacity.noite.manutencao} • Depois M ${after.manha.instalacao}/${after.manha.manutencao} T ${after.tarde.instalacao}/${after.tarde.manutencao} N ${after.noite.instalacao}/${after.noite.manutencao}`);
    renderAll();
    alert("Configuração salva.");
  });

  byId("qaType").addEventListener("change", populateQuickTargets);
  byId("blockType").addEventListener("change", populateQuickTargets);

  byId("quickAdjustForm").addEventListener("submit", e => {
    e.preventDefault();
    const type = byId("qaType").value;
    const target = byId("qaTarget").value;
    const period = byId("qaPeriod").value;
    const service = byId("qaService").value;
    const capacity = Number(byId("qaCapacity").value);
    const date = byId("qaDate").value || state.filters.date;
    let updated = 0;
    if(type === "tecnico"){
      const tech = state.technicians.find(t => t.name === target);
      ensureDateStructure(tech, date);
      tech.capacity[date][period][service] = capacity;
      updated = 1;
    } else {
      state.technicians.filter(t => t.region === target).forEach(tech => {
        ensureDateStructure(tech, date);
        if(isPeriodActive(tech, period)){
          tech.capacity[date][period][service] = capacity;
          updated++;
        }
      });
    }
    logAction("Ajuste rápido", `${target} • ${formatDateBR(date)} • ${PERIOD_LABEL[period]} • ${SERVICE_LABEL[service]} • nova capacidade ${capacity} • ${updated} registro(s)`);
    closeModal("quickAdjustModal");
    e.target.reset();
    renderAll();
  });

  byId("blockForm").addEventListener("submit", e => {
    e.preventDefault();
    const startDate = byId("blockStart").value;
    const endDate = byId("blockEnd").value;
    if(startDate > endDate){
      alert("A data final precisa ser igual ou maior que a inicial.");
      return;
    }
    const block = {
      type: byId("blockType").value,
      target: byId("blockTarget").value,
      period: byId("blockPeriod").value,
      startDate, endDate,
      reason: byId("blockReason").value.trim()
    };
    state.blocks.unshift(block);
    logAction("Bloqueio aplicado", `${block.type === "tecnico" ? "Técnico" : "Região"} ${block.target} • ${PERIOD_LABEL[block.period]} • ${formatDateBR(startDate)} até ${formatDateBR(endDate)} • Motivo: ${block.reason}`);
    closeModal("blockModal");
    e.target.reset();
    renderAll();
  });

  byId("reserveRegion").addEventListener("change", () => populateReserveForm({ region: byId("reserveRegion").value }));
  byId("reserveFromRegionBtn").addEventListener("click", () => { populateReserveForm({ region: state.currentRegion || state.filters.region }); openModal("reserveModal"); });
  byId("reserveFromTechBtn").addEventListener("click", () => {
    const tech = getTechById(state.currentTechId);
    populateReserveForm({ region: tech?.region, tech: tech?.name });
    openModal("reserveModal");
  });

  byId("reserveForm").addEventListener("submit", e => {
    e.preventDefault();
    const reserve = {
      date: byId("reserveDate").value,
      region: byId("reserveRegion").value,
      technician: byId("reserveTech").value,
      period: byId("reservePeriod").value,
      service: byId("reserveService").value,
      os: byId("reserveOs").value.trim(),
      client: byId("reserveClient").value.trim(),
      location: byId("reserveLocation").value.trim(),
      note: byId("reserveNote").value.trim()
    };
    if(!reserve.location){
      alert("A localização do cliente é obrigatória.");
      return;
    }
    const tech = state.technicians.find(t => t.name === reserve.technician);
    if(availableCapacityForReservation(tech, reserve.date, reserve.period, reserve.service) <= 0){
      alert("Não é possível reservar: não há vaga disponível para esse técnico, período e tipo de serviço desejado.");
      return;
    }
    state.reservations.unshift(reserve);
    logAction("Reserva criada", `${reserve.technician} • ${formatDateBR(reserve.date)} • ${SERVICE_LABEL[reserve.service]} • ${PERIOD_LABEL[reserve.period]} • OS ${reserve.os} • Cliente ${reserve.client} • Localização ${reserve.location}${reserve.note ? ` • Obs: ${reserve.note}` : ""}`);
    closeModal("reserveModal");
    e.target.reset();
    renderAll();
  });
}

document.addEventListener("DOMContentLoaded", () => {
  populateConfigForm();
  populateQuickTargets();
  bindEvents();
  renderAll();
});
