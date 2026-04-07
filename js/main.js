// Funciones JavaScript para la Sparkpage de Seguridad APIs

// Navegación suave
document.addEventListener('DOMContentLoaded', function() {
    // Mobile menu toggle
    const mobileMenuBtn = document.getElementById('mobile-menu-btn');
    const mobileMenu = document.getElementById('mobile-menu');
    
    if (mobileMenuBtn && mobileMenu) {
        mobileMenuBtn.addEventListener('click', function() {
            mobileMenu.classList.toggle('hidden');
        });
    }

    // Smooth scrolling for navigation links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
                // Close mobile menu if open
                mobileMenu.classList.add('hidden');
            }
        });
    });

    // Update navigation active state on scroll
    window.addEventListener('scroll', updateActiveNavigation);
    updateActiveNavigation();
});

function scrollToSection(sectionId) {
    const element = document.getElementById(sectionId);
    if (element) {
        element.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
        });
    }
}

function updateActiveNavigation() {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link');
    
    let currentSection = '';
    sections.forEach(section => {
        const sectionTop = section.offsetTop - 100;
        const sectionHeight = section.offsetHeight;
        if (window.scrollY >= sectionTop && window.scrollY < sectionTop + sectionHeight) {
            currentSection = section.getAttribute('id');
        }
    });

    navLinks.forEach(link => {
        link.classList.remove('text-red-500');
        if (link.getAttribute('href') === `#${currentSection}`) {
            link.classList.add('text-red-500');
        }
    });
}

// Funciones del simulador de ataque BOLA
function simulateValidRequest() {
    const resultDiv = document.getElementById('attack-result');
    resultDiv.className = 'mt-8 p-4 rounded result-box';
    resultDiv.innerHTML = `
        <h4 class="text-lg font-semibold text-green-400 mb-2">
            <i class="fas fa-check-circle mr-2"></i>Request Válida - Respuesta 200 OK
        </h4>
        <div class="bg-black p-3 rounded text-green-400 font-mono text-sm">
            <div>{
            <div class="ml-4">"vehicle_id": "123",</div>
            <div class="ml-4">"owner": "user@example.com",</div>
            <div class="ml-4">"model": "Toyota Camry",</div>
            <div class="ml-4">"year": 2022,</div>
            <div class="ml-4">"vin": "1HGBH41JXMN109186"</div>
            <div>}</div>
        </div>
        <p class="text-gray-300 text-sm mt-3">
            El usuario autenticado accede a sus propios datos de forma legítima.
        </p>
    `;
    resultDiv.classList.remove('hidden');
}

function simulateBOLAAttack() {
    const resultDiv = document.getElementById('attack-result');
    resultDiv.className = 'mt-8 p-4 rounded result-box error';
    resultDiv.innerHTML = `
        <h4 class="text-lg font-semibold text-red-400 mb-2">
            <i class="fas fa-exclamation-triangle mr-2"></i>Ataque BOLA Exitoso - Respuesta 200 OK
        </h4>
        <div class="bg-black p-3 rounded text-red-400 font-mono text-sm">
            <div>{
            <div class="ml-4">"vehicle_id": "456",</div>
            <div class="ml-4">"owner": "victima@vulnerable.com",</div>
            <div class="ml-4">"model": "Honda Civic",</div>
            <div class="ml-4">"year": 2023,</div>
            <div class="ml-4">"vin": "2HGFC2F55KH123456",</div>
            <div class="ml-4">"credit_card": "****-****-****-1234"</div>
            <div>}</div>
        </div>
        <p class="text-gray-300 text-sm mt-3">
            <strong class="text-red-400">¡VULNERABILIDAD!</strong> El atacante accede a datos de otros usuarios 
                            sin validación de propiedad. La API responde con información sensible del vehículo 456.
        </p>
    `;
    resultDiv.classList.remove('hidden');
}

