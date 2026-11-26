# Demo Comercial — Clínica Dental D'Aldent (Sucursal Satélite, Querétaro)

Landing page estática de alta conversión diseñada para **Clínica Dental D'Aldent (Sucursal Satélite)** en Santiago de Querétaro, enfocada en agendamiento directo por WhatsApp y presentación clara de especialidades y precios en MXN.

## Identidad Visual Real (Muestreada del Logo y Branding Oficial de D'Aldent)
- **Primario Corporativo:** `#103848` (Azul petróleo oscuro oficial de `D'ALDENT`)
- **Acento Identitario:** `#007890` (Azul turquesa clínico del trébol de muelas y `Clínica Dental`)
- **Secundario / Marca IG:** `#9FB7CF` (Azul acero oficial de `@aldent_clinica`)
- **Fondo:** `#F8FAFC` | **Superficie:** `#EEF4F9`
- **Conversión WhatsApp:** `#25D366`
- **Logotipo Oficial Real Procesado:** `images/logo-horizontal.png`, `images/logo-horizontal-white.png`, `images/logo-icon.png`
- **Fotografías Reales (100% sin stock):** 14 fotos reales curadas en `images/real/` extraídas de Google Maps, Instagram `@aldent_clinica`, `@daldentkids_clinic` y directorios para Hero, Sobre Nosotros, 8 Tratamientos, Galería y 4 Especialistas.

## Datos Verificados de la Clínica
- **Ubicación:** Cerro de las Flores #137-A, Col. Ex Hacienda Santana / Satélite, C.P. 76116, Santiago de Querétaro, Qro.
- **Teléfono / WhatsApp:** `(442) 477-3252` (`https://wa.me/524424773252`)
- **Urgencias:** `(442) 279-9590`
- **Horarios:** Lunes a Viernes 10:00 AM - 8:00 PM | Sábados 10:00 AM - 2:00 PM
- **Redes:** Instagram `@aldent_clinica` | Facebook `/aldentqro`

## Secciones Interactivas Implementadas
1. **Hero con Carrusel Dual** (fotografía + propuestas de valor) y CTAs directos a WhatsApp y llamada telefónica.
2. **Trust Bar infinita** con diferenciadores reales de la clínica.
3. **Nosotros (Layout orgánico asimétrico)** con fotografías en órbita y marquesina móvil.
4. **Catálogo de 8 Tratamientos (Scroll-Driven 3D Folders)** con precios en MXN, badges comerciales y enlace directo a WhatsApp contextual por tratamiento.
5. **Galería de Instalaciones** en cuadrícula masonry.
6. **Equipo de 4 Especialistas Reales** (Dra. Paulina Pérez Herrera, Dra. Erika Medina, Dra. Abilene Monserrat Sabala, Dr. Isacc Paulino Rincón) con modal interactivo y botón de agenda por especialista.
7. **Testimonios estilo Google Reviews** en marquesina infinita.
8. **Acordeón de Preguntas Frecuentes** adaptado a Sucursal Satélite, Querétaro.
9. **Formulario Interactivo + Google Maps embebido** con selector real de tratamientos y fecha que construye el mensaje de WhatsApp automáticamente.
10. **Botón Flotante de WhatsApp (FAB)** siempre accesible.

## Cómo Correr Localmente
Es un proyecto 100% estático (cero dependencias de build, listo para despliegue inmediato en Vercel):

```bash
cd clinicas-dentales/demos/clinica-dental-aldent
npx serve -l 3001 .
```

O con Python:
```bash
cd clinicas-dentales/demos/clinica-dental-aldent
python -m http.server 3001
```

## Despliegue en Vercel
El proyecto incluye `vercel.json` con `cleanUrls: true` y es 100% autosuficiente sin backend.
