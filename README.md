# MediCIAMA
### Tu tratamiento, organizado y a tiempo
**CIAMA Digital · Tecnología al servicio de una medicina más humana**

---

## ¿Qué es MediCIAMA?

MediCIAMA es una aplicación web que permite a los pacientes con tratamientos crónicos organizar su medicación habitual y preparar solicitudes de renovación de recetas para enviar al equipo de CIAMA por WhatsApp.

**La aplicación:**
- ✅ Permite registrar y gestionar medicamentos crónicos
- ✅ Calcula aproximadamente cuántos días de stock quedan
- ✅ Indica cuándo es conveniente solicitar la renovación
- ✅ Guarda la información únicamente en el dispositivo del paciente
- ❌ No emite recetas
- ❌ No reemplaza la consulta médica
- ❌ No envía datos a ningún servidor

---

## Estructura de archivos

```
MediCIAMA/
├── index.html          ← Estructura HTML (SPA de 3 pestañas)
├── styles.css          ← Estilos CIAMA Digital
├── script.js           ← Lógica modular completa
├── README.md           ← Este archivo
└── assets/
    └── logo-ciama.png  ← Logo institucional (reemplazable)
```

**Sin frameworks. Sin npm. Sin CDN. Sin backend.**
Funciona abriendo `index.html` directamente en el navegador.

---

## Módulos de `script.js`

| Módulo | Responsabilidad |
|--------|----------------|
| `CONFIG` | Constantes y listas configurables (profesionales, medicamentos, obras sociales) |
| `STATE` | Estado en memoria de la sesión |
| `Storage` | Lectura / escritura en localStorage con manejo de errores |
| `DataModel` | Constructores de objetos Paciente y Medicamento |
| `Validation` | Reglas de validación de formularios |
| `Calculator` | Cálculo de stock, días restantes y semáforo |
| `UI` | Renderizado dinámico del DOM |
| `Router` | Navegación entre pestañas y overlays |
| `Events` | Configuración de todos los listeners |
| `Payload` | `buildPrescriptionRequestPayload()` — preparado para integración futura |

---

## Cómo actualizar la lista de profesionales

Editar **únicamente** el arreglo `PROFESSIONALS` en `script.js`:

```js
// En CONFIG.PROFESSIONALS, agregar un objeto con:
{ id: 'apellido', name: 'Dr./Dra. Apellido, Nombre', specialty: 'Especialidad' }
```

No es necesario tocar el HTML ni ningún otro archivo.

---

## Cómo reemplazar el logo

1. Colocar el archivo en `assets/logo-ciama.png`
2. La aplicación lo carga automáticamente
3. Si el archivo no existe, se muestra un logo de texto como fallback

**Especificaciones recomendadas:** PNG transparente, altura mínima 150px, relación de aspecto libre.

---

## Privacidad y almacenamiento

| Aspecto | Implementación |
|---------|---------------|
| Almacenamiento | `localStorage` solo con consentimiento explícito del usuario |
| Sesión sin guardado | `sessionStorage` para el estado de la sesión actual |
| Conexiones de red | Ninguna, excepto cuando el usuario abra WhatsApp voluntariamente |
| Analítica | Ninguna |
| Recursos externos | Ninguno (fuentes, imágenes, scripts) |
| Datos sensibles en pantalla | DNI y afiliado parcialmente ocultos en el resumen |
| Clave localStorage | `mediCIAMA_v1` |
| Clave de consentimiento | `mediCIAMA_consent` |

---

## Lógica de cálculo de stock

```
consumo_diario = dosis_por_toma × tomas_por_día
días_restantes = floor(cantidad_disponible / consumo_diario)
fecha_fin_estimada = hoy + días_restantes
fecha_solicitud_recomendada = fecha_fin_estimada − 7 días
```

**Semáforo de abastecimiento:**

| Color | Días restantes | Significado |
|-------|---------------|-------------|
| 🟢 Verde | > 30 días | Stock suficiente |
| 🟡 Amarillo | 15 – 30 días | Comenzar a organizar |
| 🟠 Naranja | 7 – 14 días | Momento de solicitar |
| 🔴 Rojo | < 7 días | Solicitar cuanto antes |
| ⚪ Gris | Variable / sin datos | Sin estimación posible |

---

## Módulos preparados para fases futuras

- `Payload.buildPrescriptionRequestPayload()` — construye un objeto estructurado de la solicitud sin enviarlo a ningún servicio. Preparado para integración futura con Integrando Salud bajo decisión institucional.
- El módulo de **WhatsApp** (generación del mensaje) se implementará en la próxima fase.
- El módulo de **recordatorios .ics** se implementará en la próxima fase.
- El **flujo de solicitud** (selección de medicamentos, control clínico, resumen, envío) se implementará en la próxima fase.

---

## Información institucional

**CIAMA – Centro Integral de Atención Médica Ambulatoria**
📍 Pavón 155, San Pedro, provincia de Buenos Aires
📲 WhatsApp: +54 9 3329 52-4932

---

## Aviso clínico

MediCIAMA permite solicitar la revisión y eventual renovación de medicación crónica. **No emite recetas, no garantiza su renovación automática y no reemplaza la consulta médica.**

El profesional podrá requerir controles, estudios o una consulta antes de prescribir.

---

*Versión 1.0 — Fase 1: Estructura base*
*CIAMA Digital © 2026*