// Funciones del laboratorio BOLA
function showStepDetails(step) {
    const steps = {
        1: {
            title: 'Configuración de Burp Suite Proxy',
            content: `
                <h5 class="text-lg font-semibold text-blue-400 mb-3">Pasos detallados:</h5>
                <ol class="list-decimal list-inside space-y-2 text-gray-300 text-sm">
                    <li>Abrir Burp Suite Community Edition</li>
                    <li>Ir a Proxy → Options → Proxy listeners</li>
                    <li>Asegurar que esté en 127.0.0.1:8080</li>
                    <li>En el navegador, instalar el certificado CA de Burp</li>
                    <li>Configurar proxy del navegador: 127.0.0.1:8080</li>
                    <li>Habilitar "Intercept is on" en Proxy → Intercept</li>
                </ol>
            `
        },
        2: {
            title: 'Interceptar el Token JWT',
            content: `
                <h5 class="text-lg font-semibold text-yellow-400 mb-3">Captura del token:</h5>
                <div class="bg-black p-3 rounded text-yellow-400 font-mono text-sm mb-3">
                    <div>POST /api/login</div>
                    <div>Content-Type: application/json</div>
                    <div>{"email": "user@test.com", "password": "pass123"}</div>
                </div>
                <p class="text-gray-300 text-sm mb-3">El token JWT aparecerá en la respuesta:</p>
                <div class="bg-black p-3 rounded text-green-400 font-mono text-xs">
                    {"token": "eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9..."}
                </div>
            `
        },
        3: {
            title: 'Modificar el Request para BOLA',
            content: `
                <h5 class="text-lg font-semibold text-red-400 mb-3">Manipulación del request:</h5>
                <p class="text-gray-300 text-sm mb-3">Una vez interceptado el request:</p>
                <ol class="list-decimal list-inside space-y-2 text-gray-300 text-sm">
                    <li>Cambiar el ID del objeto en la URL o body</li>
                    <li>Forward el request modificado</li>
                    <li>Observar la respuesta del servidor</li>
                    <li>Si obtienes datos ajenos → ¡VULNERABILIDAD BOLA!</li>
                </ol>
                <div class="bg-red-900 bg-opacity-30 p-3 rounded border border-red-500 mt-3">
                    <div class="text-red-400 font-semibold text-sm">Ejemplo de cambio:</div>
                    <div class="text-red-400 font-mono text-xs">GET /api/vehicles/123 → GET /api/vehicles/456</div>
                </div>
            `
        }
    };

    const stepData = steps[step];
    if (stepData) {
        alert(stepData.title + '\n\n' + stepData.content.replace(/<[^>]*>/g, '').replace(/\s+/g, ' ').trim());
    }
}

// Funciones del simulador BOLA interactivo
function executeBOLASimulation() {
    const originalId = document.getElementById('original-user-id').value;
    const modifiedId = document.getElementById('modified-user-id').value;
    const resultDiv = document.getElementById('bola-result');
    
    // Update display values
    document.getElementById('req-user-id').textContent = originalId;
    document.getElementById('mod-user-id').textContent = modifiedId;
    
    // Simulate attack
    resultDiv.className = 'mt-8 p-6 bg-gray-800 rounded border border-red-500';
    resultDiv.innerHTML = `
        <h4 class="text-xl font-bold text-red-400 mb-4">
            <i class="fas fa-bug mr-2"></i>Resultado del Ataque BOLA
        </h4>
        <div class="grid md:grid-cols-2 gap-6">
            <div>
                <h5 class="text-lg font-semibold text-green-400 mb-2">Request Original</h5>
                <div class="bg-black p-3 rounded text-green-400 font-mono text-sm">
                    <div>GET /api/vehicles/${originalId}</div>
                    <div>Authorization: Bearer eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9...</div>
                </div>
                <div class="mt-3 p-3 bg-green-900 bg-opacity-30 rounded border border-green-500">
                    <div class="text-green-400 font-semibold">Respuesta 200 OK</div>
                    <div class="text-gray-300 text-sm">Datos del usuario legítimo</div>
                </div>
            </div>
            <div>
                <h5 class="text-lg font-semibold text-red-400 mb-2">Request Modificado</h5>
                <div class="bg-black p-3 rounded text-red-400 font-mono text-sm">
                    <div>GET /api/vehicles/${modifiedId}</div>
                    <div>Authorization: Bearer eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9...</div>
                </div>
                <div class="mt-3 p-3 bg-red-900 bg-opacity-30 rounded border border-red-500">
                    <div class="text-red-400 font-semibold">Respuesta 200 OK - ¡VULNERABLE!</div>
                    <div class="text-gray-300 text-sm">Acceso a datos de otro usuario sin validación</div>
                </div>
            </div>
        </div>
        <div class="mt-6 p-4 bg-red-900 bg-opacity-30 rounded border border-red-500">
            <h6 class="font-semibold text-red-400 mb-2">Impacto del Ataque:</h6>
            <ul class="text-gray-300 text-sm space-y-1">
                <li>• Acceso a información sensible de otros usuarios</li>
                <li>• Posible modificación de datos ajenos</li>
                <li>• Violación de la privacidad y confidencialidad</li>
                <li>• Riesgo de robo de identidad y fraude</li>
            </ul>
        </div>
    `;
    resultDiv.classList.remove('hidden');
}

