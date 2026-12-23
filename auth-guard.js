// auth-guard.js
(function () {
    // 1. Ocultar el contenido inmediatamente hasta validar sesión
    document.documentElement.style.visibility = 'hidden';

    const firebaseConfig = {
        apiKey: "AIzaSyAJqzSxoS3hpAHX3Rm6bCXmQIf0mT-prks",
        authDomain: "sabores-de-america.firebaseapp.com",
        projectId: "sabores-de-america",
        storageBucket: "sabores-de-america.firebasestorage.app",
        messagingSenderId: "77933600816",
        appId: "1:77933600816:web:26f4a2da238b1c6928cdf5",
        measurementId: "G-V0K2YTVZL2"
    };

    if (!firebase.apps.length) {
        firebase.initializeApp(firebaseConfig);
    }

    const auth = firebase.auth();
    const paginaActual = encodeURIComponent(window.location.pathname.split('/').pop() || 'index.html');
    const urlLogin = `index.html?next=${paginaActual}`;

    // Respaldo por si Firebase demora demasiado o no responde
    const guardTimer = setTimeout(() => {
        window.location.replace(urlLogin);
    }, 4500);

    auth.onAuthStateChanged((user) => {
        clearTimeout(guardTimer);
        if (!user) {
            window.location.replace(urlLogin);
            return;
        }
        // Usuario válido: mostrar la página
        document.documentElement.style.visibility = 'visible';
    });
})();