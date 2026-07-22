/* ============================================================
   MediCIAMA · CIAMA Digital
   Lógica principal — v1.1 Navegable
   Sin dependencias externas · Arquitectura modular
============================================================ */
'use strict';

/* ============================================================
   1. CONFIG — Constantes institucionales (editar aquí)
============================================================ */
const CONFIG = Object.freeze({

  WA_NUMBER: '5493329524932',
  STORAGE_KEY: 'mediCIAMA_v1',
  CONSENT_KEY: 'mediCIAMA_consent',
  DATA_EXPIRY_MONTHS: 6,
  RENEWAL_DAYS_AHEAD: 7,

  PROFESSIONALS: [
    { id: 'bernasconi', name: 'Dr. Bernasconi, Mario',      specialty: 'Cirugía General'              },
    { id: 'del_prato',  name: 'Dr. del Prato, Martín',      specialty: 'Cirugía General y Flebología' },
    { id: 'dubini',     name: 'Dr. Dubini, Federico',        specialty: 'Cardiología'                  },
    { id: 'errecalde',  name: 'Dra. Errecalde, Luciana',     specialty: 'Dermatología'                 },
    { id: 'gaetano',    name: 'Dra. Gaetano, Soledad',       specialty: 'Infectología'                 },
    { id: 'gonzalez',   name: 'Dr. González, Iván',          specialty: 'Neurología'                   },
    { id: 'gueglio',    name: 'Dra. Gueglio, Bernardete',    specialty: 'Ginecología y Obstetricia'    },
    { id: 'hernandez',  name: 'Dra. Hernández, Tatiana',     specialty: 'Medicina Familiar'            },
    { id: 'logiudice',  name: 'Dr. Logiudice, Luciano',      specialty: 'Reumatología'                 },
    { id: 'moriconi',   name: 'Dra. Moriconi, Virginia',     specialty: 'Endocrinología'               },
    { id: 'morosini',   name: 'Dra. Morosini, Mariel',       specialty: 'Neurología'                   },
    { id: 'pellegrino', name: 'Dra. Pellegrino, Juliana',    specialty: 'Psiquiatría'                  },
    { id: 'romaczuk',   name: 'Dr. Romaczuk, Maximiliano',   specialty: 'Neumonología'                 },
    { id: 'rodriguez',  name: 'Dra. Rodríguez, Leandra',     specialty: 'Odontología'                  },
    { id: 'sayago',     name: 'Dr. Sayago, Gabriel',          specialty: 'Clínica Médica'               },
    { id: 'schiaffino', name: 'Dra. Schiaffino, Micaela',    specialty: 'Clínica Médica'               },
    { id: 'scorcelli',  name: 'Dr. Scorcelli, Joel',          specialty: 'Medicina General'             },
    { id: 'taurizano',  name: 'Dr. Taurizano, Fabián',        specialty: 'Ortopedia y Traumatología'    },
    { id: 'otro',       name: 'Otro profesional',              specialty: ''                             },
  ],

  // Búsqueda parcial e insensible a mayúsculas
  MEDICATIONS_SPECIAL_FOLLOW_UP: [
    'warfarina','acenocumarol','metotrexato','clonazepam','alprazolam',
    'lorazepam','diazepam','midazolam','zolpidem','insulina','litio',
    'clozapina','olanzapina','quetiapina','risperidona','haloperidol',
    'fenitoína','carbamazepina','valproato','ácido valproico',
    'isotretinoína','talidomida','ciclosporina','tacrolimus',
    'metilfenidato','morfina','codeína','tramadol','buprenorfina','fentanilo','oxicodona',
  ],

  OBRAS_SOCIALES: [
    'PAMI','IOMA','OSDE','Swiss Medical','Galeno','Medifé','Omint',
    'Sancor Salud','Unión Personal','OSPAT','DOSEP','OSPACA','OSPE',
    'APJ','ASE','APMS','OSPLAD','OSPRERA','OSFATUN','OSUTHGRA',
    'Federada Salud','Luis Pasteur','ACCORD Salud',
  ],

  CONCENTRACION_UNIDADES: [
    'mg','g','mcg (microgramos)','mg/mL','mcg/dosis',
    'UI','UI/mL','mEq','%','gotas','mL','Otra',
  ],

  FORMAS_FARMACEUTICAS: [
    'Comprimidos','Comprimidos recubiertos','Comprimidos de liberación prolongada',
    'Cápsulas','Sobres','Polvo','Solución oral','Suspensión','Jarabe',
    'Gotas orales','Gotas oftálmicas','Gotas óticas','Aerosol','Inhalador',
    'Ampollas','Frascos ampolla','Jeringas prellenadas',
    'Crema','Pomada','Gel','Loción','Champú','Spray',
    'Parches','Óvulos','Supositorios','Otra',
  ],

  VIAS_ADMINISTRACION: [
    'Oral','Sublingual','Inhalatoria','Nasal','Oftálmica','Ótica',
    'Tópica','Subcutánea','Intramuscular','Intravenosa',
    'Rectal','Vaginal','Transdérmica','Otra',
  ],

  // Opciones del flujo de solicitud
  CHANGE_OPTIONS: [
    { id: 'ninguno',           label: 'Ninguno',                    needsDesc: false },
    { id: 'internacion',       label: 'Internación',                needsDesc: true  },
    { id: 'guardia',           label: 'Guardia',                    needsDesc: true  },
    { id: 'cambio_dosis',      label: 'Cambio de dosis',            needsDesc: true  },
    { id: 'nuevo_medicamento', label: 'Nuevo medicamento',          needsDesc: true  },
    { id: 'suspension',        label: 'Suspensión de tratamiento',  needsDesc: true  },
    { id: 'efectos_adversos',  label: 'Efectos adversos',           needsDesc: true  },
    { id: 'otro',              label: 'Otro',                       needsDesc: true  },
  ],

  QUIEN_SOLICITA: [
    { id: 'paciente',      label: 'El/la mismo/a paciente', icon: '👤', needsExtra: false                              },
    { id: 'familiar',      label: 'Un familiar',            icon: '👨‍👩‍👧', needsExtra: true, extraFields: ['nombre','relacion'] },
    { id: 'cuidador',      label: 'Un/a cuidador/a',        icon: '🤝', needsExtra: true, extraFields: ['nombre']           },
    { id: 'representante', label: 'Representante legal',     icon: '📄', needsExtra: true, extraFields: ['nombre']           },
  ],

  DELIVERY_MODES: [
    { id: 'retiro_ciama',         label: 'Retiro en CIAMA',          icon: '🏥', desc: 'Retirás la receta personalmente en el consultorio',         extraFields: []            },
    { id: 'correo_electronico',   label: 'Correo electrónico',       icon: '📧', desc: 'La receta se envía a tu dirección de email',                extraFields: ['email']     },
    { id: 'mensajeria',           label: 'Mensajería',               icon: '📦', desc: 'Se envía a tu domicilio por servicio de mensajería',         extraFields: ['direccion'] },
    { id: 'coordinar_secretaria', label: 'Coordinar con secretaría', icon: '📞', desc: 'La secretaría se comunica con vos para acordar la entrega',  extraFields: []            },
  ],
});


/* ============================================================
   2. STATE — Sesión en memoria
============================================================ */
const STATE = {
  activeTab: 'home',
  medications: [],
  patient: null,
  storageConsent: false,
  editingMedId: null,
  medToDeleteId: null,
  _pendingAfterConsent: null,
  solicitud: null,        // Borrador del flujo activo de solicitud
  lastTrackingAt: null,   // Fecha/hora del último recálculo automático
};


/* ============================================================
   3. Storage
============================================================ */
const Storage = {

  hasConsent() {
    return localStorage.getItem(CONFIG.CONSENT_KEY) === 'true';
  },

  setConsent(value) {
    STATE.storageConsent = !!value;
    if (value) {
      localStorage.setItem(CONFIG.CONSENT_KEY, 'true');
    }
  },

  load() {
    try {
      const raw = localStorage.getItem(CONFIG.STORAGE_KEY);
      if (!raw) return null;
      const data = JSON.parse(raw);
      STATE.medications = Array.isArray(data.medications) ? data.medications : [];
      STATE.patient     = data.patient || null;
      return data;
    } catch (e) {
      console.warn('[MediCIAMA] Error al leer localStorage:', e);
      return null;
    }
  },

  save() {
    if (!STATE.storageConsent) return false;
    try {
      const existing = JSON.parse(localStorage.getItem(CONFIG.STORAGE_KEY) || '{}');
      const payload  = {
        version:                  '1',
        consentimientoGuardado:   true,
        fechaGuardado:            existing.fechaGuardado || new Date().toISOString(),
        fechaUltimaActualizacion: new Date().toISOString(),
        patient:                  STATE.patient,
        medications:              STATE.medications,
      };
      localStorage.setItem(CONFIG.STORAGE_KEY, JSON.stringify(payload));
      return true;
    } catch (e) {
      console.warn('[MediCIAMA] Error al guardar en localStorage:', e);
      UI.toast('No se pudo guardar en este dispositivo.', 'error');
      return false;
    }
  },

  clearAll() {
    localStorage.removeItem(CONFIG.STORAGE_KEY);
    localStorage.removeItem(CONFIG.CONSENT_KEY);
    sessionStorage.removeItem('mediCIAMA_session');
    STATE.medications    = [];
    STATE.patient        = null;
    STATE.storageConsent = false;
  },

  isDataStale() {
    try {
      const raw = localStorage.getItem(CONFIG.STORAGE_KEY);
      if (!raw) return false;
      const data = JSON.parse(raw);
      if (!data.fechaUltimaActualizacion) return false;
      const saved  = new Date(data.fechaUltimaActualizacion);
      const cutoff = new Date();
      cutoff.setMonth(cutoff.getMonth() - CONFIG.DATA_EXPIRY_MONTHS);
      return saved < cutoff;
    } catch { return false; }
  },

  getSavedDateStr() {
    try {
      const raw = localStorage.getItem(CONFIG.STORAGE_KEY);
      if (!raw) return null;
      const data = JSON.parse(raw);
      if (!data.fechaUltimaActualizacion) return null;
      const d = new Date(data.fechaUltimaActualizacion);
      return UI._formatDate(d) + ' a las ' + d.toLocaleTimeString('es-AR', { hour: '2-digit', minute: '2-digit' });
    } catch { return null; }
  },
};


/* ============================================================
   4. DataModel
============================================================ */
const DataModel = {

  generateId() {
    return 'med_' + Date.now().toString(36) + '_' + Math.random().toString(36).slice(2, 7);
  },

  createMedication(data, existingId = null) {
    const existing = existingId ? STATE.medications.find(m => m.id === existingId) : null;
    return {
      id:                             existingId || DataModel.generateId(),
      nombreGenerico:                 (data.nombreGenerico || '').trim(),
      marcaComercial:                 (data.marcaComercial || '').trim(),
      concentracionValor:             parseFloat(data.concentracionValor) || 0,
      concentracionUnidad:            data.concentracionUnidad || '',
      concentracionUnidadOtra:        (data.concentracionUnidadOtra || '').trim(),
      formaFarmaceutica:              data.formaFarmaceutica || '',
      formaFarmaceuticaOtra:          (data.formaFarmaceuticaOtra || '').trim(),
      dosisPorToma:                   parseFloat(data.dosisPorToma) || 1,
      frecuenciaTipo:                 data.frecuenciaTipo || '',
      frecuenciaDetalle: {
        tomasPorDia:          data.tomasPorDia      ? parseInt(data.tomasPorDia, 10)      : null,
        cadaCuantasHoras:     data.cadaCuantasHoras ? parseInt(data.cadaCuantasHoras, 10) : null,
        diasSemana:           Array.isArray(data.diasSemana) ? data.diasSemana.map(Number) : [],
        esquemaPersonalizado: (data.esquemaPersonalizado || '').trim(),
      },
      viaAdministracion:              data.viaAdministracion || '',
      viaAdministracionOtra:          (data.viaAdministracionOtra || '').trim(),
      cantidadPorEnvase:              parseInt(data.cantidadPorEnvase, 10)   || 1,
      envaseSolicitados:              parseInt(data.envaseSolicitados, 10)   || 1,
      cantidadDisponible:             parseFloat(data.cantidadDisponible)    ?? 0,
      cantidadDisponibleEsAproximada: !!data.cantidadDisponibleEsAproximada,
      fechaInicioEnvase:              data.fechaInicioEnvase || '',
      observaciones:                  (data.observaciones || '').trim(),
      _fechaCreacion:                 existing?._fechaCreacion || new Date().toISOString(),
    };
  },

  createPatient(data) {
    return {
      nombre:                 (data.nombre || '').trim(),
      apellido:               (data.apellido || '').trim(),
      edad:                   parseInt(data.edad, 10) || 0,
      dni:                    (data.dni || '').trim(),
      obraSocial:             (data.obraSocial || '').trim(),
      nroAfiliado:            (data.nroAfiliado || '').trim(),
      profesionalCIAMA:       data.profesionalCIAMA || '',
      profesionalOtro:        (data.profesionalOtro || '').trim(),
      telefono:               (data.telefono || '').trim(),
      nroRecetaAnterior:      (data.nroRecetaAnterior || '').trim(),
      observacionesGenerales: (data.observacionesGenerales || '').trim(),
    };
  },
};