// Funciones de clasificación BOLA vs BFLA
function classifyAttack(attackNumber, type) {
    const results = {
        1: {
            correct: 'BFLA',
            explanation: `
                <div class="p-4 bg-orange-900 bg-opacity-30 rounded border border-orange-500">
                    <h6 class="font-semibold text-orange-400 mb-2">
                        <i class="fas fa-gavel mr-2"></i>¡Correcto! Es un BFLA (Broken Function Level Authorization)
                    </h6>
                    <p class="text-gray-300 text-sm">
                        El atacante está intentando acceder a una función de administrador (panel de administración) 
                        sin tener el rol adecuado. Esto es BFLA porque ataca el nivel de funciones/permisos, 
                        no la propiedad de objetos específicos.
                    </p>
                </div>
            `
        },
        2: {
            correct: 'BOLA',
            explanation: `
                <div class="p-4 bg-red-900 bg-opacity-30 rounded border border-red-500">
                    <h6 class="font-semibold text-red-400 mb-2">
                        <i class="fas fa-user-secret mr-2"></i>¡Correcto! Es un BOLA (Broken Object Level Authorization)
                    </h6>
                    <p class="text-gray-300 text-sm">
                        El atacante está accediendo a facturas de otros clientes cambiando el ID en la URL. 
                        Esto es BOLA porque está accediendo a objetos que pertenecen a otros usuarios, 
                        aprovechando la falta de validación de propiedad.
                    </p>
                </div>
            `
        },
        3: {
            correct: 'BFLA',
            explanation: `
                <div class="p-4 bg-orange-900 bg-opacity-30 rounded border border-orange-500">
                    <h6 class="font-semibold text-orange-400 mb-2">
                        <i class="fas fa-gavel mr-2"></i>¡Correcto! Es un BFLA (Broken Function Level Authorization)
                    </h6>
                    <p class="text-gray-300 text-sm">
                        El empleado está intentando ejecutar funciones de administrador sin tener el rol adecuado. 
                        Esto es BFLA porque ataca el nivel de funciones/permisos, no la propiedad de objetos específicos.
                    </p>
                </div>
            `
        }
    };

    const result = results[attackNumber];
    const resultDiv = document.getElementById(`attack-${attackNumber}-result`);
    
    if (type === result.correct) {
        resultDiv.innerHTML = result.explanation;
    } else {
        resultDiv.innerHTML = `
            <div class="p-4 bg-yellow-900 bg-opacity-30 rounded border border-yellow-500">
                <h6 class="font-semibold text-yellow-400 mb-2">
                    <i class="fas fa-times-circle mr-2"></i>Incorrecto
                </h6>
                <p class="text-gray-300 text-sm mb-2">
                    Este ataque es <strong class="text-${result.correct === 'BOLA' ? 'red' : 'orange'}-400">${result.correct}</strong>, no ${type}.
                </p>
                <p class="text-gray-300 text-sm">
                    ${result.correct === 'BOLA' ? 
                        'BOLA ataca la propiedad de objetos (acceder a datos de otros usuarios).' : 
                        'BFLA ataca el nivel de funciones (ejecutar acciones no autorizadas).'
                    }
                </p>
            </div>
        `;
    }
    resultDiv.classList.remove('hidden');
}

