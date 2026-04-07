# Sparkpage: Seguridad en APIs y Zero Trust - Clase 11

## 📋 Descripción General

Esta Sparkpage interactiva educa sobre seguridad en APIs modernas, cubriendo desde la explotación de vulnerabilidades BOLA/BFLA hasta la implementación de arquitecturas Zero Trust. Es una experiencia práctica que lleva al estudiante desde el ataque hasta la defensa.

## 🎯 Objetivos de Aprendizaje

- Comprender la diferencia entre seguridad web tradicional y seguridad de APIs
- Identificar y explotar vulnerabilidades BOLA (Broken Object Level Authorization)
- Distinguir entre ataques BOLA y BFLA (Broken Function Level Authorization)
- Implementar principios Zero Trust en arquitecturas de microservicios
- Analizar casos reales de ataques a APIs y sus lecciones

## 🚀 Características Implementadas

### 1. Escenario crAPI (Completely Ridiculous API)
- **Simulación de microservicios vulnerables**: Vehículos, Usuarios, Mecánicos
- **Demostración de confianza implícita**: Microservicios que confían ciegamente entre sí
- **Simulador interactivo de ataque BOLA**: Botones para ejecutar requests válidos y maliciosos
- **Visualización de arquitectura vulnerable**: Diagrama interactivo mostrando la falta de validaciones

### 2. Laboratorio de Explotación BOLA
- **Guía paso a paso con Burp Suite**: Configuración, interceptación y manipulación
- **Simulador interactivo de laboratorio**: Campos para modificar IDs y tokens
- **Ejecución en tiempo real**: Botones que muestran resultados de ataques
- **Explicación detallada**: Cada paso del proceso de explotación

### 3. Comparación BOLA vs BFLA
- **Tabla comparativa interactiva**: Diferencias clave entre ambos tipos de ataques
- **Herramienta de clasificación**: Juego interactivo para identificar tipos de ataques
- **Ejemplos prácticos**: Casos reales para diferenciar objetos vs funciones
- **Feedback inmediato**: Respuestas visuales sobre clasificaciones correctas/incorrectas

### 4. Misión Zero Trust
- **Simulador mTLS**: Comparación entre flujos antiguos y nuevos
- **Validación de scopes**: Implementación de JWT con permisos granulares
- **Principio "Never Trust, Always Verify"**: Explicación práctica del Zero Trust
- **Arquitectura segura**: Visualización de microservicios con validación mutua

### 5. Análisis de Caso Real (2024)
- **Caso de fintech comprometida**: $2.3M USD en pérdidas, 50K+ usuarios afectados
- **Análisis de causas raíz**: Visibilidad, gobierno y autenticación
- **Actividad interactiva**: El estudiante clasifica el tipo de fallo
- **Lecciones aprendidas**: Mitigaciones y mejores prácticas

## 🛠️ Tecnologías Utilizadas

### Frontend
- **HTML5 semántico**: Estructura accesible y SEO-friendly
- **Tailwind CSS**: Framework de utilidades para diseño responsivo
- **CSS3 moderno**: Animaciones, gradientes y efectos visuales
- **JavaScript ES6+**: Funcionalidad interactiva y simulaciones
- **Font Awesome**: Iconografía profesional
- **Google Fonts**: Tipografía Inter para mejor legibilidad

### Arquitectura
- **Diseño responsivo**: Funciona en desktop, tablet y móvil
- **Navegación suave**: Scroll animado entre secciones
- **Estados de carga**: Simulaciones realistas de procesos
- **Feedback visual**: Respuestas inmediatas a acciones del usuario

## 📊 Funcionalidades Interactivas

### Simuladores
1. **Simulador de ataque BOLA**: Ejecuta requests y observa resultados
2. **Laboratorio BOLA**: Modifica IDs y tokens en tiempo real
3. **Comparador mTLS**: Visualiza diferencias entre arquitecturas
4. **Clasificador de ataques**: Juego para diferenciar BOLA vs BFLA

### Herramientas Educativas
- **Guías paso a paso**: Instrucciones detalladas con Burp Suite
- **Tablas comparativas**: Diferencias visuales entre conceptos
- **Casos de estudio**: Análisis de incidentes reales
- **Cuestionarios interactivos**: Evaluación del conocimiento

## 🎯 Casos de Uso

### Para Estudiantes
- **Aprendizaje autodidacta**: Explorar a su propio ritmo
- **Práctica de conceptos**: Aplicar teoría en simulaciones
- **Preparación de exámenes**: Repasar conceptos clave
- **Portafolio**: Mostrar comprensión de seguridad moderna

### Para Docentes
- **Material de clase**: Presentación interactiva de conceptos
- **Tareas prácticas**: Actividades concretas para estudiantes
- **Evaluación**: Cuestionarios y simulaciones
- **Discusiones**: Casos reales para analizar en clase

## 🔍 Conceptos Clave Cubiertos

### Seguridad de APIs
- **BOLA**: Broken Object Level Authorization
- **BFLA**: Broken Function Level Authorization
- **JWT**: JSON Web Tokens y validación de scopes
- **Rate limiting**: Prevención de abuso

### Arquitectura Zero Trust
- **mTLS**: Mutual TLS para autenticación mutua
- **Principio de menor privilegio**: Acceso mínimo necesario
- **Validación de scopes**: Permisos granulares
- **Auditoría**: Trazabilidad completa

### Herramientas
- **Burp Suite**: Interceptación y manipulación de requests
- **Análisis de vulnerabilidades**: Identificación de vectores de ataque
- **Mitigaciones**: Implementación de controles de seguridad

## 🚀 Próximos Pasos Recomendados

1. **Expandir laboratorios**: Añadir más vectores de ataque (IDOR, XXE, etc.)
2. **Integrar más casos reales**: Incidentes recientes con APIs
3. **Añadir certificaciones**: Preparación para exámenes de seguridad
4. **Comunidad**: Foro para discusión y compartir experiencias
5. **Actualizaciones**: Mantener contenido actualizado con nuevas amenazas

## 📁 Estructura del Proyecto

```
sparkpage-api-security/
├── index.html              # Página principal
├── css/
│   └── style.css          # Estilos personalizados
├── js/
│   └── main.js            # Funcionalidad interactiva
└── README.md              # Documentación completa
```

## 🔗 URLs de Acceso

- **Página Principal**: `index.html`
- **Secciones Directas**:
  - `#scenario` - Escenario crAPI
  - `#bola-lab` - Laboratorio BOLA
  - `#comparison` - Comparación BOLA vs BFLA
  - `#zero-trust` - Misión Zero Trust
  - `#case-study` - Caso Real

## 📈 Métricas de Aprendizaje

Esta Sparkpage incluye:
- ✅ 5 secciones principales educativas
- ✅ 6 simuladores interactivos
- ✅ 3 casos de estudio prácticos
- ✅ 8 conceptos de seguridad clave
- ✅ Múltiples actividades de evaluación

## 🎓 Objetivo Educativo

Al completar esta Sparkpage, los estudiantes serán capaces de:
1. Identificar vulnerabilidades BOLA y BFLA en APIs
2. Explotar estas vulnerabilidades de forma ética
3. Implementar controles de seguridad efectivos
4. Diseñar arquitecturas Zero Trust robustas
5. Analizar y prevenir incidentes de seguridad reales

---

**Nota**: Para desplegar esta Sparkpage y hacerla accesible en línea, por favor ve a la pestaña **Publish** donde puedes publicar el proyecto con un clic.