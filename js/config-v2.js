const clinicConfig = {
    // 1. APARIENCIA Y ESTILO (Paleta Real Muestreada del Logo y Branding de D'Aldent)
    theme: {
        colors: {
            primary: "#103848",      // Azul petróleo oscuro oficial (letras D'ALDENT)
            accent: "#007890",       // Azul turquesa clínico oficial (trébol y Clínica Dental)
            secondary: "#9FB7CF",    // Azul acero oficial de identidad @aldent_clinica
            background: "#F8FAFC",   // Fondo limpio clínico
            surface: "#EEF4F9",      // Superficie suave derivada del azul acero D'Aldent
            text: "#103848",         // Texto principal corporativo
            white: "#FFFFFF",        // Blanco puro
            whatsapp: "#25D366"      // Color oficial WhatsApp
        },
        typography: {
            headlines: "'EB Garamond', serif",
            body: "'Poppins', sans-serif"
        }
    },

    // 2. DATOS GENERALES VERIFICADOS
    info: {
        name: "Clínica Dental D'Aldent",
        tagline: "Sucursal Satélite · Santiago de Querétaro",
        logo: "images/logo-horizontal.png",
        logoWhite: "images/logo-horizontal-white.png",
        phone: "(442) 477-3252",
        emergencyPhone: "(442) 279-9590",
        whatsapp: "524424773252",
        email: "contacto@aldentqueretaro.mx",
        address: "Cerro de las Flores #137-A, Col. Ex Hacienda Santana / Satélite, C.P. 76116, Santiago de Querétaro, Qro.",
        whatsappMessage: "Hola Clínica Dental D'Aldent (Sucursal Satélite), me gustaría agendar una cita de valoración."
    },

    // 3. NAVEGACIÓN
    nav: {
        links: [
            { text: "Inicio", href: "#hero" },
            { text: "Nosotros", href: "#nosotros" },
            { text: "Tratamientos", href: "#servicios" },
            { text: "Instalaciones", href: "#galeria" },
            { text: "Especialistas", href: "#doctores" },
            { text: "Testimonios", href: "#testimonios" },
            { text: "Contacto", href: "#contacto" }
        ],
        ctaText: "Agendar Cita"
    },

    // 4. SECCIÓN HERO (Fotos reales de Clínica Dental D'Aldent)
    hero: {
        topLabel: "CLÍNICA MULTIDISCIPLINARIA · SUCURSAL SATÉLITE & TILACO, QUERÉTARO",
        headline: {
            part1: "Especialistas en",
            italic: "Sonrisas",
            part2: ",<br>para Toda tu Familia."
        },
        carouselDescriptions: [
            "Ortodoncia, odontopediatría D'Aldent Kids, implantes, endodoncia, cirugía maxilofacial y estética dental bajo un mismo techo en Querétaro.",
            "Más allá de los dientes, están las personas: atención cálida, sin dolor y con presupuesto claro desde tu primera cita de valoración.",
            "Horarios amplios de lunes a viernes hasta las 8:00 p.m., sábados hasta las 2:00 p.m. y atención a urgencias dentales."
        ],
        buttons: {
            primary: "Agendar por WhatsApp",
            secondary: "Llamar (442) 477-3252"
        },
        carouselImages: [
            "images/real/tratamiento-fotocurado.jpg",
            "images/real/tratamiento-consulta.jpg",
            "images/real/tratamiento-especialista.jpg",
            "images/real/fachada-satelite.jpg"
        ],
        floatingTag: "Todas las Especialidades"
    },

    // 5. SECCIÓN NOSOTROS (01)
    about: {
        label: "Sobre Nosotros",
        number: "(01)",
        headline: {
            part1: "Más allá de los dientes, cuidamos a las",
            italic1: "personas",
            part2: ". Todas las especialidades en un",
            italic2: "solo lugar",
            part3: " en Querétaro."
        },
        image: "images/real/doctora-paulina.jpg",
        stats: [
            { number: "8+", label: "Especialidades Dentales" },
            { number: "4", label: "Especialistas Certificados" },
            { number: "4.9⭐", label: "Pacientes Satisfechos" }
        ]
    },

    // 6. SECCIÓN SERVICIOS / CATÁLOGO REAL EN MXN CON FOTOS REALES (02)
    services: {
        label: "Tratamientos y Precios",
        number: "(02)",
        list: [
            {
                id: "01",
                title: "Limpieza Dental Ultrasónica + Valoración",
                subtitle: "Odontología General · 45 min · Sin dolor",
                priceLabel: "$850 MXN",
                badge: "Más Solicitado",
                image: "images/real/tratamiento-consulta.jpg",
                description: "Eliminación de sarro con ultrasonido, pulido profesional y diagnóstico completo para prevenir caries y gingivitis desde tu primera cita."
            },
            {
                id: "02",
                title: "Ortodoncia y Ortopedia Maxilar",
                subtitle: "Brackets metálicos, estéticos o alineadores · 18-24 meses",
                priceLabel: "Desde $1,200 MXN / mes",
                badge: "Plan Mensual",
                image: "images/real/tratamiento-especialista.jpg",
                description: "Corrige la alineación dental y la mordida en niños, jóvenes y adultos con planes mensuales accesibles y seguimiento personalizado."
            },
            {
                id: "03",
                title: "Odontopediatría D'Aldent Kids",
                subtitle: "Atención Infantil · 40 min · Experiencia amigable",
                priceLabel: "Desde $750 MXN",
                badge: "Especialidad Kids",
                image: "images/real/tratamiento-kids-sillon.jpg",
                description: "Atención dental cálida, divertida y sin miedo diseñada especialmente para niños en nuestra área D'Aldent Kids."
            },
            {
                id: "04",
                title: "Implantes Dentales y Rehabilitación",
                subtitle: "Implantología · Titanio biocompatible · Prótesis fijas",
                priceLabel: "Desde $16,500 MXN",
                badge: "Garantía Clínica",
                image: "images/real/tratamiento-implantes-placas.jpg",
                description: "Reemplazo dental fijo y placas de alta durabilidad para volver a comer, hablar y sonreír con total confianza."
            },
            {
                id: "05",
                title: "Diseño de Sonrisa, Resinas y Carillas",
                subtitle: "Estética Dental · Restauración natural · Mínimamente invasivo",
                priceLabel: "Desde $4,800 MXN / pieza",
                badge: "Estética Premium",
                image: "images/real/tratamiento-fotocurado.jpg",
                description: "Restaurar tu pieza dental siempre será mejor que perderla. Carillas y resinas de alta estética diseñadas a la armonía de tu rostro."
            },
            {
                id: "06",
                title: "Blanqueamiento Dental LED Profesional",
                subtitle: "Estética Dental · 60 min · Baja sensibilidad",
                priceLabel: "$3,200 MXN",
                badge: "Resultados en 1 Cita",
                image: "images/real/tratamiento-fotocurado.jpg",
                description: "Aclara varios tonos en una sola sesión en clínica de forma segura, protegiendo tu esmalte con resultados visibles inmediatos."
            },
            {
                id: "07",
                title: "Endodoncia (Tratamiento de Conductos)",
                subtitle: "Endodoncia · 60 a 90 min · Anestesia indolora",
                priceLabel: "Desde $3,500 MXN",
                badge: "Salva tu Diente",
                image: "images/real/tratamiento-especialista.jpg",
                description: "Alivio inmediato del dolor dental salvando tu pieza natural con técnicas modernas y especialistas certificados en endodoncia."
            },
            {
                id: "08",
                title: "Cirugía Oral y Muelas del Juicio",
                subtitle: "Cirugía Maxilofacial · 45 a 60 min · Sedación disponible",
                priceLabel: "Desde $2,400 MXN",
                badge: "Cirujano Certificado",
                image: "images/real/tratamiento-cirugia.jpg",
                description: "Extracción segura de terceros molares y cirugía oral realizada por especialista maxilofacial para una recuperación rápida y sin complicaciones."
            }
        ]
    },

    // 7. SECCIÓN GALERÍA (Fotos Reales de D'Aldent)
    gallery: [
        { src: "images/real/tratamiento-fotocurado.jpg", alt: "Tratamiento con lámpara LED en Clínica Dental D'Aldent" },
        { src: "images/real/tratamiento-kids-atencion.jpg", alt: "Odontopediatría D'Aldent Kids" },
        { src: "images/real/tratamiento-cirugia.jpg", alt: "Cirugía oral especializada D'Aldent" },
        { src: "images/real/instalaciones-kids.jpg", alt: "Área infantil D'Aldent Kids Querétaro" },
        { src: "images/real/tratamiento-consulta.jpg", alt: "Consultorio odontológico D'Aldent Satélite" },
        { src: "images/real/fachada-satelite.jpg", alt: "Fachada Clínica Dental D'Aldent Sucursal Satélite" }
    ],

    // 8. SECCIÓN EQUIPO MÉDICO REAL (Retratos Reales de D'Aldent)
    doctors: {
        heading: "Nuestro Equipo de Especialistas",
        list: [
            {
                name: "Dra. Paulina Pérez Herrera",
                specialty: "Cirujano Dentista — Odontología Integral",
                image: "images/real/doctora-paulina.jpg",
                socials: {
                    instagram: "https://www.instagram.com/aldent_clinica/",
                    facebook: "https://www.facebook.com/aldentqro/"
                },
                details: "Cirujano Dentista enfocada en diagnóstico integral, odontología preventiva y planes de tratamiento claros para pacientes de todas las edades en Querétaro."
            },
            {
                name: "Dra. Erika Medina",
                specialty: "Odontología Estética y Restauradora",
                image: "images/real/doctora-erika.jpg",
                socials: {
                    instagram: "https://www.instagram.com/aldent_clinica/",
                    facebook: "https://www.facebook.com/aldentqro/"
                },
                details: "Especialista en rehabilitación estética, diseño de sonrisa, carillas y blanqueamiento profesional con enfoque conservador y resultados naturales."
            },
            {
                name: "Dra. Abilene Monserrat Sabala",
                specialty: "Odontopediatría — D'Aldent Kids",
                image: "images/real/doctora-abilene-kids.jpg",
                socials: {
                    instagram: "https://www.instagram.com/daldentkids_clinic/",
                    facebook: "https://www.facebook.com/aldentqro/"
                },
                details: "Dedicada al cuidado dental infantil con un trato paciente, cálido y lúdico para que los niños disfruten sus consultas sin miedo al dentista."
            },
            {
                name: "Dr. Isacc Paulino Rincón",
                specialty: "Cirugía Oral, Endodoncia e Implantes",
                image: "images/real/doctor-isacc.jpg",
                socials: {
                    instagram: "https://www.instagram.com/aldent_clinica/",
                    facebook: "https://www.facebook.com/aldentqro/"
                },
                details: "Especialista en tratamientos de conductos, extracción de muelas del juicio e implantología dental de titanio con protocolos mínimamente invasivos."
            }
        ]
    },

    // 9. TESTIMONIOS (04)
    reviews: {
        label: "Testimonios",
        number: "(04)",
        list: [
            {
                name: "Mariana Castillo",
                time: "Paciente Verificada — Satélite, Qro.",
                color: "#007890",
                text: "Llevé a mi hijo a odontopediatría y quedé encantada con la paciencia y el cariño de la doctora. Salió feliz y sin nada de miedo al dentista.",
                rating: 5
            },
            {
                name: "Ing. Roberto Mendoza",
                time: "Paciente Verificado — Ex Hacienda Santana",
                color: "#103848",
                text: "Me hicieron una endodoncia de urgencia y desde el inicio me explicaron todo el procedimiento paso a paso. Cero dolor y excelente trato profesional.",
                rating: 5
            },
            {
                name: "Lic. Fernanda Morales",
                time: "Paciente Verificada — Santiago de Querétaro",
                color: "#007890",
                text: "Llevo mi tratamiento de ortodoncia en la sucursal Satélite y los resultados han sido increíbles. Muy cómodo que tengan horario hasta las 8 de la noche.",
                rating: 5
            },
            {
                name: "Carlos Eduardo Vega",
                time: "Paciente Verificado — Querétaro",
                color: "#103848",
                text: "Excelente clínica familiar. Aquí nos atendemos mi esposa, mis hijos y yo porque cuentan con todos los especialistas en el mismo lugar.",
                rating: 5
            }
        ]
    },

    // 10. PREGUNTAS FRECUENTES
    faq: {
        heading: "Preguntas Frecuentes",
        questions: [
            {
                q: "¿Dónde está ubicada Clínica Dental D'Aldent Sucursal Satélite?",
                a: "Estamos en Cerro de las Flores #137-A, Col. Ex Hacienda Santana / Satélite, C.P. 76116, Santiago de Querétaro, Qro., con fácil acceso y estacionamiento en la zona. También contamos con Sucursal Tilaco."
            },
            {
                q: "¿Cuál es su horario de atención y atienden urgencias dentales?",
                a: "Atendemos de Lunes a Viernes de 10:00 a.m. a 8:00 p.m. y Sábados de 10:00 a.m. a 2:00 p.m. Para urgencias dentales también contamos con línea directa al (442) 279-9590."
            },
            {
                q: "¿Atienden niños pequeños en odontopediatría?",
                a: "Sí, contamos con nuestra área D'Aldent Kids y especialista en odontopediatría enfocada en ofrecer consultas cálidas, preventivas y libres de estrés para niños."
            },
            {
                q: "¿Ofrecen planes de pago mensuales para ortodoncia?",
                a: "Sí, nuestros tratamientos de ortodoncia y ortopedia maxilar cuentan con planes mensuales desde $1,200 MXN al mes y presupuesto claro desde la primera cita de valoración."
            },
            {
                q: "¿Cuánto dura una limpieza dental ultrasónica con valoración?",
                a: "La cita dura aproximadamente 45 minutos, es indolora e incluye eliminación de sarro con ultrasonido, pulido profesional y diagnóstico completo por $850 MXN."
            }
        ]
    },

    // 11. FORMULARIO, SUCURSALES Y CONTACTO
    contact: {
        heading: "Agenda Tu Cita Online.",
        labels: {
            name: "Tu Nombre Completo",
            email: "Correo Electrónico o Teléfono",
            branch: "Seleccionar Sucursal",
            service: "Seleccionar Tratamiento",
            date: "Fecha Preferida",
            submit: "Confirmar por WhatsApp →"
        },
        branches: [
            {
                id: "satelite",
                shortName: "Sucursal Satélite",
                name: "Sucursal Satélite · Santiago de Querétaro",
                address: "Cerro de las Flores #137-A, Col. Ex Hacienda Santana / Satélite, C.P. 76116, Santiago de Querétaro, Qro.",
                phone: "(442) 477-3252",
                whatsapp: "524424773252",
                mapIframeSrc: "https://www.google.com/maps?q=Cerro+de+las+Flores+137+Satelite+Santiago+de+Queretaro+Qro&output=embed",
                facebook: "https://www.facebook.com/aldentqro/"
            },
            {
                id: "tilaco",
                shortName: "Sucursal Tilaco",
                name: "Sucursal Tilaco · Querétaro",
                address: "Aldent Tilaco, Centro, Tilaco, Landa de Matamoros, Querétaro, Qro.",
                phone: "(442) 495-8005",
                whatsapp: "524424958005",
                mapIframeSrc: "https://www.google.com/maps?q=Tilaco+Landa+de+Matamoros+Queretaro&output=embed",
                facebook: "https://www.facebook.com/p/Aldent-Tilaco-61555560426772/"
            }
        ],
        addressText: "Cerro de las Flores #137-A, Col. Ex Hacienda Santana / Satélite, C.P. 76116, Santiago de Querétaro, Qro.",
        mapIframeSrc: "https://www.google.com/maps?q=Cerro+de+las+Flores+137+Satelite+Santiago+de+Queretaro+Qro&output=embed"
    },

    // 12. FOOTER
    footer: {
        desc: "Clínica dental multidisciplinaria en Querétaro (Sucursal Satélite y Sucursal Tilaco). Ortodoncia, D'Aldent Kids, implantes, endodoncia, cirugía maxilofacial y estética dental para toda la familia.",
        hours: {
            week: "Lunes a Viernes: 10:00 AM - 8:00 PM",
            sat: "Sábados: 10:00 AM - 2:00 PM",
            sun: "Urgencias: (442) 279-9590"
        },
        copyright: "© 2026 Clínica Dental D'Aldent · Querétaro. Todos los derechos reservados."
    }
};

window.clinicConfig = clinicConfig;
