let modelLoaded = false;
let modelEntity = null;

function initAR() {
    const scene = document.querySelector('a-scene');
    const marker = document.querySelector('#hiro-marker');
    modelEntity = document.querySelector('#model-entity');

    // Ocultar loading
    const loading = document.getElementById('loading');
    if (loading) loading.style.display = 'none';

    // Escuchar eventos del marcador
    marker.addEventListener('markerFound', () => {
        console.log('Marcador encontrado');
        if (modelLoaded && modelEntity) {
            modelEntity.setAttribute('visible', true);
            // Enviar mensaje a Flutter
            if (window.parent && window.parent.postMessage) {
                window.parent.postMessage('markerFound', '*');
            }
        }
    });

    marker.addEventListener('markerLost', () => {
        console.log('Marcador perdido');
        if (modelEntity) {
            modelEntity.setAttribute('visible', false);
            // Enviar mensaje a Flutter
            if (window.parent && window.parent.postMessage) {
                window.parent.postMessage('markerLost', '*');
            }
        }
    });

    // Cargar el modelo GLTF
    loadModel();
}

function loadModel() {
    if (!modelEntity) return;

    const loader = new THREE.GLTFLoader();

    loader.load(
        'models/tronco.glb',
        (gltf) => {
            console.log('Modelo cargado exitosamente');
            modelLoaded = true;

            // Enviar mensaje a Flutter
            if (window.parent && window.parent.postMessage) {
                window.parent.postMessage('modeloCargado', '*');
            }
        },
        (progress) => {
            console.log('Progreso de carga:', (progress.loaded / progress.total * 100) + '%');
        },
        (error) => {
            console.error('Error al cargar el modelo:', error);
            if (window.parent && window.parent.postMessage) {
                window.parent.postMessage('errorCargaModelo', '*');
            }
        }
    );
}

// Inicializar cuando A-Frame esté listo
document.addEventListener('DOMContentLoaded', () => {
    if (typeof AFRAME !== 'undefined') {
        initAR();
    } else {
        document.addEventListener('aframe-loaded', initAR);
    }
});