// Funciones del simulador mTLS
function simulateOldFlow() {
    const resultDiv = document.getElementById('mtls-result');
    resultDiv.className = 'mt-8 p-6 bg-gray-800 rounded border border-red-500';
    resultDiv.innerHTML = `
        <h4 class="text-xl font-bold text-red-400 mb-4">
            <i class="fas fa-unlock mr-2"></i>Flujo Antiguo: Confianza Implícita
        </h4>
        <div class="bg-black p-4 rounded text-red-400 font-mono text-sm mb-4">
            <div>Service_A → Service_B</div>
            <div>Headers: { 'X-Service-Name': 'Service_A' }</div>
            <div>Service_B: "Confío en Service_A"</div>
        </div>
        <div class="bg-red-900 bg-opacity-30 p-4 rounded border border-red-500">
            <h5 class="font-semibold text-red-400 mb-2">Vulnerabilidades:</h5>
            <ul class="text-gray-300 text-sm space-y-1">
                <li>• Service_B no valida la identidad de Service_A</li>
                <li>• Cualquier servicio puede suplantar a otro</li>
                <li>• No hay validación de permisos entre servicios</li>
                <li>• Posible escalamiento de privilegios lateral</li>
            </ul>
        </div>
        <div class="mt-4 text-yellow-400 text-sm">
            <i class="fas fa-exclamation-triangle mr-1"></i>
            Si un servicio se compromete, todos los demás están en riesgo.
        </div>
    `;
    resultDiv.classList.remove('hidden');
}

function simulateNewFlow() {
    const resultDiv = document.getElementById('mtls-result');
    resultDiv.className = 'mt-8 p-6 bg-gray-800 rounded border border-green-500';
    resultDiv.innerHTML = `
        <h4 class="text-xl font-bold text-green-400 mb-4">
            <i class="fas fa-shield-alt mr-2"></i>Flujo Zero Trust: mTLS + Validación
        </h4>
        <div class="bg-black p-4 rounded text-green-400 font-mono text-sm mb-4">
            <div>Service_A → [mTLS + Scope] → Service_B</div>
            <div>Certificate: CN=Service_A, O=MyOrg</div>
            <div>JWT: {"service": "Service_A", "scopes": ["read", "write"]}</div>
            <div>Service_B: "Valido identidad y permisos"</div>
        </div>
        <div class="bg-green-900 bg-opacity-30 p-4 rounded border border-green-500">
            <h5 class="font-semibold text-green-400 mb-2">Beneficios de Seguridad:</h5>
            <ul class="text-gray-300 text-sm space-y-1">
                <li>• Autenticación mutua entre servicios (mTLS)</li>
                <li>• Validación de scopes en cada request</li>
                <li>• Principio de menor privilegio</li>
                <li>• Auditoría completa de accesos service-to-service</li>
            </ul>
        </div>
        <div class="mt-4 text-green-400 text-sm">
            <i class="fas fa-check-circle mr-1"></i>
            Cada servicio valida: "¿Quién eres? ¿Qué puedes hacer? ¿Por qué debo confiar?"
        </div>
    `;
    resultDiv.classList.remove('hidden');
}