/* ============================================================
   5. Validation
============================================================ */
const Validation = {

  _setFieldError(inputId, errorId, message) {
    const input = document.getElementById(inputId);
    const errEl = document.getElementById(errorId || ('err-' + inputId));
    if (input)  { input.classList.add('is-error'); input.setAttribute('aria-invalid', 'true'); }
    if (errEl)  { errEl.textContent = message; }
  },

  clearAll(formEl) {
    if (!formEl) return;
    formEl.querySelectorAll('.field-error').forEach(el => { el.textContent = ''; });
    formEl.querySelectorAll('.is-error').forEach(el => {
      el.classList.remove('is-error'); el.removeAttribute('aria-invalid');
    });
  },

  _val(id) { return (document.getElementById(id)?.value || '').trim(); },

  isName(v)  { return v.length >= 2 && /^[a-záéíóúüñA-ZÁÉÍÓÚÜÑ\s'\-\.]+$/.test(v); },
  isDNI(v)   { return /^\d{6,9}$/.test(v); },
  isNum(v)   { const n = parseFloat(v); return !isNaN(n) && n >= 0; },
  isPosNum(v){ const n = parseFloat(v); return !isNaN(n) && n > 0; },
  isPosInt(v){ const n = parseInt(v, 10); return !isNaN(n) && n >= 1; },

  validatePatient() {
    const form = document.getElementById('patient-form');
    this.clearAll(form);
    let ok = true;
    const err = (id, msg) => { this._setFieldError(id, 'err-' + id, msg); ok = false; };

    const nombre   = this._val('p-nombre');
    const apellido = this._val('p-apellido');
    const edad     = this._val('p-edad');
    const dni      = this._val('p-dni');
    const obra     = this._val('p-obra-social');
    const afil     = this._val('p-afiliado');
    const prof     = this._val('p-profesional');
    const tel      = this._val('p-telefono');

    if (!nombre)            err('p-nombre',   'El nombre es obligatorio.');
    else if (!this.isName(nombre)) err('p-nombre', 'Solo letras, espacios y guiones. Mínimo 2 caracteres.');

    if (!apellido)               err('p-apellido', 'El apellido es obligatorio.');
    else if (!this.isName(apellido)) err('p-apellido', 'Solo letras, espacios y guiones. Mínimo 2 caracteres.');

    if (!edad) {
      err('p-edad', 'La edad es obligatoria.');
    } else {
      const e = parseInt(edad, 10);
      if (isNaN(e) || e < 18) err('p-edad', 'Esta versión es para pacientes adultos (18 años o más).');
      else if (e > 110)       err('p-edad', 'La edad ingresada no es válida.');
    }

    if (!dni)              err('p-dni', 'El DNI es obligatorio.');
    else if (!this.isDNI(dni)) err('p-dni', 'Solo dígitos, entre 6 y 9 cifras. Sin puntos ni espacios.');

    if (!obra) err('p-obra-social', 'La obra social o prepaga es obligatoria.');
    if (!afil) err('p-afiliado',    'El número de afiliado es obligatorio.');
    if (!tel)  err('p-telefono',    'El teléfono de contacto es obligatorio.');

    if (!prof) {
      err('p-profesional', 'Seleccioná un profesional de CIAMA.');
    } else if (prof === 'otro') {
      const otro = this._val('p-profesional-otro');
      if (!otro) err('p-profesional-otro', 'Ingresá el nombre del profesional.');
    }

    return ok;
  },

  validateMedication() {
    const form = document.getElementById('med-form');
    this.clearAll(form);
    let ok = true;
    const err = (id, errId, msg) => { this._setFieldError(id, errId || ('err-' + id), msg); ok = false; };

    const nombre     = this._val('m-nombre-generico');
    const concVal    = this._val('m-concentracion-valor');
    const concUnidad = this._val('m-concentracion-unidad');
    const forma      = this._val('m-forma-farmaceutica');
    const dosis      = this._val('m-dosis-por-toma');
    const freqTipo   = this._val('m-frecuencia-tipo');
    const via        = this._val('m-via');
    const cantEnv    = this._val('m-cantidad-envase');
    const envSol     = this._val('m-envases-solicitados');
    const cantDisp   = document.getElementById('m-cantidad-disponible')?.value?.trim();

    if (!nombre || nombre.length < 2)
      err('m-nombre-generico', null, 'El nombre genérico es obligatorio (mínimo 2 caracteres).');

    if (!concVal)                      err('m-concentracion-valor', null, 'Ingresá el valor de concentración.');
    else if (!this.isPosNum(concVal))  err('m-concentracion-valor', null, 'La concentración debe ser mayor que cero.');

    if (!concUnidad)                   err('m-concentracion-unidad', null, 'Seleccioná la unidad.');
    else if (concUnidad === 'Otra') {
      if (!this._val('m-concentracion-unidad-otra'))
        err('m-concentracion-unidad-otra', null, 'Especificá la unidad de concentración.');
    }

    if (!forma)                       err('m-forma-farmaceutica', null, 'Seleccioná la forma farmacéutica.');
    else if (forma === 'Otra') {
      if (!this._val('m-forma-otra')) err('m-forma-otra', null, 'Especificá la forma farmacéutica.');
    }

    if (!dosis)                       err('m-dosis-por-toma', null, 'Ingresá la cantidad por toma.');
    else if (!this.isPosNum(dosis))   err('m-dosis-por-toma', null, 'La cantidad debe ser mayor que cero.');

    if (!freqTipo) {
      err('m-frecuencia-tipo', null, 'Seleccioná la frecuencia de administración.');
    } else {
      if (freqTipo === 'tomas_dia') {
        const t = this._val('m-tomas-por-dia');
        if (!t || !this.isPosInt(t)) err('m-tomas-por-dia', null, 'Indicá cuántas veces por día (mínimo 1).');
      }
      if (freqTipo === 'cada_horas') {
        const h = this._val('m-cada-horas');
        if (!h || !this.isPosInt(h)) err('m-cada-horas', null, 'Indicá cada cuántas horas (mínimo 1).');
      }
      if (freqTipo === 'dias_semana') {
        const checked = document.querySelectorAll('input[name="diasSemana"]:checked');
        if (checked.length === 0)
          this._setFieldError(null, 'err-m-dias-semana', 'Seleccioná al menos un día de la semana.'), ok = false;
      }
      if (freqTipo === 'personalizado') {
        if (!this._val('m-esquema-personalizado'))
          err('m-esquema-personalizado', null, 'Describí el esquema de administración.');
      }
    }

    if (!via)                         err('m-via', null, 'Seleccioná la vía de administración.');
    else if (via === 'Otra') {
      if (!this._val('m-via-otra'))   err('m-via-otra', null, 'Especificá la vía de administración.');
    }

    if (!cantEnv || !this.isPosInt(cantEnv))
      err('m-cantidad-envase', null, 'Ingresá la cantidad por envase (mínimo 1).');

    if (!envSol || !this.isPosInt(envSol))
      err('m-envases-solicitados', null, 'Ingresá la cantidad de envases a solicitar (mínimo 1).');

    if (cantDisp === '' || cantDisp === undefined || cantDisp === null) {
      err('m-cantidad-disponible', null, 'Ingresá la cantidad disponible (puede ser 0).');
    } else if (!this.isNum(cantDisp)) {
      err('m-cantidad-disponible', null, 'La cantidad disponible no puede ser negativa.');
    }

    return ok;
  },
};


/* ============================================================
   6. Calculator
============================================================ */
const Calculator = {

  getDailyConsumption(med) {
    const { dosisPorToma: d, frecuenciaTipo: ft, frecuenciaDetalle: fd } = med;
    switch (ft) {
      case 'tomas_dia':     return (fd.tomasPorDia    || 0) * d;
      case 'cada_horas':    return fd.cadaCuantasHoras ? (24 / fd.cadaCuantasHoras) * d : null;
      case 'dias_semana':   return fd.diasSemana?.length ? (fd.diasSemana.length / 7) * d : null;
      case 'semanal':       return d / 7;
      case 'mensual':       return d / 30;
      default:              return null;  // segun_necesidad, personalizado
    }
  },

  getDaysRemaining(med) {
    const daily = this.getDailyConsumption(med);
    if (daily === null)  return { dias: null, motivo: 'esquema_variable' };
    if (daily === 0)     return { dias: null, motivo: 'consumo_cero' };
    if (med.cantidadDisponible <= 0) return { dias: 0, motivo: 'sin_stock' };
    return { dias: Math.floor(med.cantidadDisponible / daily), motivo: '' };
  },

  getSemaphoreLevel(dias) {
    if (dias === null) return 'gray';
    if (dias === 0)    return 'red';
    if (dias < 7)      return 'red';
    if (dias < 15)     return 'orange';
    if (dias <= 30)    return 'yellow';
    return 'green';
  },

  compute(med) {
    const { dias, motivo } = this.getDaysRemaining(med);
    const nivel = this.getSemaphoreLevel(dias);
    const today = new Date();
    const endDate = (dias !== null)
      ? new Date(today.getFullYear(), today.getMonth(), today.getDate() + dias)
      : null;
    const renewalDate = endDate
      ? new Date(endDate.getFullYear(), endDate.getMonth(), endDate.getDate() - CONFIG.RENEWAL_DAYS_AHEAD)
      : null;
    return { ...med, _calc: { dias, nivel, endDate, renewalDate, motivo } };
  },
};


/* ============================================================
   7. UI — Renderizado
============================================================ */
const UI = {

  /* ── Toast ─── */
  _toastTimer: null,
  toast(message, type = '') {
    const el = document.getElementById('toast');
    if (!el) return;
    clearTimeout(this._toastTimer);
    el.textContent = message;
    el.className   = 'toast' + (type ? ' toast-' + type : '');
    el.classList.remove('hidden');
    this._toastTimer = setTimeout(() => el.classList.add('hidden'), 3200);
  },

  /* ── Modales ─── */
  showModal(id) {
    const m = document.getElementById(id);
    if (!m) return;
    m.classList.remove('hidden');
    setTimeout(() => m.querySelector('button')?.focus(), 120);
  },
  hideModal(id) { document.getElementById(id)?.classList.add('hidden'); },
  hideAllModals() {
    document.querySelectorAll('.modal:not(.hidden)').forEach(m => m.classList.add('hidden'));
  },

  /* ── Poblar selects ─── */
  populateSelects() {
    // Obras sociales (datalist)
    const obrasDL = document.getElementById('obras-sociales-list');
    if (obrasDL) {
      obrasDL.innerHTML = CONFIG.OBRAS_SOCIALES.map(o => `<option value="${o}">`).join('');
    }
    // Profesionales
    const profSel = document.getElementById('p-profesional');
    if (profSel) {
      CONFIG.PROFESSIONALS.forEach(p => {
        const opt       = document.createElement('option');
        opt.value       = p.id;
        opt.textContent = p.id === 'otro' ? 'Otro profesional'
          : p.name + (p.specialty ? ' — ' + p.specialty : '');
        profSel.appendChild(opt);
      });
    }
    // Unidades, formas, vías
    this._populateSelect('m-concentracion-unidad', CONFIG.CONCENTRACION_UNIDADES);
    this._populateSelect('m-forma-farmaceutica',   CONFIG.FORMAS_FARMACEUTICAS);
    this._populateSelect('m-via',                  CONFIG.VIAS_ADMINISTRACION);
  },

  _populateSelect(id, items) {
    const sel = document.getElementById(id);
    if (!sel) return;
    items.forEach(item => {
      const opt = document.createElement('option');
      opt.value = opt.textContent = item;
      sel.appendChild(opt);
    });
  },

  /* ── Tarjeta del profesional ─── */
  renderProfessionalCard(profId) {
    const card = document.getElementById('professional-card');
    if (!card) return;
    if (!profId || profId === 'otro' || profId === '') { card.classList.add('hidden'); return; }
    const prof = CONFIG.PROFESSIONALS.find(p => p.id === profId);
    if (!prof || !prof.specialty) { card.classList.add('hidden'); return; }
    const initial = (prof.name.split(',')[0] || '').split(' ').filter(Boolean).pop()?.[0] || '?';
    card.innerHTML = `
      <div class="pro-avatar" aria-hidden="true">${initial.toUpperCase()}</div>
      <div class="pro-info">
        <p class="pro-name">${UI._esc(prof.name)}</p>
        <p class="pro-specialty">${UI._esc(prof.specialty)}</p>
      </div>`;
    card.classList.remove('hidden');
  },

  /* ── Tarjeta de medicamento ─── */
  buildMedCard(medRaw) {
    const med   = Calculator.compute(medRaw);
    const calc  = med._calc;
    const nivel = calc.nivel;

    const semLabels = {
      green:  'Stock OK',
      yellow: `${calc.dias} días`,
      orange: `${calc.dias} días`,
      red:    calc.dias === 0 ? 'Sin stock' : `${calc.dias} día${calc.dias !== 1 ? 's' : ''}`,
      gray:   'Variable',
    };
    const semMsg = {
      green:  'Contás con medicación suficiente.',
      yellow: 'Es un buen momento para organizar la solicitud.',
      orange: 'Solicitá la renovación pronto para evitar interrupciones.',
      red:    calc.dias === 0 ? 'No tenés stock. Solicitá la renovación cuanto antes.'
                             : 'Stock muy bajo. Solicitá la renovación cuanto antes.',
      gray:   'No fue posible estimar la duración (esquema variable o según necesidad).',
    };

    const concUnidad = med.concentracionUnidad === 'Otra' ? med.concentracionUnidadOtra : med.concentracionUnidad;
    const forma      = med.formaFarmaceutica   === 'Otra' ? med.formaFarmaceuticaOtra   : med.formaFarmaceutica;
    const via        = med.viaAdministracion   === 'Otra' ? med.viaAdministracionOtra   : med.viaAdministracion;
    const freqStr    = this._formatFreq(med);
    const isApprox   = med.cantidadDisponibleEsAproximada;

    const needsSpecial = CONFIG.MEDICATIONS_SPECIAL_FOLLOW_UP.some(term =>
      med.nombreGenerico.toLowerCase().includes(term.toLowerCase())
    );

    const li = document.createElement('li');
    li.className = 'med-card';
    li.setAttribute('role', 'listitem');
    li.dataset.medId = med.id;

    li.innerHTML = `
      <div class="stock-badge badge-${nivel}"
           role="img" aria-label="Stock: ${semMsg[nivel]}">
        ${semLabels[nivel]}
      </div>

      <h3 class="med-card-name">${this._esc(med.nombreGenerico)}</h3>
      ${med.marcaComercial ? `<p class="med-card-brand">${this._esc(med.marcaComercial)}</p>` : ''}

      <div class="med-card-sep" aria-hidden="true"></div>

      <div class="med-card-row">
        <strong>${med.concentracionValor} ${this._esc(concUnidad)}</strong>
        &nbsp;·&nbsp; ${this._esc(forma)}
        &nbsp;·&nbsp; ${this._esc(via)}
      </div>
      <div class="med-card-row" style="margin-top:2px">
        ${med.dosisPorToma} unid. por toma
        &nbsp;·&nbsp; ${this._esc(freqStr)}
      </div>

      <div class="med-card-stock-block">
        <div class="med-card-stock-row">
          <span>Disponibles ahora</span>
          <span class="med-card-stock-val">
            ${med.cantidadDisponible} unid.${isApprox ? ' <small>(aprox.)</small>' : ''}
          </span>
        </div>
        ${calc.endDate ? `<div class="med-card-stock-row">
          <span>Alcanzaría hasta</span>
          <span class="med-card-stock-val">${this._formatDate(calc.endDate)}${isApprox ? '*' : ''}</span>
        </div>` : ''}
        ${calc.renewalDate ? `<div class="med-card-stock-row">
          <span>Solicitar antes del</span>
          <span class="med-card-stock-val">${this._formatDate(calc.renewalDate)}</span>
        </div>` : ''}
        <p class="stock-sem-msg">${semMsg[nivel]}${isApprox && calc.endDate ? ' *Cálculo estimado.' : ''}</p>
      </div>

      ${needsSpecial ? `<div class="info-box" style="margin-top:10px;font-size:13px" role="note">
        <span>⚠</span>
        <span>Este medicamento puede requerir documentación especial o una modalidad particular de receta. El equipo de CIAMA revisará la solicitud.</span>
      </div>` : ''}

      ${med.observaciones ? `<p class="med-card-obs">"${this._esc(med.observaciones)}"</p>` : ''}

      <div class="med-card-actions" role="group" aria-label="Acciones">
        <button class="btn-sm btn-secondary btn-edit-med" data-id="${med.id}"
                aria-label="Editar ${this._esc(med.nombreGenerico)}">
          ✎ Editar
        </button>
        <button class="btn-sm btn-danger btn-delete-med" data-id="${med.id}"
                aria-label="Eliminar ${this._esc(med.nombreGenerico)}">
          ✕ Eliminar
        </button>
      </div>`;

    return li;
  },

  /* ── Listas de medicamentos ─── */
  renderTreatmentList() {
    const list       = document.getElementById('treatment-meds-list');
    const emptyState = document.getElementById('treatment-empty-state');
    const storage    = document.getElementById('treatment-storage-section');
    const savedSt    = document.getElementById('treatment-saved-status');
    const solicitud  = document.getElementById('solicitud-section');
    if (!list) return;

    list.innerHTML = '';

    const hasMeds = STATE.medications.length > 0;

    emptyState?.classList.toggle('hidden', hasMeds);
    solicitud?.classList.toggle('hidden', !hasMeds);

    if (!hasMeds) {
      storage?.classList.add('hidden');
      savedSt?.classList.add('hidden');
      return;
    }

    // Ordenar: rojo y naranja primero
    const sorted = [...STATE.medications].map(m => Calculator.compute(m)).sort((a, b) => {
      const order = { red: 0, orange: 1, yellow: 2, green: 3, gray: 4 };
      return (order[a._calc.nivel] ?? 5) - (order[b._calc.nivel] ?? 5);
    });

    sorted.forEach(med => list.appendChild(this.buildMedCard(med)));

    // Sección de guardado
    if (!STATE.storageConsent) {
      storage?.classList.remove('hidden');
      savedSt?.classList.add('hidden');
    } else {
      storage?.classList.add('hidden');
      savedSt?.classList.remove('hidden');
      const txt    = document.getElementById('treatment-saved-status-text');
      const dateStr = Storage.getSavedDateStr();
      if (txt) txt.textContent = dateStr ? `Guardado el ${dateStr}` : 'Tratamiento guardado en este dispositivo';
    }
  },

  /* ── Home — Panel de Tratamiento ─── */
  renderHome() {
    this._renderDataAgeWarning();
    this._renderPanelTratamiento();
  },

  _renderDataAgeWarning() {
    const el = document.getElementById('home-data-warning');
    if (!el) return;
    if (Storage.isDataStale()) {
      el.classList.remove('hidden');
      el.innerHTML = `<strong>⚠ Datos desactualizados:</strong> La información guardada tiene más de ${CONFIG.DATA_EXPIRY_MONTHS} meses sin actualizar. Te recomendamos revisarla antes de enviar una solicitud.`;
    } else {
      el.classList.add('hidden');
    }
  },

  _renderPanelTratamiento() {
    const onboarding  = document.getElementById('home-onboarding');
    const dashboard   = document.getElementById('home-dashboard');
    const medSection  = document.getElementById('home-meds-section');
    const estadoEl    = document.getElementById('panel-estado-general');
    const avisoEl     = document.getElementById('panel-aviso-urgente');
    const ctaEl       = document.getElementById('home-solicitud-cta');
    const container   = document.getElementById('home-meds-preview');
    const ultimoCtrlEl = document.getElementById('panel-ultimo-control');

    const total = STATE.medications.length;

    // ── Registrar timestamp del recálculo automático ──
    STATE.lastTrackingAt = new Date();
    if (ultimoCtrlEl) {
      const ts = STATE.lastTrackingAt;
      const fechaStr = this._formatDate(ts) + ' a las '
        + ts.toLocaleTimeString('es-AR', { hour: '2-digit', minute: '2-digit' });
      ultimoCtrlEl.innerHTML =
        `<span class="panel-ctrl-label">⏱ Último control del tratamiento:</span>
         <span class="panel-ctrl-fecha">${fechaStr}</span>`;
      ultimoCtrlEl.classList.remove('hidden');
    }

    // ── Sin medicamentos: mostrar onboarding ──
    if (total === 0) {
      onboarding?.classList.remove('hidden');
      dashboard?.classList.add('hidden');

      // Marcar paso 1 como completado si ya hay perfil del paciente
      const step1 = document.getElementById('onboard-step-1');
      if (step1) {
        const done  = !!STATE.patient;
        const numEl = step1.querySelector('.step-number');
        if (numEl) {
          numEl.textContent      = done ? '✓' : '1';
          numEl.style.background = done ? 'var(--success)' : '';
        }
        const btnStep1 = step1.querySelector('button');
        if (btnStep1) btnStep1.style.display = done ? 'none' : '';
      }
      return;
    }

    // ── Con medicamentos: panel completo ──
    onboarding?.classList.add('hidden');
    dashboard?.classList.remove('hidden');
    medSection?.classList.remove('hidden');

    // Calcular estado de todos los medicamentos
    const computed = STATE.medications.map(m => Calculator.compute(m));
    const today    = new Date();
    today.setHours(0, 0, 0, 0);

    // Determinar días mínimos (medicamento más crítico)
    const minDias = computed.reduce((min, m) => {
      const d = m._calc.dias;
      return (d !== null && d < min) ? d : min;
    }, Infinity);

    // Próximo recordatorio global: fecha más temprana entre todos los renewalDate
    const nextRenewalDate = computed
      .map(m => m._calc.renewalDate)
      .filter(d => d instanceof Date)
      .sort((a, b) => a - b)[0] || null;

    // El recordatorio está activo si: minDias <= 7 O la fecha de recordatorio ya llegó
    const renewalAlcanzado = nextRenewalDate !== null && nextRenewalDate <= today;
    const hayUrgencia = (minDias !== Infinity && minDias <= 7) || renewalAlcanzado;

    // ── Estado General (banner semáforo global) ──
    this._renderEstadoGeneral(estadoEl, minDias, nextRenewalDate, renewalAlcanzado);

    // ── Aviso urgente y botón de solicitud ──
    avisoEl?.classList.toggle('hidden', !hayUrgencia);
    ctaEl?.classList.toggle('hidden', !hayUrgencia);

    // ── Próximo recordatorio (cuando no hay urgencia) ──
    const proxRecordEl = document.getElementById('panel-proximo-recordatorio');
    if (proxRecordEl) {
      if (!hayUrgencia && nextRenewalDate) {
        proxRecordEl.innerHTML =
          `<span class="panel-prox-label">📅 Próximo recordatorio estimado:</span>
           <span class="panel-prox-fecha">${this._formatDate(nextRenewalDate)}</span>`;
        proxRecordEl.classList.remove('hidden');
      } else {
        proxRecordEl.classList.add('hidden');
      }
    }

    // ── Tarjetas de medicamentos (todas, ordenadas por urgencia) ──
    if (container) {
      container.innerHTML = '';
      const order  = { red: 0, orange: 1, yellow: 2, green: 3, gray: 4 };
      const sorted = [...computed].sort(
        (a, b) => (order[a._calc.nivel] ?? 5) - (order[b._calc.nivel] ?? 5)
      );
      sorted.forEach(med => container.appendChild(this._buildPanelMedCard(med)));
    }

    // Ocultar botón "Gestionar" si hay 0 o 1 meds (no es necesario)
    const btnVerTodo = document.getElementById('btn-ver-todo');
    if (btnVerTodo) btnVerTodo.style.display = '';
  },

  _renderEstadoGeneral(el, minDias, nextRenewalDate, renewalAlcanzado) {
    if (!el) return;

    let nivel, emoji, titulo, desc;

    if (minDias === Infinity || minDias === null) {
      // No hay datos de días calculables (esquemas variables)
      nivel = 'gray';
      emoji = '⚪';
      titulo = 'Sin estimación disponible';
      desc   = 'Algunos medicamentos tienen esquemas de dosificación variables. Revisalos en Mi tratamiento.';
    } else if (renewalAlcanzado || minDias <= 7) {
      nivel = 'red';
      emoji = '🔴';
      titulo = 'Es momento de solicitar tus recetas';
      desc   = minDias === 0
        ? 'Tenés medicamentos sin stock. Solicitá la renovación cuanto antes.'
        : renewalAlcanzado && minDias > 7
          ? 'Se alcanzó la fecha de recordatorio. Es recomendable iniciar la solicitud de renovación.'
          : `Tu medicamento con menor stock tiene ${minDias} día${minDias !== 1 ? 's' : ''} restante${minDias !== 1 ? 's' : ''}. Solicitá la renovación ahora.`;
    } else if (minDias > 30) {
      nivel = 'green';
      emoji = '🟢';
      titulo = 'Todo bajo control';
      desc   = `Tu medicamento con menor stock tiene ${minDias} días restantes. Estás al día con tu tratamiento.`;
    } else {
      nivel = 'yellow';
      emoji = '🟡';
      titulo = 'Próximo recordatorio';
      desc   = `Tu medicamento con menor stock tiene ${minDias} días restantes. Empezá a organizar tu solicitud pronto.`;
    }

    el.innerHTML = `
      <div class="panel-estado panel-estado-${nivel}" role="status" aria-label="Estado general: ${titulo}">
        <div class="panel-estado-emoji" aria-hidden="true">${emoji}</div>
        <div class="panel-estado-body">
          <p class="panel-estado-titulo">${titulo}</p>
          <p class="panel-estado-desc">${this._esc(desc)}</p>
        </div>
      </div>`;
    el.classList.remove('hidden');
  },

  /* ── Tarjeta de medicamento compacta para el Panel ─── */
  _buildPanelMedCard(med) {
    const calc   = med._calc;
    const nivel  = calc.nivel;

    const concUnidad = med.concentracionUnidad === 'Otra' ? med.concentracionUnidadOtra : med.concentracionUnidad;
    const forma      = med.formaFarmaceutica   === 'Otra' ? med.formaFarmaceuticaOtra   : med.formaFarmaceutica;
    const freqStr    = this._formatFreq(med);

    const semLabels = {
      green:  '🟢 Stock suficiente',
      yellow: `🟡 ${calc.dias} días restantes`,
      orange: `🟠 ${calc.dias} días restantes`,
      red:    calc.dias === 0 ? '🔴 Sin stock' : `🔴 ${calc.dias} día${calc.dias !== 1 ? 's' : ''} restante${calc.dias !== 1 ? 's' : ''}`,
      gray:   '⚪ Variable',
    };

    const li = document.createElement('li');
    li.className = `med-card panel-med-card panel-med-card--${nivel}`;
    li.setAttribute('role', 'listitem');
    li.dataset.medId = med.id;

    li.innerHTML = `
      <div class="panel-med-header">
        <div class="panel-med-name-block">
          <h3 class="med-card-name" style="padding-right:0">${this._esc(med.nombreGenerico)}</h3>
          ${med.marcaComercial ? `<p class="med-card-brand" style="padding-right:0">${this._esc(med.marcaComercial)}</p>` : ''}
        </div>
        <div class="panel-med-semaforo badge-${nivel}" role="img" aria-label="${semLabels[nivel]}">
          ${semLabels[nivel]}
        </div>
      </div>

      <div class="panel-med-dosis">
        <span><strong>${med.dosisPorToma} unid.</strong> · ${med.concentracionValor} ${this._esc(concUnidad)} · ${this._esc(forma)}</span>
        <span class="panel-med-freq">${this._esc(freqStr)}</span>
      </div>

      <div class="panel-med-stock-grid">
        <div class="panel-stock-item">
          <span class="panel-stock-label">Stock estimado</span>
          <span class="panel-stock-val panel-stock-val--${nivel}">
            ${calc.dias !== null ? calc.dias : '—'}
          </span>
        </div>
        ${calc.endDate ? `
        <div class="panel-stock-item">
          <span class="panel-stock-label">Fin estimado</span>
          <span class="panel-stock-val">${this._formatDate(calc.endDate)}</span>
        </div>` : ''}
        ${calc.renewalDate ? `
        <div class="panel-stock-item panel-stock-item--full">
          <span class="panel-stock-label">⏰ Recordatorio</span>
          <span class="panel-stock-val">${this._formatDate(calc.renewalDate)}</span>
        </div>` : ''}
      </div>

      <div class="med-card-actions" role="group" aria-label="Acciones">
        <button class="btn-sm btn-secondary btn-edit-med" data-id="${med.id}"
                aria-label="Editar ${this._esc(med.nombreGenerico)}">
          ✎ Editar
        </button>
        <button class="btn-sm btn-danger btn-delete-med" data-id="${med.id}"
                aria-label="Eliminar ${this._esc(med.nombreGenerico)}">
          ✕ Eliminar
        </button>
      </div>`;

    return li;
  },

  /* ── Formulario del paciente ─── */
  fillPatientForm() {
    const form = document.getElementById('patient-form');
    if (!form) return;

    // Siempre limpiar errores primero
    Validation.clearAll(form);

    if (!STATE.patient) {
      form.reset();
      document.getElementById('professional-card')?.classList.add('hidden');
      document.getElementById('otro-profesional-group')?.classList.add('hidden');
      document.getElementById('patient-saved-notice')?.classList.add('hidden');
      return;
    }

    const p   = STATE.patient;
    const set = (id, val) => { const el = document.getElementById(id); if (el) el.value = val ?? ''; };

    set('p-nombre',           p.nombre);
    set('p-apellido',         p.apellido);
    set('p-edad',             p.edad || '');
    set('p-dni',              p.dni);
    set('p-telefono',         p.telefono);
    set('p-obra-social',      p.obraSocial);
    set('p-afiliado',         p.nroAfiliado);
    set('p-profesional',      p.profesionalCIAMA);
    set('p-profesional-otro', p.profesionalOtro);
    set('p-receta-anterior',  p.nroRecetaAnterior);
    set('p-observaciones',    p.observacionesGenerales);

    this.renderProfessionalCard(p.profesionalCIAMA);
    const otroGrp = document.getElementById('otro-profesional-group');
    if (otroGrp) otroGrp.classList.toggle('hidden', p.profesionalCIAMA !== 'otro');
  },

  /* ── Formulario de medicamento ─── */
  fillMedForm(med) {
    if (!med) return;
    const set    = (id, val) => { const el = document.getElementById(id); if (el) el.value = val ?? ''; };
    const setChk = (id, val) => { const el = document.getElementById(id); if (el) el.checked = !!val; };

    set('m-nombre-generico',        med.nombreGenerico);
    set('m-marca',                   med.marcaComercial);
    set('m-concentracion-valor',     med.concentracionValor);
    set('m-concentracion-unidad',    med.concentracionUnidad);
    set('m-concentracion-unidad-otra', med.concentracionUnidadOtra);
    set('m-forma-farmaceutica',      med.formaFarmaceutica);
    set('m-forma-otra',              med.formaFarmaceuticaOtra);
    set('m-via',                     med.viaAdministracion);
    set('m-via-otra',                med.viaAdministracionOtra);
    set('m-dosis-por-toma',          med.dosisPorToma);
    set('m-frecuencia-tipo',         med.frecuenciaTipo);
    set('m-tomas-por-dia',           med.frecuenciaDetalle?.tomasPorDia);
    set('m-cada-horas',              med.frecuenciaDetalle?.cadaCuantasHoras);
    set('m-esquema-personalizado',   med.frecuenciaDetalle?.esquemaPersonalizado);
    set('m-cantidad-envase',         med.cantidadPorEnvase);
    set('m-envases-solicitados',     med.envaseSolicitados);
    set('m-cantidad-disponible',     med.cantidadDisponible);
    set('m-fecha-inicio-envase',     med.fechaInicioEnvase);
    set('m-observaciones',           med.observaciones);
    setChk('m-cantidad-aproximada',  med.cantidadDisponibleEsAproximada);

    // Días de la semana
    document.querySelectorAll('input[name="diasSemana"]').forEach(cb => {
      cb.checked = (med.frecuenciaDetalle?.diasSemana || []).includes(parseInt(cb.value, 10));
    });

    // Mostrar campos dinámicos correctamente
    Events._applyFrequencyChange(med.frecuenciaTipo);
    Events._applySelectOther('m-concentracion-unidad', 'otra-unidad-group');
    Events._applySelectOther('m-forma-farmaceutica',   'otra-forma-group');
    Events._applySelectOther('m-via',                  'otra-via-group');
  },

  resetMedForm() {
    document.getElementById('med-form')?.reset();
    ['otra-unidad-group','otra-forma-group','otra-via-group',
     'freq-tomas-dia','freq-cada-horas','freq-dias-semana',
     'freq-personalizado','freq-segun-necesidad-msg'].forEach(id => {
      document.getElementById(id)?.classList.add('hidden');
    });
    Validation.clearAll(document.getElementById('med-form'));
  },

  /* ── Helpers ─── */
  _esc(str) {
    return String(str ?? '')
      .replace(/&/g,'&amp;').replace(/</g,'&lt;')
      .replace(/>/g,'&gt;').replace(/"/g,'&quot;');
  },

  _formatDate(date) {
    if (!date) return '';
    const d = date instanceof Date ? date : new Date(date);
    return d.toLocaleDateString('es-AR', { day:'2-digit', month:'2-digit', year:'numeric' });
  },

  _formatFreq(med) {
    const d  = med.frecuenciaDetalle;
    const dd = (n, s) => n === 1 ? `1 ${s}` : `${n} ${s}s`;
    switch (med.frecuenciaTipo) {
      case 'tomas_dia':     return `${dd(d.tomasPorDia, 'vez')} por día`;
      case 'cada_horas':    return `cada ${d.cadaCuantasHoras} h`;
      case 'dias_semana':   return `${d.diasSemana.length} día${d.diasSemana.length !== 1 ? 's' : ''}/semana`;
      case 'semanal':       return 'una vez por semana';
      case 'mensual':       return 'una vez por mes';
      case 'segun_necesidad': return 'según necesidad';
      case 'personalizado': return 'esquema personalizado';
      default:              return '';
    }
  },
};


/* ============================================================
   8. Router
============================================================ */
const Router = {

  goToTab(tabName) {
    STATE.activeTab = tabName;
    document.querySelectorAll('.tab-content').forEach(s => s.classList.remove('active'));
    document.getElementById('tab-' + tabName)?.classList.add('active');
    document.querySelectorAll('.nav-tab').forEach(btn => {
      const active = btn.dataset.tab === tabName;
      btn.classList.toggle('active', active);
      btn.setAttribute('aria-selected', active);
    });
    if (tabName === 'home')      UI.renderHome();
    if (tabName === 'treatment') UI.renderTreatmentList();
    if (tabName === 'patient')   UI.fillPatientForm();
    // Scroll al inicio de la pantalla
    document.getElementById('app-content')?.scrollTo({ top: 0, behavior: 'instant' });
  },

  openMedForm(medId = null) {
    STATE.editingMedId = medId;
    const overlay = document.getElementById('med-form-overlay');
    if (!overlay) return;
    UI.resetMedForm();
    const titleEl = document.getElementById('med-form-title');
    if (medId) {
      const med = STATE.medications.find(m => m.id === medId);
      if (med) { UI.fillMedForm(med); if (titleEl) titleEl.textContent = 'Editar medicamento'; }
    } else {
      if (titleEl) titleEl.textContent = 'Agregar medicamento';
    }
    overlay.classList.remove('hidden');
    overlay.classList.add('slide-in');
    overlay.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    setTimeout(() => {
      document.getElementById('overlay-scroll-content')?.scrollTo({ top: 0 });
      overlay.querySelector('#m-nombre-generico')?.focus();
    }, 350);
  },

  closeMedForm() {
    const overlay = document.getElementById('med-form-overlay');
    if (!overlay) return;
    overlay.classList.add('hidden');
    overlay.classList.remove('slide-in');
    overlay.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    STATE.editingMedId = null;
  },
};


/* ============================================================
   9. SolicitudFlow — Flujo de solicitud de renovación de receta
      5 pasos: Medicamentos · Quién solicita · Cambios · Entrega · Resumen
============================================================ */
const SolicitudFlow = {

  TOTAL_STEPS: 5,

  STEP_META: [
    null, // reservado (índice 1-based)
    { title: 'Medicamentos a solicitar',               subtitle: 'Seleccioná los que necesitás renovar e indicá la cantidad de envases.', icon: '💊' },
    { title: '¿Quién realiza esta solicitud?',         subtitle: 'Indicá si sos el/la paciente o estás actuando en su nombre.',           icon: '👤' },
    { title: '¿Hubo cambios desde la última receta?',  subtitle: 'Esta información ayuda al profesional a revisar tu solicitud.',          icon: '📋' },
    { title: 'Modalidad de entrega',                   subtitle: '¿Cómo preferís recibir o retirar la receta?',                            icon: '📦' },
    { title: 'Revisión de tu solicitud',               subtitle: 'Revisá que todo esté correcto antes de preparar la solicitud.',          icon: '✅' },
  ],

  /* ── Apertura ─── */
  open() {
    if (!STATE.patient?.nombre) {
      UI.toast('Completá tu perfil antes de iniciar una solicitud.', 'error');
      Router.goToTab('patient');
      return;
    }
    if (STATE.medications.length === 0) {
      UI.toast('Agregá al menos un medicamento antes de iniciar una solicitud.', 'error');
      Router.goToTab('treatment');
      return;
    }
    STATE.solicitud = {
      step: 1,
      medicamentosSeleccionados: [], // [{ medId, envases }]
      quienSolicita: { tipo: '', nombre: '', relacion: '' },
      cambios:       { tipo: '', descripcion: '' },
      entrega:       { modalidad: '', camposExtra: {} },
      confirmada:    false,
    };
    const overlay = document.getElementById('solicitud-overlay');
    if (!overlay) return;
    const footer = document.getElementById('solicitud-footer');
    if (footer) footer.style.removeProperty('display');
    overlay.classList.remove('hidden');
    overlay.classList.add('slide-in');
    overlay.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    this._renderStep(1);
    setTimeout(() => document.getElementById('solicitud-content')?.scrollTo({ top: 0 }), 350);
  },

  /* ── Cierre ─── */
  close() {
    const overlay = document.getElementById('solicitud-overlay');
    if (!overlay) return;
    overlay.classList.add('hidden');
    overlay.classList.remove('slide-in');
    overlay.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    const footer = document.getElementById('solicitud-footer');
    if (footer) footer.style.removeProperty('display');
  },

  /* ── Siguiente ─── */
  next() {
    const n = STATE.solicitud?.step;
    if (!n) return;
    if (!this._validateStep(n)) return;
    this._saveStep(n);
    if (n >= this.TOTAL_STEPS) { this._showConfirmation(); return; }
    this._renderStep(n + 1);
    document.getElementById('solicitud-content')?.scrollTo({ top: 0, behavior: 'instant' });
  },

  /* ── Anterior ─── */
  prev() {
    const n = STATE.solicitud?.step;
    if (!n) return;
    if (n <= 1) { this.close(); return; }
    this._saveStep(n);
    this._renderStep(n - 1);
    document.getElementById('solicitud-content')?.scrollTo({ top: 0, behavior: 'instant' });
  },

  /* ── Motor de renderizado ─── */
  _renderStep(n) {
    if (!STATE.solicitud) return;
    STATE.solicitud.step = n;
    this._updateHeader(n);
    this._updateProgress(n);
    this._updateFooter(n);
    const content = document.getElementById('solicitud-content');
    if (!content) return;
    switch (n) {
      case 1: this._buildStep1(content); break;
      case 2: this._buildStep2(content); break;
      case 3: this._buildStep3(content); break;
      case 4: this._buildStep4(content); break;
      case 5: this._buildStep5(content); break;
    }
  },

  _updateHeader(n) {
    const label   = document.getElementById('solicitud-step-label');
    const backBtn = document.getElementById('sol-btn-back');
    if (label)   label.textContent = `Paso ${n} de ${this.TOTAL_STEPS}`;
    if (backBtn) backBtn.style.visibility = (n === 1) ? 'hidden' : 'visible';
  },

  _updateProgress(n) {
    const fill = document.getElementById('sol-progress-fill');
    if (fill) fill.style.width = `${((n - 1) / (this.TOTAL_STEPS - 1)) * 100}%`;
    document.querySelectorAll('.sol-dot').forEach(dot => {
      const s = parseInt(dot.dataset.step, 10);
      dot.classList.toggle('sol-dot-active', s === n);
      dot.classList.toggle('sol-dot-done',   s < n);
    });
  },

  _updateFooter(n) {
    const prevBtn = document.getElementById('sol-btn-prev');
    const nextBtn = document.getElementById('sol-btn-next');
    if (!prevBtn || !nextBtn) return;
    prevBtn.style.display = (n === 1) ? 'none' : '';
    if (n === this.TOTAL_STEPS) {
      nextBtn.textContent = '📋 Preparar solicitud';
      nextBtn.className   = 'btn-primary sol-nav-btn sol-nav-btn-full';
    } else {
      nextBtn.textContent = (n === this.TOTAL_STEPS - 1) ? 'Revisar solicitud →' : 'Siguiente →';
      nextBtn.className   = 'btn-primary sol-nav-btn';
    }
  },

  /* ════════════════════════════════════════════════════════
     PASO 1 — Medicamentos a solicitar
  ════════════════════════════════════════════════════════ */
  _buildStep1(container) {
    const meta     = this.STEP_META[1];
    const meds     = STATE.medications;
    const selected = STATE.solicitud.medicamentosSeleccionados;

    container.innerHTML = `
      <div class="sol-step-header">
        <div class="sol-step-icon" aria-hidden="true">${meta.icon}</div>
        <h2 class="sol-step-title" id="solicitud-overlay-title">${meta.title}</h2>
        <p class="sol-step-subtitle">${meta.subtitle}</p>
      </div>
      <div id="sol-meds-list" class="sol-meds-list" role="group" aria-label="Lista de medicamentos">
        ${meds.map(med => this._buildMedSelectCard(med, selected)).join('')}
      </div>`;

    // Checkbox: seleccionar / deseleccionar medicamento
    container.querySelectorAll('.sol-med-checkbox').forEach(chk => {
      chk.addEventListener('change', () => {
        const medId    = chk.dataset.medId;
        const card     = chk.closest('.sol-med-card');
        const qtyBlock = card?.querySelector('.sol-med-qty');
        if (chk.checked) {
          card?.classList.add('sol-med-card-selected');
          qtyBlock?.classList.remove('hidden');
          if (!selected.find(s => s.medId === medId)) {
            const med = STATE.medications.find(m => m.id === medId);
            selected.push({ medId, envases: med?.envaseSolicitados || 1 });
          }
        } else {
          card?.classList.remove('sol-med-card-selected');
          qtyBlock?.classList.add('hidden');
          const idx = selected.findIndex(s => s.medId === medId);
          if (idx !== -1) selected.splice(idx, 1);
        }
      });
    });

    // Botones +/− de cantidad de envases
    container.addEventListener('click', e => {
      const btn = e.target.closest('.sol-qty-btn');
      if (!btn) return;
      e.stopPropagation();
      const medId = btn.dataset.medId;
      const delta = parseInt(btn.dataset.delta, 10);
      const sel   = selected.find(s => s.medId === medId);
      if (sel) {
        sel.envases = Math.max(1, (sel.envases || 1) + delta);
        const display = container.querySelector(`.sol-qty-display[data-med-id="${medId}"]`);
        if (display) display.textContent = sel.envases;
      }
    });
  },

  _buildMedSelectCard(med, selectedList) {
    const calc       = Calculator.compute(med)._calc;
    const selEntry   = selectedList.find(s => s.medId === med.id);
    const isSelected = !!selEntry;
    const envases    = selEntry?.envases ?? (med.envaseSolicitados || 1);
    const concUnidad = med.concentracionUnidad === 'Otra' ? med.concentracionUnidadOtra : med.concentracionUnidad;
    const forma      = med.formaFarmaceutica   === 'Otra' ? med.formaFarmaceuticaOtra   : med.formaFarmaceutica;
    const badgeLabels = {
      green: 'Stock OK', yellow: `${calc.dias} días`, orange: `${calc.dias} días`,
      red: calc.dias === 0 ? 'Sin stock' : `${calc.dias} días`, gray: 'Variable',
    };
    return `
      <div class="sol-med-card ${isSelected ? 'sol-med-card-selected' : ''}">
        <label class="sol-med-card-main" for="sol-chk-${UI._esc(med.id)}">
          <input type="checkbox" class="sol-med-checkbox"
                 id="sol-chk-${UI._esc(med.id)}" data-med-id="${UI._esc(med.id)}"
                 ${isSelected ? 'checked' : ''}>
          <div class="sol-med-card-info">
            <div class="sol-med-card-top">
              <span class="sol-med-name">${UI._esc(med.nombreGenerico)}</span>
              <span class="stock-badge badge-${calc.nivel}">${badgeLabels[calc.nivel]}</span>
            </div>
            <span class="sol-med-detail">${med.concentracionValor} ${UI._esc(concUnidad)} · ${UI._esc(forma)}</span>
          </div>
        </label>
        <div class="sol-med-qty ${isSelected ? '' : 'hidden'}">
          <span class="sol-med-qty-label">Envases a solicitar:</span>
          <div class="sol-qty-control" role="group" aria-label="Cantidad de envases">
            <button type="button" class="sol-qty-btn" data-med-id="${UI._esc(med.id)}" data-delta="-1" aria-label="Reducir">−</button>
            <span class="sol-qty-display" data-med-id="${UI._esc(med.id)}" aria-live="polite">${envases}</span>
            <button type="button" class="sol-qty-btn" data-med-id="${UI._esc(med.id)}" data-delta="1" aria-label="Aumentar">+</button>
          </div>
        </div>
      </div>`;
  },

  /* ════════════════════════════════════════════════════════
     PASO 2 — ¿Quién realiza esta solicitud?
  ════════════════════════════════════════════════════════ */
  _buildStep2(container) {
    const meta  = this.STEP_META[2];
    const saved = STATE.solicitud.quienSolicita;
    container.innerHTML = `
      <div class="sol-step-header">
        <div class="sol-step-icon" aria-hidden="true">${meta.icon}</div>
        <h2 class="sol-step-title">${meta.title}</h2>
        <p class="sol-step-subtitle">${meta.subtitle}</p>
      </div>
      <div class="sol-options-list" role="radiogroup" aria-label="Quién realiza la solicitud">
        ${CONFIG.QUIEN_SOLICITA.map(opt => `
          <label class="sol-option-card ${saved.tipo === opt.id ? 'sol-option-selected' : ''}" for="sol-quien-${opt.id}">
            <input type="radio" name="sol-quien" id="sol-quien-${opt.id}"
                   value="${opt.id}" class="sol-radio" ${saved.tipo === opt.id ? 'checked' : ''}>
            <span class="sol-option-icon" aria-hidden="true">${opt.icon}</span>
            <span class="sol-option-label">${UI._esc(opt.label)}</span>
            <span class="sol-option-check" aria-hidden="true">✓</span>
          </label>`).join('')}
      </div>
      <div id="sol-quien-extra" class="sol-extra-fields ${(saved.tipo && saved.tipo !== 'paciente') ? '' : 'hidden'}">
        <div class="form-group">
          <label class="form-label" for="sol-quien-nombre">
            Nombre y apellido de quien solicita
            <span class="required-indicator" aria-label="obligatorio">*</span>
          </label>
          <input type="text" id="sol-quien-nombre" class="form-input"
                 placeholder="Nombre completo" value="${UI._esc(saved.nombre || '')}" autocomplete="off">
          <span class="field-error" id="err-sol-quien-nombre" role="alert" aria-live="polite"></span>
        </div>
        <div id="sol-quien-relacion-group" class="form-group ${saved.tipo === 'familiar' ? '' : 'hidden'}">
          <label class="form-label" for="sol-quien-relacion">
            Relación con el/la paciente
            <span class="required-indicator" aria-label="obligatorio">*</span>
          </label>
          <input type="text" id="sol-quien-relacion" class="form-input"
                 placeholder="Ej.: hijo/a, cónyuge, hermano/a…" value="${UI._esc(saved.relacion || '')}" autocomplete="off">
          <span class="field-error" id="err-sol-quien-relacion" role="alert" aria-live="polite"></span>
        </div>
      </div>`;

    container.querySelectorAll('input[name="sol-quien"]').forEach(radio => {
      radio.addEventListener('change', () => {
        container.querySelectorAll('.sol-option-card').forEach(c => c.classList.remove('sol-option-selected'));
        radio.closest('.sol-option-card')?.classList.add('sol-option-selected');
        const extra    = document.getElementById('sol-quien-extra');
        const relGroup = document.getElementById('sol-quien-relacion-group');
        if (radio.value === 'paciente') {
          extra?.classList.add('hidden');
        } else {
          extra?.classList.remove('hidden');
          relGroup?.classList.toggle('hidden', radio.value !== 'familiar');
        }
        ['err-sol-quien-nombre','err-sol-quien-relacion'].forEach(id => {
          const el = document.getElementById(id); if (el) el.textContent = '';
        });
      });
    });
  },

  /* ════════════════════════════════════════════════════════
     PASO 3 — Cambios desde la última receta
  ════════════════════════════════════════════════════════ */
  _buildStep3(container) {
    const meta  = this.STEP_META[3];
    const saved = STATE.solicitud.cambios;
    container.innerHTML = `
      <div class="sol-step-header">
        <div class="sol-step-icon" aria-hidden="true">${meta.icon}</div>
        <h2 class="sol-step-title">${meta.title}</h2>
        <p class="sol-step-subtitle">${meta.subtitle}</p>
      </div>
      <div class="sol-options-list" role="radiogroup" aria-label="Cambios desde la última receta">
        ${CONFIG.CHANGE_OPTIONS.map(opt => `
          <label class="sol-option-card ${saved.tipo === opt.id ? 'sol-option-selected' : ''}" for="sol-cambio-${opt.id}">
            <input type="radio" name="sol-cambio" id="sol-cambio-${opt.id}"
                   value="${opt.id}" class="sol-radio" ${saved.tipo === opt.id ? 'checked' : ''}>
            <span class="sol-option-label">${UI._esc(opt.label)}</span>
            <span class="sol-option-check" aria-hidden="true">✓</span>
          </label>`).join('')}
      </div>
      <div id="sol-cambio-desc-block" class="sol-extra-fields ${(saved.tipo && saved.tipo !== 'ninguno') ? '' : 'hidden'}">
        <div class="form-group" style="margin-bottom:0">
          <label class="form-label" for="sol-cambio-desc">
            Describí brevemente qué ocurrió
            <span class="required-indicator" aria-label="obligatorio">*</span>
          </label>
          <textarea id="sol-cambio-desc" class="form-textarea" rows="3"
                    placeholder="Contanos brevemente qué pasó desde tu última consulta o receta…">${UI._esc(saved.descripcion || '')}</textarea>
          <span class="field-error" id="err-sol-cambio-desc" role="alert" aria-live="polite"></span>
        </div>
      </div>`;

    container.querySelectorAll('input[name="sol-cambio"]').forEach(radio => {
      radio.addEventListener('change', () => {
        container.querySelectorAll('.sol-option-card').forEach(c => c.classList.remove('sol-option-selected'));
        radio.closest('.sol-option-card')?.classList.add('sol-option-selected');
        const descBlock = document.getElementById('sol-cambio-desc-block');
        if (descBlock) descBlock.classList.toggle('hidden', radio.value === 'ninguno');
        const errEl = document.getElementById('err-sol-cambio-desc');
        if (errEl) errEl.textContent = '';
      });
    });
  },

  /* ════════════════════════════════════════════════════════
     PASO 4 — Modalidad de entrega
  ════════════════════════════════════════════════════════ */
  _buildStep4(container) {
    const meta  = this.STEP_META[4];
    const saved = STATE.solicitud.entrega;
    container.innerHTML = `
      <div class="sol-step-header">
        <div class="sol-step-icon" aria-hidden="true">${meta.icon}</div>
        <h2 class="sol-step-title">${meta.title}</h2>
        <p class="sol-step-subtitle">${meta.subtitle}</p>
      </div>
      <div class="sol-options-list" role="radiogroup" aria-label="Modalidad de entrega">
        ${CONFIG.DELIVERY_MODES.map(mode => `
          <label class="sol-option-card sol-option-card-delivery ${saved.modalidad === mode.id ? 'sol-option-selected' : ''}" for="sol-entrega-${mode.id}">
            <input type="radio" name="sol-entrega" id="sol-entrega-${mode.id}"
                   value="${mode.id}" class="sol-radio" ${saved.modalidad === mode.id ? 'checked' : ''}>
            <span class="sol-option-icon" aria-hidden="true">${mode.icon}</span>
            <div class="sol-option-text-group">
              <span class="sol-option-label">${UI._esc(mode.label)}</span>
              <span class="sol-option-desc">${UI._esc(mode.desc)}</span>
            </div>
            <span class="sol-option-check" aria-hidden="true">✓</span>
          </label>`).join('')}
      </div>
      <div id="sol-entrega-extras">
        ${CONFIG.DELIVERY_MODES.filter(m => m.extraFields.length > 0).map(mode => `
          <div id="sol-extra-${mode.id}" class="sol-extra-fields ${saved.modalidad === mode.id ? '' : 'hidden'}">
            <div class="sol-delivery-extra">
              ${this._buildDeliveryExtraFields(mode.extraFields, saved.camposExtra || {})}
            </div>
          </div>`).join('')}
      </div>`;

    container.querySelectorAll('input[name="sol-entrega"]').forEach(radio => {
      radio.addEventListener('change', () => {
        container.querySelectorAll('.sol-option-card').forEach(c => c.classList.remove('sol-option-selected'));
        radio.closest('.sol-option-card')?.classList.add('sol-option-selected');
        CONFIG.DELIVERY_MODES.forEach(mode => {
          document.getElementById(`sol-extra-${mode.id}`)?.classList.add('hidden');
        });
        document.getElementById(`sol-extra-${radio.value}`)?.classList.remove('hidden');
        ['err-sol-entrega-email','err-sol-entrega-direccion'].forEach(id => {
          const el = document.getElementById(id); if (el) el.textContent = '';
        });
      });
    });
  },

  _buildDeliveryExtraFields(fields, extra) {
    return fields.map(field => {
      if (field === 'email') return `
        <div class="form-group" style="margin-bottom:0">
          <label class="form-label" for="sol-entrega-email">
            Dirección de correo electrónico <span class="required-indicator">*</span>
          </label>
          <input type="email" id="sol-entrega-email" class="form-input"
                 inputmode="email" placeholder="tucorreo@ejemplo.com"
                 value="${UI._esc(extra.email || '')}">
          <span class="field-error" id="err-sol-entrega-email" role="alert" aria-live="polite"></span>
        </div>`;
      if (field === 'direccion') return `
        <div class="form-group" style="margin-bottom:0">
          <label class="form-label" for="sol-entrega-direccion">
            Dirección para el envío <span class="required-indicator">*</span>
          </label>
          <input type="text" id="sol-entrega-direccion" class="form-input"
                 placeholder="Calle, número, localidad…"
                 value="${UI._esc(extra.direccion || '')}">
          <span class="field-error" id="err-sol-entrega-direccion" role="alert" aria-live="polite"></span>
        </div>`;
      return '';
    }).join('');
  },

  /* ════════════════════════════════════════════════════════
     PASO 5 — Resumen final
  ════════════════════════════════════════════════════════ */
  _buildStep5(container) {
    const meta = this.STEP_META[5];
    const sol  = STATE.solicitud;
    const p    = STATE.patient;

    const profObj    = CONFIG.PROFESSIONALS.find(pr => pr.id === p?.profesionalCIAMA && pr.id !== 'otro');
    const profName   = profObj ? profObj.name : (p?.profesionalOtro || '—');
    const dniRaw     = p?.dni || '';
    const dniMasked  = dniRaw.length > 3 ? '●'.repeat(dniRaw.length - 3) + dniRaw.slice(-3) : dniRaw;
    const cambioOpt  = CONFIG.CHANGE_OPTIONS.find(c => c.id === sol.cambios.tipo);
    const entregaMode = CONFIG.DELIVERY_MODES.find(d => d.id === sol.entrega.modalidad);
    const quienOpt   = CONFIG.QUIEN_SOLICITA.find(q => q.id === sol.quienSolicita.tipo);

    let quienExtra = '';
    if (sol.quienSolicita.tipo !== 'paciente' && sol.quienSolicita.nombre) {
      quienExtra = sol.quienSolicita.nombre;
      if (sol.quienSolicita.relacion) quienExtra += ` (${sol.quienSolicita.relacion})`;
    }
    const entregaExtra = sol.entrega.camposExtra?.email || sol.entrega.camposExtra?.direccion || '';

    const medsHtml = sol.medicamentosSeleccionados.map(sel => {
      const med = STATE.medications.find(m => m.id === sel.medId);
      if (!med) return '';
      const concUnidad = med.concentracionUnidad === 'Otra' ? med.concentracionUnidadOtra : med.concentracionUnidad;
      return `
        <div class="resumen-med-item">
          <span class="resumen-med-name">${UI._esc(med.nombreGenerico)}</span>
          <span class="resumen-med-envases">${sel.envases}&nbsp;env.</span>
          <span class="resumen-med-detail">${med.concentracionValor} ${UI._esc(concUnidad)}</span>
        </div>`;
    }).join('');

    container.innerHTML = `
      <div class="sol-step-header">
        <div class="sol-step-icon" aria-hidden="true">${meta.icon}</div>
        <h2 class="sol-step-title">${meta.title}</h2>
        <p class="sol-step-subtitle">${meta.subtitle}</p>
      </div>

      <div class="resumen-card">

        <div class="resumen-section">
          <div class="resumen-section-title"><span aria-hidden="true">👤</span> Paciente</div>
          <div class="resumen-item">
            <span class="resumen-label">Nombre</span>
            <span class="resumen-val">${UI._esc((p?.nombre || '') + ' ' + (p?.apellido || ''))}</span>
          </div>
          <div class="resumen-item">
            <span class="resumen-label">DNI</span>
            <span class="resumen-val">${UI._esc(dniMasked)}</span>
          </div>
          <div class="resumen-item">
            <span class="resumen-label">Cobertura</span>
            <span class="resumen-val">${UI._esc(p?.obraSocial || '—')}</span>
          </div>
          <div class="resumen-item">
            <span class="resumen-label">Médico/a</span>
            <span class="resumen-val">${UI._esc(profName)}</span>
          </div>
        </div>

        <div class="resumen-divider"></div>

        <div class="resumen-section">
          <div class="resumen-section-title"><span aria-hidden="true">💊</span> Medicamentos (${sol.medicamentosSeleccionados.length})</div>
          <div class="resumen-meds-list">${medsHtml}</div>
        </div>

        <div class="resumen-divider"></div>

        <div class="resumen-section">
          <div class="resumen-section-title"><span aria-hidden="true">📋</span> Novedades</div>
          <div class="resumen-item">
            <span class="resumen-label">Situación</span>
            <span class="resumen-val ${sol.cambios.tipo === 'ninguno' ? 'resumen-val-ok' : 'resumen-val-alert'}">${UI._esc(cambioOpt?.label || '—')}</span>
          </div>
          ${(sol.cambios.tipo !== 'ninguno' && sol.cambios.descripcion) ? `
          <div class="resumen-item resumen-item-full">
            <span class="resumen-label">Descripción</span>
            <span class="resumen-val-desc">${UI._esc(sol.cambios.descripcion)}</span>
          </div>` : ''}
        </div>

        <div class="resumen-divider"></div>

        <div class="resumen-section">
          <div class="resumen-section-title"><span aria-hidden="true">📦</span> Entrega</div>
          <div class="resumen-item">
            <span class="resumen-label">Modalidad</span>
            <span class="resumen-val">${UI._esc(entregaMode?.label || '—')}</span>
          </div>
          ${entregaExtra ? `
          <div class="resumen-item">
            <span class="resumen-label">Datos</span>
            <span class="resumen-val">${UI._esc(entregaExtra)}</span>
          </div>` : ''}
        </div>

        <div class="resumen-divider"></div>

        <div class="resumen-section">
          <div class="resumen-section-title"><span aria-hidden="true">✋</span> Quién solicita</div>
          <div class="resumen-item">
            <span class="resumen-label">Solicitante</span>
            <span class="resumen-val">${UI._esc(quienOpt?.label || '—')}</span>
          </div>
          ${quienExtra ? `
          <div class="resumen-item">
            <span class="resumen-label">Datos</span>
            <span class="resumen-val">${UI._esc(quienExtra)}</span>
          </div>` : ''}
        </div>

      </div>

      <div class="info-box sol-aviso-clinico" role="note">
        <span aria-hidden="true">⚕</span>
        <span>Esta solicitud será revisada por el profesional. No garantiza la renovación automática.
          Ante urgencias, comunicarse directamente al <strong>+54 9 3329 52-4932</strong>.</span>
      </div>`;
  },

  /* ── Guardar datos del paso activo ─── */
  _saveStep(n) {
    if (!STATE.solicitud) return;
    if (n === 2) {
      STATE.solicitud.quienSolicita = {
        tipo:     document.querySelector('input[name="sol-quien"]:checked')?.value || '',
        nombre:   (document.getElementById('sol-quien-nombre')?.value  || '').trim(),
        relacion: (document.getElementById('sol-quien-relacion')?.value || '').trim(),
      };
    }
    if (n === 3) {
      STATE.solicitud.cambios = {
        tipo:        document.querySelector('input[name="sol-cambio"]:checked')?.value || '',
        descripcion: (document.getElementById('sol-cambio-desc')?.value || '').trim(),
      };
    }
    if (n === 4) {
      const camposExtra = {};
      const emailEl = document.getElementById('sol-entrega-email');
      const dirEl   = document.getElementById('sol-entrega-direccion');
      if (emailEl?.value) camposExtra.email     = emailEl.value.trim();
      if (dirEl?.value)   camposExtra.direccion = dirEl.value.trim();
      STATE.solicitud.entrega = {
        modalidad:   document.querySelector('input[name="sol-entrega"]:checked')?.value || '',
        camposExtra,
      };
    }
    // Paso 1 guarda en tiempo real via listeners; paso 5 es sólo lectura.
  },

  /* ── Validación por paso ─── */
  _validateStep(n) {
    switch (n) {
      case 1: return this._val1();
      case 2: return this._val2();
      case 3: return this._val3();
      case 4: return this._val4();
      default: return true;
    }
  },

  _val1() {
    if (STATE.solicitud.medicamentosSeleccionados.length === 0) {
      UI.toast('Seleccioná al menos un medicamento para continuar.', 'error');
      return false;
    }
    return true;
  },

  _val2() {
    const tipo = document.querySelector('input[name="sol-quien"]:checked')?.value;
    if (!tipo) { UI.toast('Indicá quién realiza la solicitud.', 'error'); return false; }
    if (tipo !== 'paciente') {
      const nombre = (document.getElementById('sol-quien-nombre')?.value || '').trim();
      if (!nombre) {
        const el = document.getElementById('err-sol-quien-nombre');
        if (el) el.textContent = 'El nombre es obligatorio.';
        document.getElementById('sol-quien-nombre')?.focus();
        return false;
      }
      if (tipo === 'familiar') {
        const relacion = (document.getElementById('sol-quien-relacion')?.value || '').trim();
        if (!relacion) {
          const el = document.getElementById('err-sol-quien-relacion');
          if (el) el.textContent = 'La relación con el/la paciente es obligatoria.';
          document.getElementById('sol-quien-relacion')?.focus();
          return false;
        }
      }
    }
    return true;
  },

  _val3() {
    const tipo = document.querySelector('input[name="sol-cambio"]:checked')?.value;
    if (!tipo) { UI.toast('Indicá si hubo cambios desde la última receta.', 'error'); return false; }
    if (tipo !== 'ninguno') {
      const desc = (document.getElementById('sol-cambio-desc')?.value || '').trim();
      if (!desc) {
        const el = document.getElementById('err-sol-cambio-desc');
        if (el) el.textContent = 'Por favor describí brevemente qué ocurrió.';
        document.getElementById('sol-cambio-desc')?.focus();
        return false;
      }
    }
    return true;
  },

  _val4() {
    const modalidad = document.querySelector('input[name="sol-entrega"]:checked')?.value;
    if (!modalidad) { UI.toast('Seleccioná una modalidad de entrega.', 'error'); return false; }
    const mode = CONFIG.DELIVERY_MODES.find(m => m.id === modalidad);
    if (mode?.extraFields.includes('email')) {
      const email = (document.getElementById('sol-entrega-email')?.value || '').trim();
      if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        const el = document.getElementById('err-sol-entrega-email');
        if (el) el.textContent = 'Ingresá un correo electrónico válido.';
        document.getElementById('sol-entrega-email')?.focus();
        return false;
      }
    }
    if (mode?.extraFields.includes('direccion')) {
      const dir = (document.getElementById('sol-entrega-direccion')?.value || '').trim();
      if (!dir || dir.length < 4) {
        const el = document.getElementById('err-sol-entrega-direccion');
        if (el) el.textContent = 'Ingresá la dirección para el envío.';
        document.getElementById('sol-entrega-direccion')?.focus();
        return false;
      }
    }
    return true;
  },

  /* ── Pantalla de confirmación + WhatsApp ─── */
  _showConfirmation() {
    STATE.solicitud.confirmada = true;
    const content = document.getElementById('solicitud-content');
    const footer  = document.getElementById('solicitud-footer');
    if (!content) return;

    // Generar y abrir el mensaje de WhatsApp
    const waUrl = WhatsApp.buildUrl();
    if (waUrl) {
      window.open(waUrl, '_blank', 'noopener,noreferrer');
    }

    const entregaMode = CONFIG.DELIVERY_MODES.find(d => d.id === STATE.solicitud.entrega.modalidad);
    const entregaLabel = entregaMode?.label || '—';
    const nMeds = STATE.solicitud.medicamentosSeleccionados.length;

    content.innerHTML = `
      <div class="sol-confirmation sol-confirmation-wa">

        <div class="sol-conf-wa-header">
          <div class="sol-conf-wa-icon" aria-hidden="true">📋</div>
          <h2 class="sol-conf-wa-title">Solicitud preparada</h2>
          <p class="sol-conf-wa-subtitle">Tu solicitud fue preparada correctamente.</p>
        </div>

        <div class="sol-conf-wa-steps">
          <div class="sol-conf-step">
            <span class="sol-conf-step-num" aria-hidden="true">1</span>
            <p class="sol-conf-step-text">Revisá el mensaje de WhatsApp y presioná <strong>Enviar</strong>.</p>
          </div>
          <div class="sol-conf-step">
            <span class="sol-conf-step-num" aria-hidden="true">2</span>
            <p class="sol-conf-step-text">Una vez enviada, nuestro equipo gestionará la renovación con tu médico tratante.</p>
          </div>
        </div>

        <div class="sol-conf-wa-summary">
          <div class="sol-conf-row">
            <span>💊 Medicamentos</span>
            <strong>${nMeds} en la solicitud</strong>
          </div>
          <div class="sol-conf-row">
            <span>📦 Entrega</span>
            <strong>${UI._esc(entregaLabel)}</strong>
          </div>
        </div>

        <p class="sol-conf-wa-note">
          Si WhatsApp no se abrió automáticamente,
          <button class="btn-link" id="sol-btn-reabrir-wa" style="display:inline;min-height:auto;padding:0 2px">
            tocá aquí para intentar de nuevo
          </button>.
        </p>

        <div class="sol-conf-wa-actions">
          <button class="btn-primary btn-full" id="sol-btn-volver-panel">
            🟢 Volver al Panel de Tratamiento
          </button>
          <button class="btn-secondary btn-full" id="sol-btn-editar-sol">
            🔵 Editar solicitud
          </button>
        </div>

      </div>`;

    if (footer) footer.style.display = 'none';

    document.getElementById('sol-btn-volver-panel')?.addEventListener('click', () => {
      SolicitudFlow.close();
      Router.goToTab('home');
    });

    document.getElementById('sol-btn-editar-sol')?.addEventListener('click', () => {
      // Reabrir en el paso 1 manteniendo los datos ya ingresados
      STATE.solicitud.confirmada = false;
      if (footer) footer.style.removeProperty('display');
      SolicitudFlow._renderStep(1);
    });

    document.getElementById('sol-btn-reabrir-wa')?.addEventListener('click', () => {
      const url = WhatsApp.buildUrl();
      if (url) window.open(url, '_blank', 'noopener,noreferrer');
    });
  },
};


/* ============================================================
   10b. WhatsApp — Construcción del mensaje institucional
        Reutiliza STATE, CONFIG y Calculator. Sin dependencias.
============================================================ */
const WhatsApp = {

  buildUrl() {
    const msg = this.buildMessage();
    if (!msg) return null;
    return `https://wa.me/${CONFIG.WA_NUMBER}?text=${encodeURIComponent(msg)}`;
  },

  buildMessage() {
    const sol = STATE.solicitud;
    const p   = STATE.patient;
    if (!sol || !p) return null;

    const profObj  = CONFIG.PROFESSIONALS.find(pr => pr.id === p.profesionalCIAMA && pr.id !== 'otro');
    const profName = profObj ? profObj.name : (p.profesionalOtro || '—');

    // Bloque de paciente
    const lines = [];
    lines.push('🏥 CIAMA – Solicitud de medicación crónica');
    lines.push('');
    lines.push('Paciente:');
    lines.push(`• Nombre: ${p.nombre} ${p.apellido}`);
    lines.push(`• DNI: ${p.dni}`);
    lines.push(`• Teléfono: ${p.telefono}`);
    lines.push(`• Obra Social: ${p.obraSocial} — Afil. ${p.nroAfiliado}`);

    // Bloque quién solicita (solo si no es el paciente)
    const qs = sol.quienSolicita;
    if (qs.tipo && qs.tipo !== 'paciente') {
      const qOpt = CONFIG.QUIEN_SOLICITA.find(q => q.id === qs.tipo);
      let quienStr = qOpt?.label || qs.tipo;
      if (qs.nombre) {
        quienStr += `: ${qs.nombre}`;
        if (qs.relacion) quienStr += ` (${qs.relacion})`;
      }
      lines.push(`• Quien solicita: ${quienStr}`);
    }

    // Médico tratante
    lines.push('');
    lines.push('Médico tratante:');
    lines.push(`• ${profName}`);

    // Medicamentos
    lines.push('');
    lines.push('Solicito la renovación de las siguientes recetas correspondientes a mi tratamiento crónico.');
    lines.push('');

    sol.medicamentosSeleccionados.forEach(sel => {
      const med = STATE.medications.find(m => m.id === sel.medId);
      if (!med) return;
      const concUnidad = med.concentracionUnidad === 'Otra'
        ? med.concentracionUnidadOtra : med.concentracionUnidad;
      const forma = med.formaFarmaceutica === 'Otra'
        ? med.formaFarmaceuticaOtra : med.formaFarmaceutica;
      const via   = med.viaAdministracion === 'Otra'
        ? med.viaAdministracionOtra : med.viaAdministracion;
      const freqStr = this._formatFreq(med);

      lines.push(`• ${med.nombreGenerico}${med.marcaComercial ? ' (' + med.marcaComercial + ')' : ''} ${med.concentracionValor} ${concUnidad}`);
      lines.push(`  Presentación: ${forma} · ${via}`);
      lines.push(`  Posología: ${med.dosisPorToma} unid. / ${freqStr}`);
      lines.push(`  Cantidad: ${sel.envases} envase${sel.envases !== 1 ? 's' : ''} (${med.cantidadPorEnvase} unid. c/u)`);
      if (med.observaciones) lines.push(`  Nota: ${med.observaciones}`);
      lines.push('');
    });

    // Modalidad de entrega
    const entregaMode = CONFIG.DELIVERY_MODES.find(d => d.id === sol.entrega.modalidad);
    lines.push('Modalidad de entrega:');
    let entregaStr = `• ${entregaMode?.label || '—'}`;
    const extra = sol.entrega.camposExtra;
    if (extra?.email)     entregaStr += ` (${extra.email})`;
    if (extra?.direccion) entregaStr += ` (${extra.direccion})`;
    lines.push(entregaStr);

    // Cambios/novedades
    if (sol.cambios.tipo && sol.cambios.tipo !== 'ninguno') {
      const cambioOpt = CONFIG.CHANGE_OPTIONS.find(c => c.id === sol.cambios.tipo);
      lines.push('');
      lines.push('Novedades desde la última receta:');
      lines.push(`• ${cambioOpt?.label || sol.cambios.tipo}`);
      if (sol.cambios.descripcion) lines.push(`  ${sol.cambios.descripcion}`);
    }

    // Observaciones generales del paciente
    if (p.observacionesGenerales) {
      lines.push('');
      lines.push('Observaciones:');
      lines.push(p.observacionesGenerales);
    }

    // Última receta (si existe)
    if (p.nroRecetaAnterior) {
      lines.push('');
      lines.push(`N° última receta electrónica: ${p.nroRecetaAnterior}`);
    }

    // Fecha de generación
    const ahora = new Date();
    const fechaGen = ahora.toLocaleDateString('es-AR', { day: '2-digit', month: '2-digit', year: 'numeric' })
      + ' a las ' + ahora.toLocaleTimeString('es-AR', { hour: '2-digit', minute: '2-digit' });
    lines.push('');
    lines.push(`Solicitud generada el ${fechaGen}.`);

    lines.push('');
    lines.push('Muchas gracias.');

    return lines.join('\n');
  },

  // Reutiliza la misma lógica que UI._formatFreq (sin duplicar)
  _formatFreq(med) {
    return UI._formatFreq(med);
  },
};


/* ============================================================
   10. Events
============================================================ */
const Events = {

  setup() {

    /* ── Bienvenida ─── */
    const chk = document.getElementById('consent-privacy');
    const btn = document.getElementById('btn-comenzar');
    chk?.addEventListener('change', () => {
      const checked  = chk.checked;
      btn.disabled   = !checked;
      btn.setAttribute('aria-disabled', !checked);
      const hint = document.getElementById('consent-hint-text');
      if (hint) hint.textContent = checked ? '' : 'Marcá la casilla para continuar';
    });
    btn?.addEventListener('click', () => {
      sessionStorage.setItem('mediCIAMA_session', '1');
      document.getElementById('welcome-screen').classList.add('hidden');
      const app = document.getElementById('app');
      app.classList.remove('hidden');
      app.setAttribute('aria-hidden', 'false');
      Router.goToTab('home');
    });

    /* ── Navegación ─── */
    document.querySelectorAll('.nav-tab').forEach(b => {
      b.addEventListener('click', () => Router.goToTab(b.dataset.tab));
    });

    /* ── Acciones del home ─── */
    document.getElementById('btn-ver-todo')?.addEventListener('click', () => Router.goToTab('treatment'));
    document.getElementById('btn-go-patient')?.addEventListener('click', () => Router.goToTab('patient'));
    document.getElementById('btn-go-treatment')?.addEventListener('click', () => Router.goToTab('treatment'));

    /* ── Agregar medicamento ─── */
    ['btn-add-med-treatment','btn-add-med-home'].forEach(id => {
      document.getElementById(id)?.addEventListener('click', () => Router.openMedForm());
    });

    /* ── Overlay del formulario ─── */
    document.getElementById('btn-back-med-form')?.addEventListener('click', () => Router.closeMedForm());
    document.getElementById('btn-cancel-med')?.addEventListener('click', () => Router.closeMedForm());
    document.getElementById('med-form')?.addEventListener('submit', e => {
      e.preventDefault(); Events._onMedSubmit();
    });

    /* ── Selects con "Otra" ─── */
    [
      ['m-concentracion-unidad', 'otra-unidad-group'],
      ['m-forma-farmaceutica',   'otra-forma-group'],
      ['m-via',                  'otra-via-group'],
    ].forEach(([selId, grpId]) => {
      document.getElementById(selId)?.addEventListener('change', function() {
        Events._applySelectOther(selId, grpId);
      });
    });

    /* ── Frecuencia dinámica ─── */
    document.getElementById('m-frecuencia-tipo')?.addEventListener('change', function() {
      Events._applyFrequencyChange(this.value);
    });

    /* ── Formulario del paciente ─── */
    document.getElementById('patient-form')?.addEventListener('submit', e => {
      e.preventDefault(); Events._onPatientSubmit();
    });
    document.getElementById('p-profesional')?.addEventListener('change', function() {
      UI.renderProfessionalCard(this.value);
      const otroGrp = document.getElementById('otro-profesional-group');
      if (otroGrp) otroGrp.classList.toggle('hidden', this.value !== 'otro');
    });

    /* ── Guardado de tratamiento ─── */
    document.getElementById('btn-save-treatment')?.addEventListener('click', () => {
      Events._requestConsent(() => {
        Storage.save();
        UI.renderTreatmentList();
        UI.toast('Tratamiento guardado en este dispositivo.', 'success');
      });
    });
    document.getElementById('btn-no-save-treatment')?.addEventListener('click', () => {
      document.getElementById('treatment-storage-section')?.classList.add('hidden');
      UI.toast('Continuás sin guardar. Los datos se perderán al cerrar la app.');
    });

    /* ── Delegación: editar / eliminar tarjeta ─── */
    document.addEventListener('click', e => {
      const editBtn = e.target.closest('.btn-edit-med');
      if (editBtn) { Router.openMedForm(editBtn.dataset.id); return; }
      const delBtn = e.target.closest('.btn-delete-med');
      if (delBtn)  { Events._confirmDeleteMed(delBtn.dataset.id); }
    });

    /* ── Modales ─── */
    // Consentimiento de storage
    document.getElementById('modal-consent-accept')?.addEventListener('click', () => {
      Storage.setConsent(true);
      UI.hideModal('modal-consent-storage');
      if (typeof STATE._pendingAfterConsent === 'function') {
        STATE._pendingAfterConsent();
        STATE._pendingAfterConsent = null;
      }
    });
    document.getElementById('modal-consent-decline')?.addEventListener('click', () => {
      UI.hideModal('modal-consent-storage');
      STATE._pendingAfterConsent = null;
      UI.toast('Tus datos no se guardarán automáticamente en este dispositivo.');
    });

    // Borrar todos los datos
    document.getElementById('btn-delete-all')?.addEventListener('click', () => {
      UI.showModal('modal-confirm-delete-all');
    });
    document.getElementById('modal-delete-all-confirm')?.addEventListener('click', () => {
      Storage.clearAll();
      UI.hideModal('modal-confirm-delete-all');
      UI.renderHome();
      UI.renderTreatmentList();
      UI.fillPatientForm();
      UI.toast('Todos los datos fueron eliminados.', 'success');
    });
    document.getElementById('modal-delete-all-cancel')?.addEventListener('click', () => {
      UI.hideModal('modal-confirm-delete-all');
    });

    // Confirmar borrado de medicamento
    document.getElementById('modal-delete-med-confirm')?.addEventListener('click', () => {
      if (!STATE.medToDeleteId) return;
      STATE.medications = STATE.medications.filter(m => m.id !== STATE.medToDeleteId);
      if (STATE.storageConsent) Storage.save();
      UI.hideModal('modal-confirm-delete-med');
      UI.renderTreatmentList();
      UI.renderHome();
      UI.toast('Medicamento eliminado.', 'success');
      STATE.medToDeleteId = null;
    });
    document.getElementById('modal-delete-med-cancel')?.addEventListener('click', () => {
      UI.hideModal('modal-confirm-delete-med');
      STATE.medToDeleteId = null;
    });

    // Solicitud — flujo completo de 5 pasos
    const openSolicitud = () => SolicitudFlow.open();
    document.getElementById('btn-iniciar-solicitud')?.addEventListener('click', openSolicitud);
    document.getElementById('btn-solicitar-home')?.addEventListener('click', openSolicitud);
    document.getElementById('sol-btn-close')?.addEventListener('click', () => SolicitudFlow.close());
    document.getElementById('sol-btn-back')?.addEventListener('click', () => SolicitudFlow.prev());
    document.getElementById('sol-btn-prev')?.addEventListener('click', () => SolicitudFlow.prev());
    document.getElementById('sol-btn-next')?.addEventListener('click', () => SolicitudFlow.next());

    /* ── Cerrar modales con click en backdrop ─── */
    ['mcs-backdrop','mcda-backdrop','mcdm-backdrop'].forEach(id => {
      document.getElementById(id)?.addEventListener('click', () => {
        document.getElementById(id)?.closest('.modal')?.classList.add('hidden');
      });
    });

    /* ── Tecla Escape ─── */
    document.addEventListener('keydown', e => {
      if (e.key !== 'Escape') return;
      const medOverlay = document.getElementById('med-form-overlay');
      if (medOverlay && !medOverlay.classList.contains('hidden')) { Router.closeMedForm(); return; }
      const solOverlay = document.getElementById('solicitud-overlay');
      if (solOverlay && !solOverlay.classList.contains('hidden')) { SolicitudFlow.close(); return; }
      UI.hideAllModals();
    });
  },

  /* ── Handler: submit medicamento ─── */
  _onMedSubmit() {
    if (!Validation.validateMedication()) {
      const firstErr = document.getElementById('med-form').querySelector('.field-error:not(:empty)');
      firstErr?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      return;
    }
    const form = document.getElementById('med-form');
    const data = Object.fromEntries(new FormData(form).entries());
    data.diasSemana = Array.from(
      form.querySelectorAll('input[name="diasSemana"]:checked')
    ).map(cb => cb.value);
    data.cantidadDisponibleEsAproximada = form.querySelector('#m-cantidad-aproximada')?.checked ?? false;

    const med = DataModel.createMedication(data, STATE.editingMedId);
    if (STATE.editingMedId) {
      const idx = STATE.medications.findIndex(m => m.id === STATE.editingMedId);
      if (idx !== -1) STATE.medications[idx] = med;
    } else {
      STATE.medications.push(med);
    }
    if (STATE.storageConsent) Storage.save();

    const wasEditing = !!STATE.editingMedId;
    Router.closeMedForm();
    Router.goToTab('treatment');
    UI.toast(wasEditing ? 'Medicamento actualizado.' : 'Medicamento agregado correctamente.', 'success');
  },

  /* ── Handler: submit paciente ─── */
  _onPatientSubmit() {
    if (!Validation.validatePatient()) {
      const firstErr = document.getElementById('patient-form').querySelector('.field-error:not(:empty)');
      firstErr?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      return;
    }
    const data    = Object.fromEntries(new FormData(document.getElementById('patient-form')).entries());
    STATE.patient = DataModel.createPatient(data);

    Events._requestConsent(() => {
      Storage.save();
      const notice = document.getElementById('patient-saved-notice');
      notice?.classList.remove('hidden');
      setTimeout(() => notice?.classList.add('hidden'), 4500);
      UI.renderHome();
      UI.toast('Datos guardados correctamente.', 'success');
    });
  },

  /* ── Handler: select con "Otra" ─── */
  _applySelectOther(selectId, groupId) {
    const sel   = document.getElementById(selectId);
    const group = document.getElementById(groupId);
    if (!sel || !group) return;
    const isOtra = sel.value === 'Otra';
    group.classList.toggle('hidden', !isOtra);
    const input = group.querySelector('input');
    if (input) { input.required = isOtra; if (!isOtra) input.value = ''; }
  },

  /* ── Handler: cambio de frecuencia ─── */
  _applyFrequencyChange(tipo) {
    const allIds = ['freq-tomas-dia','freq-cada-horas','freq-dias-semana',
                    'freq-personalizado','freq-segun-necesidad-msg'];
    allIds.forEach(id => document.getElementById(id)?.classList.add('hidden'));
    const map = {
      tomas_dia:       'freq-tomas-dia',
      cada_horas:      'freq-cada-horas',
      dias_semana:     'freq-dias-semana',
      personalizado:   'freq-personalizado',
      segun_necesidad: 'freq-segun-necesidad-msg',
    };
    if (map[tipo]) document.getElementById(map[tipo])?.classList.remove('hidden');
  },

  /* ── Helper: consentimiento de storage ─── */
  _requestConsent(callback) {
    if (STATE.storageConsent) { callback(); }
    else { STATE._pendingAfterConsent = callback; UI.showModal('modal-consent-storage'); }
  },

  /* ── Helper: confirmar borrado de medicamento ─── */
  _confirmDeleteMed(medId) {
    const med = STATE.medications.find(m => m.id === medId);
    if (!med) return;
    STATE.medToDeleteId = medId;
    const nameEl = document.getElementById('mcdm-med-name');
    if (nameEl) nameEl.textContent = med.nombreGenerico;
    UI.showModal('modal-confirm-delete-med');
  },
};


/* ============================================================
   11. Payload — Preparado para integración futura
        No conecta con ningún servicio.
============================================================ */
const Payload = {
  buildPrescriptionRequestPayload() {
    const sol = STATE.solicitud || {};
    return {
      _version: '1.0', _origen: 'MediCIAMA',
      _aviso: 'Objeto de preparación. No se envía automáticamente.',
      fechaGeneracion: new Date().toISOString(),
      paciente: STATE.patient || {},
      medicamentosSolicitados: (sol.medicamentosSeleccionados || []).map(sel => {
        const med = STATE.medications.find(m => m.id === sel.medId);
        return med ? { ...med, envasesASolicitar: sel.envases, _calc: Calculator.compute(med)._calc } : null;
      }).filter(Boolean),
      quienSolicita:              sol.quienSolicita || {},
      cambiosDesdeLaUltimaReceta: sol.cambios       || {},
      modalidadEntrega:           sol.entrega        || {},
      declaracionPaciente:        sol.confirmada     || false,
    };
  },
};


/* ============================================================
   11. Inicialización
============================================================ */
function initApp() {
  UI.populateSelects();

  // Recuperar consentimiento y datos
  STATE.storageConsent = Storage.hasConsent();
  if (STATE.storageConsent) Storage.load();

  // Si el usuario ya pasó la bienvenida en esta sesión, mostrar la app directamente
  if (sessionStorage.getItem('mediCIAMA_session') === '1') {
    document.getElementById('welcome-screen').classList.add('hidden');
    const app = document.getElementById('app');
    app.classList.remove('hidden');
    app.setAttribute('aria-hidden', 'false');
    Router.goToTab('home');
  }

  Events.setup();
}

document.addEventListener('DOMContentLoaded', initApp);