// Funciones del análisis de caso
function analyzeCase(failureType) {
    const analysis = {
        visibilidad: {
            title: 'Falta de Visibilidad',
            icon: 'fa-eye',
            color: 'blue',
            analysis: `
                <h6 class="font-semibold text-blue-400 mb-3">Análisis de Visibilidad:</h6>
                <p class="text-gray-300 text-sm mb-4">
                    La falta de visibilidad fue un factor crítico. El ataque duró 3 días sin ser detectado porque:
                </p>
                <ul class="text-gray-300 text-sm space-y-2 mb-4">
                    <li>• <strong class="text-blue-400">Sin logs centralizados:</strong> Los logs estaban dispersos en cada servicio</li>
                    <li>• <strong class="text-blue-400">Sin monitoreo de anomalías:</strong> No había detección de patrones sospechosos</li>
                    <li>• <strong class="text-blue-400">Alertas mal configuradas:</strong> Los umbrales estaban muy altos</li>
                    <li>• <strong class="text-blue-400">Sin correlación de eventos:</strong> Cada request parecía aislado</li>
                </ul>
                <div class="bg-blue-900 bg-opacity-30 p-3 rounded border border-blue-500">
                    <div class="text-blue-400 font-semibold text-sm">Lección:</div>
                    <div class="text-gray-300 text-sm">La visibilidad es la base de la seguridad. Sin ella, ni siquiera sabes que estás siendo atacado.</div>
                </div>
            `
        },
        gobierno: {
            title: 'Falta de Gobierno',
            icon: 'fa-gavel',
            color: 'yellow',
            analysis: `
                <h6 class="font-semibold text-yellow-400 mb-3">Análisis de Gobierno:</h6>
                <p class="text-gray-300 text-sm mb-4">
                    La falta de gobierno permitió que el atacante tuviera acceso excesivo:
                </p>
                <ul class="text-gray-300 text-sm space-y-2 mb-4">
                    <li>• <strong class="text-yellow-400">Sin RBAC adecuado:</strong> Usuarios normales podían acceder a funciones admin</li>
                    <li>• <strong class="text-yellow-400">Sin principio de menor privilegio:</strong> Permisos excesivos por defecto</li>
                    <li>• <strong class="text-yellow-400">Sin revisiones de seguridad:</strong> El código se desplegaba sin review</li>
                    <li>• <strong class="text-yellow-400">Sin políticas de acceso claras:</strong> Nadie sabía quién podía acceder a qué</li>
                </ul>
                <div class="bg-yellow-900 bg-opacity-30 p-3 rounded border border-yellow-500">
                    <div class="text-yellow-400 font-semibold text-sm">Lección:</div>
                    <div class="text-gray-300 text-sm">El gobierno define quién puede hacer qué. Sin él, el caos reina.</div>
                </div>
            `
        },
        autenticacion: {
            title: 'Autenticación Débil',
            icon: 'fa-key',
            color: 'red',
            analysis: `
                <h6 class="font-semibold text-red-400 mb-3">Análisis de Autenticación:</h6>
                <p class="text-gray-300 text-sm mb-4">
                    La autenticación débil fue la puerta de entrada para el atacante:
                </p>
                <ul class="text-gray-300 text-sm space-y-2 mb-4">
                    <li>• <strong class="text-red-400">JWT sin firmado fuerte:</strong> Se usó HS256 en lugar de RS256</li>
                    <li>• <strong class="text-red-400">Sin validación de objeto:</strong> No se verificaba la propiedad</li>
                    <li>• <strong class="text-red-400">Sin rate limiting:</strong> El atacante pudo hacer miles de requests</li>
                    <li>• <strong class="text-red-400">Tokens con vida útil larga:</strong> No expiraban pronto</li>
                </ul>
                <div class="bg-red-900 bg-opacity-30 p-3 rounded border border-red-500">
                    <div class="text-red-400 font-semibold text-sm">Lección:</div>
                    <div class="text-gray-300 text-sm">La autenticación es tu primera línea de defensa. Si falla, todo lo demás también.</div>
                </div>
            `
        }
    };

    const analysisData = analysis[failureType];
    const resultDiv = document.getElementById('case-analysis-result');
    
    resultDiv.innerHTML = `
        <div class="mb-6 p-4 bg-${analysisData.color}-900 bg-opacity-30 rounded border border-${analysisData.color}-500">
            <h5 class="text-lg font-semibold text-${analysisData.color}-400 mb-3">
                <i class="fas ${analysisData.icon} mr-2"></i>${analysisData.title}
            </h5>
            ${analysisData.analysis}
        </div>
        <div class="text-center">
            <button onclick="resetAnalysis()" class="bg-gray-600 hover:bg-gray-700 text-white px-6 py-2 rounded">
                <i class="fas fa-redo mr-2"></i>Analizar otro aspecto
            </button>
        </div>
    `;
    resultDiv.classList.remove('hidden');
}

function resetAnalysis() {
    document.getElementById('case-analysis-result').classList.add('hidden');
}

// Utilidades generales
function showNotification(message, type = 'info') {
    const colors = {
        info: 'blue',
        success: 'green',
        warning: 'yellow',
        error: 'red'
    };
    
    const notification = document.createElement('div');
    notification.className = `fixed top-4 right-4 p-4 bg-${colors[type]}-600 text-white rounded-lg shadow-lg z-50`;
    notification.innerHTML = `
        <div class="flex items-center">
            <i class="fas fa-${type === 'info' ? 'info-circle' : type === 'success' ? 'check-circle' : type === 'warning' ? 'exclamation-triangle' : 'times-circle'} mr-2"></i>
            <span>${message}</span>
        </div>
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.remove();
    }, 3000);
}