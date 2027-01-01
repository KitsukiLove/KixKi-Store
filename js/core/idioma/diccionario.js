/*
  Diccionario español → English de todos los textos de la página, y las tablas de clases, estados y etiquetas que se traducen.
*/

const TRADUCCIONES = {
  "🐑 Hoy te sugiero:": "🐑 Today I suggest:",
  "Tiendas": "Stores",
  "Importante": "Essential",
  "Utilidad": "Utilities",
  "Decoración": "Decor",
  "Música": "Music",
  "Teclados": "Keyboards",
  "Favoritas": "Favorites",
  "Novedades": "New",
  "Nueva": "New",
  "Nueva actualización": "New update",
  "Tiendas.exe": "Stores.exe",
  "Tiendas open source": "Open-source stores",
  "Repositorios": "Repositories",
  "Leer más": "Read more",
  "Tienda de GitHub": "GitHub store",
  "Catálogo libre": "Free catalog",
  "Abrir": "Open",
  "Alternativa a Play": "Play alternative",
  "Descarga": "Download",
  "Alternativas libres": "Free alternatives",
  "Código cerrado": "Closed source",
  "Repositorio": "Repository",
  "Importante.exe": "Essential.exe",
  "¡Importante!": "Essential!",
  "Hace que otras apps funcionen mejor": "Makes other apps work better",
  "Casi como root": "Almost like root",
  "Utilidad.exe": "Utilities.exe",
  "Seguridad, control y personalización": "Security, control and customization",
  "Instalador": "Installer",
  "Compatible con Shizuku": "Works with Shizuku",
  "Mejor con Shizuku: instálalo primero →": "Better with Shizuku: install it first →",
  "Navaja suiza": "Swiss army knife",
  "Cortafuegos": "Firewall",
  "Segundo plano": "Background",
  "Privacidad": "Privacy",
  "Decoración.exe": "Decor.exe",
  "Fondos y widgets para tu pantalla": "Wallpapers and widgets for your screen",
  "Fondo animado": "Live wallpaper",
  "Widgets de fotos": "Photo widgets",
  "Música.exe": "Music.exe",
  "Reproducir y descargar": "Play and download",
  "Reproductor": "Player",
  "De pago": "Paid",
  "Descargas": "Downloads",
  "Sin anuncios": "No ads",
  "Extensión": "Extension",
  "Teclados.exe": "Keyboards.exe",
  "Escribe con más estilo y más privacidad": "Type with more style and privacy",
  "Reemplazo de Gboard": "Gboard replacement",
  "Fuentes de texto": "Text fonts",
  "Buscador de GIFs": "GIF search",
  "Favoritas.exe": "Favorites.exe",
  "Mis favoritas": "My favorites",
  "Las apps que marcaste con ☆": "Apps you marked with ☆",
  "Toca ☆ en una app para guardarla aquí.": "Tap ☆ on an app to save it here.",
  "Novedades.exe": "New.exe",
  "Apps nuevas desde tu última visita": "New apps since your last visit",
  "Copiar lista": "Copy list",
  "Mensajería": "Messaging",
  "Mensajería y correo": "Messaging & email",
  "Mensajería.exe": "Messaging.exe",
  "Mensajería y correo.exe": "Messaging & email.exe",
  "Chats y correo con cifrado y sin rastreo": "Encrypted chats and email without tracking",
  "Sistemas": "Systems",
  "Sistemas.exe": "Systems.exe",
  "Sistemas operativos para tu PC o tu móvil": "Operating systems for your PC or phone",
  "Protege tus datos, tu ubicación y tus enlaces":
    "Protect your data, your location and your links",
  "Navega, lee, descarga y comparte por la red": "Browse, read, download and share online",
  "Notas, tareas, calendario, IA y entrenamientos": "Notes, tasks, calendar, AI and workouts",
  "Optimización": "Optimization",
  "Libera espacio, quita apps que sobran y ahorra batería.":
    "Free up space, remove extra apps and save battery.",
  "Personalizar": "Customize",
  "Para empezar": "Getting started",
  "Para escuchar y descargar tu música.": "To listen to and download your music.",
  "Hecho con cariño por KitsukiLove": "Made with love by KitsukiLove",
  "Hecho con ♥ por KitsukiLove": "Made with ♥ by KitsukiLove",
  "Día / noche": "Day / night",
  "Cerrar todas": "Close all",
  "Ejecutar… (Ctrl+K)": "Run… (Ctrl+K)",
  "Instalar app": "Install app",
  "Salta Vallas": "Fence Jump",
  "Sugerir una app": "Suggest an app",
  "Ábrelo en tu móvil": "Open it on your phone",
  "Apagar": "Shut down",
  "Inicio": "Home",
  "Buscar": "Search",
  "Tema": "Theme",
  "Carpetas": "Folders",
  "Más": "More",
  "Ejecutar": "Run",
  "saltavallas.exe": "fencejump.exe",
  "Toca, espacio o ↑ para saltar": "Tap, space or ↑ to jump",
  "Toca, espacio o ↑ para saltar · ↓ para bajar": "Tap, space or ↑ to jump · ↓ to drop",
  "Contando ovejas…": "Counting sheep…",
  "Una ovejita en una colina bajo el cielo": "A little sheep on a hill under the sky",
  "Cambiar entre modo claro y oscuro": "Switch between light and dark mode",
  "Activar o desactivar los sonidos": "Turn sounds on or off",
  "Buscar una app": "Search for an app",
  "Buscar una app…": "Search for an app…",
  "Escritorio": "Desktop",
  "Cerrar aviso": "Dismiss notice",
  "Categorías": "Categories",
  "Minimizar ventana": "Minimize window",
  "Maximizar ventana": "Maximize window",
  "Guardar en favoritas": "Save to favorites",
  "Restaurar ventana": "Restore window",
  "Restaurar tamaño de la ventana": "Restore window size",
  "Copiar el enlace de la extensión": "Copy the extension link",
  "Menú": "Menu",
  "Cerrar": "Close",
  "Escribe el nombre de una app…": "Type an app name…",
  "Modo PC": "PC mode",
  "Cambiar el fondo": "Change background",
  "Modo móvil": "Mobile mode",
  "Cambiar entre modo móvil y modo PC": "Switch between mobile and PC mode",
  "Kixki OS está durmiendo.": "Kixki OS is asleep.",
  "Toca para despertar.": "Tap to wake up.",
  "Enlace de la extensión copiado ✓": "Extension link copied ✓",
  "No se pudo copiar. Cópialo a mano.": "Couldn't copy. Copy it by hand.",
  "¡Beee! 🐑": "Baaa! 🐑",
  "¡Lluvia de ovejas! 🐑": "Sheep rain! 🐑",
  "Guardada en favoritas ⭐": "Saved to favorites ⭐",
  "Quitada de favoritas": "Removed from favorites",
  "Lista copiada ✓": "List copied ✓",
  "ADVERTENCIA OVINA": "SHEEP WARNING",
  "Has tocado a la oveja 100 veces. Ya está un poco mareada.":
    "You've tapped the sheep 100 times. She's a bit dizzy.",
  "ALERTA NIVEL 2": "LEVEL 2 ALERT",
  "500 toques detectados. La oveja pide un descanso… y una manta.":
    "500 taps detected. The sheep asks for a break… and a blanket.",
  "Es una broma de Kixki, no es un virus real.": "This is a Kixki joke, not a real virus.",
  "Entendido": "Got it",
  "Cerrar todo": "Close all",
  "ERROR 404: ovejas no encontradas": "ERROR 404: sheep not found",
  "Tu pantalla tiene 1000 ovejas": "Your screen has 1000 sheep",
  "Lana detectada en el sistema": "Wool detected in the system",
  "Se acabó el heno": "Out of hay",
  "Beee.exe dejó de funcionar": "Baaa.exe stopped working",
  "Ovejas sospechosas cerca": "Suspicious sheep nearby",
  "Actualiza tu oveja a la v2": "Upgrade your sheep to v2",
  "¿Contamos otra vez?": "Count again?",
  "Esto ya es demasiado… ¿o no? 🐑": "This is getting too much… or is it? 🐑",
  "Pequeña colección de apps para tu Android y tu PC, con guía básica y para qué sirve cada una.":
    "A small collection of apps for your Android and PC, with a basic guide and what each one is for.",
  "En el móvil se recomienda activar «Sitio de escritorio» en el menú de tu navegador para ver la página con más comodidad.":
    "On mobile, we recommend turning on “Desktop site” in your browser menu for a more comfortable view.",
  "Para encontrar, instalar y actualizar apps": "To find, install and update apps",
  "App oficial de GitHub: explora repositorios, lee código, sigue issues y pull requests y recibe notificaciones. Muy útil para encontrar el APK de una app en su sección de Releases.":
    "Official GitHub app: browse repositories, read code, follow issues and pull requests, and get notifications. Very handy for finding an app's APK in its Releases section.",
  "Tienda gratuita y open source con los lanzamientos de GitHub, Codeberg y Forgejo para instalarlos con un toque. Tiene descubrimiento de apps nuevas, gestión de las que instalaste, colecciones, avisos de actualización y 14 idiomas. Antes se llamaba GitHub Store.":
    "Free, open-source store with releases from GitHub, Codeberg and Forgejo, installable with one tap. It has new-app discovery, management of what you installed, collections, update alerts and 14 languages. It used to be called GitHub Store.",
  "Catálogo de apps libres compiladas desde su código fuente. Se actualizan desde la propia app y marca avisos si alguna incluye anuncios o rastreo.":
    "Catalog of free apps built from their source code. They update from within the app, and it flags any that include ads or tracking.",
  "Cliente alternativo de Google Play: descarga apps del catálogo de Play sin iniciar sesión con tu cuenta y sin servicios de Google. Es open source y respeta tu privacidad.":
    "Alternative Google Play client: downloads apps from the Play catalog without signing in with your account and without Google services. It is open source and respects your privacy.",
  "Escanea en tu móvil las apps instaladas, detecta las de código cerrado y te sugiere alternativas libres. Muestra un puntaje de «soberanía» (libres vs. propietarias) y la comunidad puede votar y proponer alternativas. Solo consulta su base de datos cuando encuentra apps propietarias.":
    "Scans the apps installed on your phone, detects the closed-source ones and suggests free alternatives. It shows a “sovereignty” score (free vs. proprietary) and the community can vote and suggest alternatives. It only queries its database when it finds proprietary apps.",
  "Permite que otras apps usen funciones del sistema que normalmente requieren root o ADB, sin rootear ni perder garantía. Con depuración inalámbrica (Android 11+) se activa desde el propio móvil. Este fork añade inicio al arrancar, reinicio automático si se cae y un modo sigiloso.":
    "Lets other apps use system functions that normally require root or ADB, without rooting or losing your warranty. With wireless debugging (Android 11+) it is enabled from the phone itself. This fork adds start on boot, automatic restart if it crashes, and a stealth mode.",
  "Ojo: su desarrollador avisó que pausó el mantenimiento por ahora.":
    "Heads up: its developer said they have paused maintenance for now.",
  "Instala APK, APKS, XAPK y APKM (con sus OBB). Revisa cada archivo con VirusTotal (puedes usar tu propia clave), te deja ver los permisos que pide y, con Shizuku, instala en silencio. Ayuda a evitar malware.":
    "Installs APK, APKS, XAPK and APKM files (with their OBBs). It checks every file with VirusTotal (you can use your own key), lets you see the permissions it asks for and, with Shizuku, installs silently. Helps avoid malware.",
  "Muchas funciones en una sola app: bloqueo de apps, luz nocturna por app, control de la frecuencia de pantalla, congelar apps, automatizaciones y personalización de pantalla, como la isla flotante. Pide permisos profundos y algunas funciones usan Shizuku.":
    "Many features in one app: app lock, per-app night light, screen refresh-rate control, freezing apps, automations and screen customization such as the floating island. It asks for deep permissions and some features use Shizuku.",
  "Te deja quitar el acceso a Wi-Fi o a datos móviles app por app, para cortar conexiones que no necesitas.":
    "Lets you remove Wi-Fi or mobile data access app by app, to cut connections you don't need.",
  "Muestra todas tus apps en una sola pantalla y eliges cuáles pueden correr en segundo plano, para cuidar batería y datos. Funciona con ADB, Shizuku o root; lo configuras una vez y listo, sin «optimizar» cada día.":
    "Shows all your apps on one screen and you choose which can run in the background, to save battery and data. Works with ADB, Shizuku or root; you set it up once and that's it, no daily “optimizing”.",
  "Algunas apps pueden seguir en segundo plano aunque las apagues.":
    "Some apps can keep running in the background even if you turn them off.",
  "Al bloquear el móvil apaga Wi-Fi, Bluetooth, datos, ubicación, NFC y hasta cámara y micrófono (Android 12+); al desbloquear reactiva solo lo que elijas. Tiene modos «solo si no se usa», funciona con Shizuku o root y no envía telemetría.":
    "When you lock the phone it turns off Wi-Fi, Bluetooth, data, location, NFC and even camera and microphone (Android 12+); when you unlock it re-enables only what you choose. It has “only if unused” modes, works with Shizuku or root and sends no telemetry.",
  "Usa un GIF como fondo de pantalla animado. Es ligera, open source y está en F-Droid.":
    "Uses a GIF as an animated wallpaper. It is lightweight, open source and available on F-Droid.",
  "Colección de widgets con estilo Nothing OS (Android 12+): reproductor de música que funciona con la mayoría de reproductores, seguimiento del sol, widget de deportes y, con Shizuku, uso de CPU y temperatura. También deja poner GIFs de tu galería.":
    "Collection of Nothing OS-style widgets (Android 12+): a music player that works with most players, sun tracking, a sports widget and, with Shizuku, CPU usage and temperature. It also lets you use GIFs from your gallery.",
  "Si los widgets no se actualizan, desactiva la optimización de batería para la app.":
    "If widgets do not update, turn off battery optimization for the app.",
  "Convierte imágenes de tu galería en widgets, con bastante personalización de estilo. No funciona con GIFs.":
    "Turns images from your gallery into widgets, with plenty of style customization. It does not work with GIFs.",
  "Reproductor excelente, con ecualizador avanzado y widgets de música variados y muy personalizables. Es de código cerrado, así que su privacidad no se puede auditar, y tras la prueba es de pago.":
    "Excellent player with an advanced equalizer and varied, highly customizable music widgets. It is closed source, so its privacy cannot be audited, and after the trial it is paid.",
  "Open source, sin anuncios ni suscripción. Pega el enlace de una playlist o busca por nombre y descarga en FLAC (sin pérdida), Opus y otros formatos, según lo que ofrezca cada extensión. Las fuentes de música se añaden con extensiones.":
    "Open source, no ads or subscription. Paste a playlist link or search by name and download in FLAC (lossless), Opus and other formats, depending on what each extension offers. Music sources are added with extensions.",
  "Primero: en la pestaña Tienda pega el enlace de «Extensión» y luego instala las extensiones con un toque. Si una canción no se encuentra, activa más proveedores en Ajustes > Extensiones. Úsala solo con contenido que puedas descargar legalmente.":
    "First: in the Store tab paste the “Extension” link, then install the extensions with one tap. If a song is not found, enable more providers in Settings > Extensions. Use it only with content you can legally download.",
  "Teclado open source basado en HeliBoard: temas y distribuciones personalizables, teclado flotante, modo a una mano y portapapeles con historial. Su núcleo es offline; la IA es opcional y envía texto a proveedores externos solo si la activas (hay versiones sin red).":
    "Open-source keyboard based on HeliBoard: customizable themes and layouts, floating keyboard, one-handed mode and a clipboard with history. Its core is offline; AI is optional and sends text to external providers only if you turn it on (there are network-free versions).",
  "Teclado muy básico, pero ofrece distintas fuentes de texto para escribir con estilo, algo que normalmente dan apps de Play Store con rastreadores.":
    "A very basic keyboard, but it offers different text fonts to type with style, something usually provided by Play Store apps with trackers.",
  "Busca y comparte GIFs desde el teclado sin salir de la app. Trae su propio teclado QWERTY para buscar, historial de búsquedas y columnas y vibración ajustables.":
    "Search and share GIFs from the keyboard without leaving the app. It comes with its own QWERTY keyboard for searching, search history, and adjustable columns and vibration.",
  "Ojo: usa la búsqueda de imágenes de Google, así que depende de ese servicio.":
    "Heads up: it uses Google image search, so it depends on that service.",
  "Sin novedades por ahora. Cuando añada apps nuevas, aparecerán aquí.":
    "Nothing new for now. When I add new apps, they will appear here.",
  "Listas para instalar varias apps de una vez": "Ready-made lists to install several apps at once",
  "Menos rastreo y más control sobre lo que sale de tu móvil.":
    "Less tracking and more control over what leaves your phone.",
  "Widgets, fondos y teclado para dejar el móvil a tu gusto.":
    "Widgets, wallpapers and a keyboard to set your phone up your way.",
  "Lo mínimo para instalar y actualizar apps sin Play Store.":
    "The bare minimum to install and update apps without the Play Store.",
  "Kixki Store · Revisa siempre la fuente de cada app antes de instalarla.":
    "Kixki Store · Always check each app's source before installing it.",
  "Emulación.exe": "Emulation.exe",
  "Emulación": "Emulation",
  "Juega tus clásicos y más en el móvil": "Play your classics and more on your phone",
  "Privacidad.exe": "Privacy.exe",
  "Protege tus datos, llamadas y contraseñas": "Protect your data, calls and passwords",
  "Créditos": "Credits",
  "Nintendo DS": "Nintendo DS",
  "Emulador de Nintendo DS pensado para consolas portátiles y dispositivos de doble pantalla con botones físicos. Trae biblioteca con carátulas, estados guardados, trucos, ajustes por juego, diseños de controles y logros de RetroAchievements. Usa el núcleo propietario DraStic, así que aún no es totalmente libre.":
    "Nintendo DS emulator made for handhelds and dual-screen devices with physical buttons. It has a library with box art, save states, cheats, per-game settings, control layouts and RetroAchievements. It uses the proprietary DraStic core, so it is not fully free yet.",
  "Está en beta temprana y solo funciona en arm64. No incluye juegos ni BIOS: usa tus propias copias.":
    "It is in early beta and only works on arm64. It does not include games or BIOS: use your own copies.",
  "Steam en Android": "Steam on Android",
  "Ejecuta Steam en modo Big Picture en Android y te deja jugar juegos de Windows con Proton ARM64. Añade una tienda de apps Linux (Flathub), integra GOG, Epic y Amazon Games y no necesita root. Es código abierto (GPL-3.0), una creación de la comunidad sin relación con Valve.":
    "Runs Steam in Big Picture mode on Android and lets you play Windows games with ARM64 Proton. It adds a Linux app store (Flathub), integrates GOG, Epic and Amazon Games and needs no root. It is open source (GPL-3.0), a community project not affiliated with Valve.",
  "Pide una GPU Adreno 730 o superior (Mali, Xclipse y PowerVR no funcionan) y unos 3 GB libres.":
    "It needs an Adreno 730 GPU or newer (Mali, Xclipse and PowerVR do not work) and about 3 GB of free space.",
  "Retro todo en uno": "All-in-one retro",
  "Emulador libre basado en Libretro que cubre NES, SNES, Game Boy, Genesis, N64, PlayStation, PSP, Nintendo DS y muchos sistemas más. Es fácil de usar: escanea tus ROMs, guarda y retoma partidas solo, tiene controles táctiles personalizables, mandos, multijugador local, sincronización en la nube y soporte para Android TV. Código abierto (GPL-3.0).":
    "Free Libretro-based emulator covering NES, SNES, Game Boy, Genesis, N64, PlayStation, PSP, Nintendo DS and many more systems. It is easy to use: it scans your ROMs, saves and resumes games on its own, and has customizable touch controls, gamepads, local multiplayer, cloud sync and Android TV support. Open source (GPL-3.0).",
  "No incluye juegos: añade tus propias ROMs.": "It does not include games: add your own ROMs.",
  "Buscar juegos": "Game search",
  "Página para buscar juegos para tus emuladores, hecha por Kimu X64, creador de contenido en YouTube que también habla de privacidad, Linux en equipos viejos y modding de consolas. Toca «Créditos» para ir a su canal.":
    "A page to look up games for your emulators, made by Kimu X64, a YouTube creator who also talks about privacy, Linux on old devices and console modding. Tap “Credits” to visit the channel.",
  "Identificador de llamadas": "Caller ID",
  "Identifica quién te llama con una base de datos local, sin pasar esos números a tus contactos ni a tus apps de mensajes. Guarda números de forma temporal, valida teléfonos por país, tiene bloqueo biométrico e importa o exporta contactos VCF. Código abierto (MIT), sin anuncios ni rastreadores. Android 7+.":
    "Identifies who is calling using a local database, without adding those numbers to your contacts or messaging apps. It stores numbers temporarily, validates phone numbers by country, has a biometric lock and imports or exports VCF contacts. Open source (MIT), no ads or trackers. Android 7+.",
  "Pide acceso al registro de llamadas y a mostrarse sobre otras apps. Solo arm64.":
    "It asks for call log access and to draw over other apps. arm64 only.",
  "Detector de rastreadores": "Tracker detector",
  "Muestra qué rastreadores y permisos lleva cada app instalada en tu móvil, usando los informes de la plataforma εxodus, de la ONG francesa Exodus Privacy. Muy útil para revisar apps antes de confiar en ellas. Código abierto (GPL-3.0). Android 6+.":
    "Shows which trackers and permissions each installed app carries, using reports from the εxodus platform by the French non-profit Exodus Privacy. Very useful to check apps before trusting them. Open source (GPL-3.0). Android 6+.",
  "Gestor de apps": "App manager",
  "Administrador de apps muy completo: lista apps instaladas o no, deja ver y tocar sus componentes internos y trae terminal, estadísticas de uso, instalador de APK divididos, VirusTotal y herramientas para quitar bloatware. Funciona con root o Shizuku. Código abierto (GPL-3.0) y con temas Material You.":
    "A very complete app manager: it lists installed and non-installed apps, lets you inspect and tweak their internal components and includes a terminal, usage stats, a split-APK installer, VirusTotal and tools to remove bloatware. It works with root or Shizuku. Open source (GPL-3.0) with Material You themes.",
  "Tiene una prueba de 15 días; después se desbloquea con su versión completa.":
    "It has a 15-day trial; after that it is unlocked with its full version.",
  "Navegador": "Browser",
  "Navegador no oficial basado en Firefox (Fenix) con GeckoView. Añade about:config, suspender pestañas para ahorrar memoria, ocultar sitios recientes y menos telemetría. Intenta instalar muchas más extensiones que Firefox, aunque la mayoría no funcionan. Licencia MPL-2.0.":
    "Unofficial browser based on Firefox (Fenix) with GeckoView. It adds about:config, tab suspension to save memory, hiding recent sites and less telemetry. It tries to install many more extensions than Firefox, although most of them do not work. MPL-2.0 license.",
  "Sin garantías de seguridad ni de actualizaciones: sus APK usan clave de depuración, trátalo como software alfa.":
    "No guarantees of security or updates: its APKs use a debug key, treat it as alpha software.",
  "Gestor de contraseñas": "Password manager",
  "Guarda tus contraseñas y passkeys en una bóveda cifrada de extremo a extremo y las sincroniza entre tus dispositivos. Genera contraseñas seguras, autocompleta, admite verificación en dos pasos y tiene Bitwarden Send para compartir datos con seguridad. Es gratis y de código abierto, con un plan Premium opcional.":
    "Stores your passwords and passkeys in an end-to-end encrypted vault and syncs them across your devices. It generates strong passwords, autofills, supports two-step verification and has Bitwarden Send to share data securely. It is free and open source, with an optional Premium plan.",
  "Terminal Linux": "Linux terminal",
  "Terminal para Android con un entorno Linux: instalas paquetes con apt (Python, git, SSH, compiladores…) y trabajas desde la línea de comandos sin root. Código abierto (GPL-3.0). Android 7+.":
    "A terminal for Android with a Linux environment: you install packages with apt (Python, git, SSH, compilers…) and work from the command line without root. Open source (GPL-3.0). Android 7+.",
  "Instálalo desde F-Droid y no mezcles fuentes: sus complementos exigen la misma firma. Pide muchos permisos delicados.":
    "Install it from F-Droid and do not mix sources: its add-ons require the same signature. It asks for many sensitive permissions.",
  "Asistentes de IA": "AI assistants",
  "Elige y cambia entre más de 40 asistentes de IA (ChatGPT, Claude, Gemini, DeepSeek…) desde el gesto de asistente del sistema. Puedes escoger uno cada vez o fijar uno por defecto, con soporte de voz, widget y ajuste rápido. Código abierto (GPL-3.0). Android 8+.":
    "Pick and switch between 40+ AI assistants (ChatGPT, Claude, Gemini, DeepSeek…) from the system assistant gesture. You can choose one each time or set a default, with voice support, a widget and a quick tile. Open source (GPL-3.0). Android 8+.",
  "Solo lanza las apps de IA que ya tengas instaladas.":
    "It only launches the AI apps you already have installed.",
  "Mejora de fotos": "Photo cleanup",
  "Quita artefactos de compresión, ruido y fondos de tus fotos sin conexión, con modelos ONNX que descargas una vez (FBCNN, SCUNet, RMBG). Trae comparador antes/después y temas OLED, claro, oscuro y dinámico. Código abierto (GPL-3.0). Android 8+.":
    "Removes compression artifacts, noise and backgrounds from your photos offline, using ONNX models you download once (FBCNN, SCUNet, RMBG). It has a before/after slider and OLED, light, dark and dynamic themes. Open source (GPL-3.0). Android 8+.",
  "Solo funciona en arm64.": "It only works on arm64.",
  "Organizador de archivos": "File organizer",
  "Organiza, etiqueta y explora tus archivos, fotos y documentos sin nube ni cuentas. Guarda las etiquetas en el nombre del archivo o en archivos auxiliares, busca con tolerancia a errores y trae visores de imágenes, PDF, Markdown, audio y video, además de notas y listas de tareas. Código abierto (AGPL-3.0).":
    "Organize, tag and browse your files, photos and documents with no cloud or accounts. It stores tags in the file name or in sidecar files, does fuzzy search and includes viewers for images, PDF, Markdown, audio and video, plus notes and to-do lists. Open source (AGPL-3.0).",
  "Pide acceso a todo el almacenamiento, porque funciona como gestor de archivos.":
    "It asks for access to all storage, because it works as a file manager.",
  "Segundo cerebro": "Second brain",
  "App de productividad con tareas (prioridad, subtareas, recordatorios), notas en Markdown, diario con estado de ánimo, marcadores, calendario con widget y un chat de IA que puede usar tus notas y tareas. Es local, no recopila datos y es de código abierto (GPL-3.0). Android 8+.":
    "A productivity app with tasks (priority, subtasks, reminders), Markdown notes, a mood diary, bookmarks, a calendar with a widget and an AI chat that can use your notes and tasks. It is local, collects no data and is open source (GPL-3.0). Android 8+.",
  "Entrenamientos": "Workouts",
  "Registro de entrenamientos con ejercicios, series, repeticiones y duración, gráficas de progreso, planes personalizables y más de 800 ejercicios con instrucciones e imágenes, filtrables por equipo, músculo o dificultad. Funciona sin internet y guarda tus datos en el móvil. Código abierto (GPL-3.0).":
    "Workout log with exercises, sets, reps and duration, progress charts, customizable plans and 800+ exercises with instructions and images, filterable by equipment, muscle or difficulty. It works offline and keeps your data on your phone. Open source (GPL-3.0).",
  "IA suiza": "Swiss AI",
  "Asistente de IA de Infomaniak (Suiza): escribe, traduce, corrige, resume, transcribe audio, extrae texto de imágenes y busca en la web. Organiza los chats por proyecto, los sincroniza y tiene un modo efímero que no deja rastro. La app es de código abierto (GPL-3.0). Android 8+.":
    "AI assistant by Infomaniak (Switzerland): it writes, translates, proofreads, summarizes, transcribes audio, extracts text from images and searches the web. It organizes chats by project, syncs them and has an ephemeral mode that leaves no trace. The app is open source (GPL-3.0). Android 8+.",
  "Necesita internet y una cuenta (kSuite). Su servicio no es libre y envía informes de fallos anónimos.":
    "It needs internet and a (kSuite) account. Its service is not free software and it sends anonymous crash reports.",
  "Ahorro de batería": "Battery saver",
  "Fuerza el modo Doze en cuanto se apaga la pantalla (o tras un retraso) para ahorrar batería, desactiva los sensores de movimiento y te deja gestionar la lista blanca de Doze. Es un fork de ForceDoze, que ya no se mantiene. Funciona sin root y gana opciones con root. Código abierto (GPL-3.0). Android 6+.":
    "Forces Doze mode as soon as the screen turns off (or after a delay) to save battery, disables motion sensors and lets you manage the Doze whitelist. It is a fork of ForceDoze, which is no longer maintained. It works without root and gains options with root. Open source (GPL-3.0). Android 6+.",
  "Estadísticas de batería": "Battery stats",
  "Monitor de batería con estadísticas avanzadas, como el consumo por app en mAh. Para verlo todo necesitas Shizuku, root o conceder cuatro permisos por ADB. Código abierto (GPL-3.0).":
    "Battery monitor with advanced stats, such as per-app consumption in mAh. To see everything you need Shizuku, root or to grant four permissions through ADB. Open source (GPL-3.0).",
  "Algunos datos detallados no están disponibles en todos los móviles.":
    "Some detailed stats are not available on every phone.",
  "Notas en Markdown": "Markdown notes",
  "Editor de notas en Markdown que guarda todo como archivos en tu móvil y enlaza tus ideas entre sí. Tiene complementos y temas de la comunidad, y una sincronización opcional que se paga aparte. La app es gratis, pero de código cerrado.":
    "Markdown note editor that keeps everything as files on your phone and links your ideas together. It has community plugins and themes, and an optional sync that is paid separately. The app is free, but closed source.",
  "Editor de imágenes": "Image editor",
  "Editor de imágenes muy completo: más de 500 filtros, conversión entre formatos (JPEG, PNG, WEBP, AVIF, HEIC, JXL…), recorte, dibujo, quitar fondo, marcas de agua, collages, edición de EXIF, OCR en más de 120 idiomas, herramientas de PDF y de IA para escalar y quitar ruido. Gratis y de código abierto (Apache-2.0).":
    "A very complete image editor: 500+ filters, format conversion (JPEG, PNG, WEBP, AVIF, HEIC, JXL…), cropping, drawing, background removal, watermarks, collages, EXIF editing, OCR in 120+ languages, PDF tools and AI tools to upscale and denoise. Free and open source (Apache-2.0).",
  "La versión FOSS no lleva analíticas; la de Play sí.":
    "The FOSS build has no analytics; the Play build does.",
  "Visor de archivos": "File viewer",
  "Abre PDF, Word, Excel, PowerPoint, fotos, video, audio, Markdown, texto y código en una sola app, con búsqueda dentro de los documentos. No pide permisos ni internet, sin anuncios ni cuentas. Código abierto (MIT). Pesa unos 15 MB. Android 8+.":
    "Opens PDF, Word, Excel, PowerPoint, photos, video, audio, Markdown, text and code in a single app, with search inside documents. It asks for no permissions or internet, no ads or accounts. Open source (MIT). About 15 MB. Android 8+.",
  "Optimizador de juegos": "Game optimizer",
  "Optimiza juegos compatibles: simula otros modelos de móvil para desbloquear más gráficos y FPS, cambia resolución y DPI, edita archivos de configuración del juego, muestra FPS, CPU, RAM y temperatura, y trae mira en pantalla, optimizador de DNS y biblioteca de juegos. Funciona con root (Magisk, ZygiskNext y LSPosed) o con Shizuku. Android 8+.":
    "Optimizes supported games: it spoofs other phone models to unlock higher graphics and FPS, changes resolution and DPI, edits game config files, shows FPS, CPU, RAM and temperature, and has an on-screen crosshair, a DNS optimizer and a game library. It works with root (Magisk, ZygiskNext and LSPosed) or with Shizuku. Android 8+.",
  "Modificar archivos o falsear el dispositivo puede romper las reglas de algunos juegos y causar baneos. El riesgo es tuyo.":
    "Modifying files or spoofing your device may break some games' rules and lead to bans. The risk is yours.",
  "Efectos de bloqueo": "Lockscreen effects",
  "Trae a móviles modernos los efectos clásicos de la pantalla de bloqueo (Legacy Lockscreen Effects): destello de lente, ondas de agua, acuarela, mosaicos, gotas de colores y burbujas brillantes. Es compatible con plegables, con pantalla exterior e interior por separado. Necesita el servicio de accesibilidad y ADB para instalarse.":
    "Brings the classic lockscreen effects (Legacy Lockscreen Effects) to modern phones: lens flare, water ripple, watercolor, mosaics, colored droplets and sparkling bubbles. It supports foldables, with the cover and main screens handled separately. It needs the accessibility service and ADB to set up.",
  "Está en beta, puede fallar. Usa el APK de 32 bits si tu móvil lo soporta.":
    "It is in beta and may have bugs. Use the 32-bit APK if your phone supports it.",
  "Reloj y alarmas": "Clock and alarms",
  "Reloj moderno con alarmas muy configurables (días, fechas, rangos, melodía, vibración, posponer y retos como resolver cálculos o reescribir texto), relojes mundiales, temporizador con preajustes y cronómetro con vueltas. Tiene Material You, temas personalizables y copias de seguridad. Código abierto (GPL-3.0). Android 5+.":
    "Modern clock with highly configurable alarms (days, dates, ranges, melody, vibration, snooze and tasks like solving math or retyping text), world clocks, a timer with presets and a stopwatch with laps. It has Material You, customizable themes and backups. Open source (GPL-3.0). Android 5+.",
  "Shizuku mejorado": "Enhanced Shizuku",
  "Versión mejorada del fork de Shizuku, con otro paquete para convivir con el original. Une los modos root, ADB y Dhizuku (Device Owner) y añade registro de actividad, gestión masiva de permisos, un «Service Doctor» para fallos de arranque y arreglos para Android 16/17 y OneUI 8+. Código abierto (Apache-2.0). Android 7+.":
    "Enhanced version of the Shizuku fork, with its own package so it can live next to the original. It unifies root, ADB and Dhizuku (Device Owner) modes and adds an activity log, bulk permission management, a “Service Doctor” for startup problems and fixes for Android 16/17 and OneUI 8+. Open source (Apache-2.0). Android 7+.",
  "Las apps que buscan el Shizuku original pueden necesitar su modo de compatibilidad.":
    "Apps that look for the original Shizuku may need its compatibility mode.",
  "Tienda con Shizuku": "Shizuku store",
  "Tienda de apps que usa Shizuku para instalar, desinstalar y actualizar apps a nivel de sistema, sin root. Explora un repositorio curado con capturas, descripciones e historial de versiones, y trae cartera de APK local, avisos de actualización y 9 idiomas. Los desarrolladores pueden listar sus apps con un archivo shizu_store.json. Código abierto (GPL-3.0). Android 8+.":
    "App store that uses Shizuku to install, uninstall and update apps at system level, without root. It browses a curated repository with screenshots, descriptions and version history, and has a local APK wallet, update notices and 9 languages. Developers can list their apps with a shizu_store.json file. Open source (GPL-3.0). Android 8+.",
  "Necesita Shizuku instalado y en marcha.": "It needs Shizuku installed and running.",
  "Cliente de repositorio": "Repository client",
  "Cliente no oficial del repositorio de apps libres IzzyOnDroid: interfaz Material con tu color de acento, temas claro y oscuro, categorías, instalador de APK integrado y avisos de actualización. Código abierto (GPL-3.0). Android 7+.":
    "Unofficial client for the IzzyOnDroid repository of free apps: Material interface with your accent color, light and dark themes, categories, a built-in APK installer and update notices. Open source (GPL-3.0). Android 7+.",
  "Ten cuidado: revisa las apps antes de instalarlas.":
    "Be careful: check the apps before installing them.",
  "Efectos de audio": "Audio effects",
  "Aplica efectos de audio a todo el sonido del sistema, no solo a un reproductor: ecualizador de 1 a 64 bandas, compresor, refuerzo de graves, reverb, limitador y simulación de otros audífonos con la base AutoEQ. Funciona sin root, y con Shizuku mejora la compatibilidad. Código abierto (GPL-3.0). Android 10+.":
    "Applies audio effects to all system sound, not just a music player: a 1–64 band equalizer, compressor, bass boost, reverb, limiter and simulation of other headphones using the AutoEQ database. It works without root, and Shizuku improves compatibility. Open source (GPL-3.0). Android 10+.",
  "Solo arm64. El agente de IA «Echo» necesita tu propia clave de un modelo de lenguaje.":
    "arm64 only. The “Echo” AI agent needs your own language-model API key.",
  "Cliente de F-Droid": "F-Droid client",
  "Cliente moderno para F-Droid y otros repositorios (como IzzyOnDroid): interfaz Material, búsqueda, instalación y avisos de actualización de apps libres. Código abierto (GPL-3.0).":
    "Modern client for F-Droid and other repositories (like IzzyOnDroid): Material interface, search, installation and update notices for free apps. Open source (GPL-3.0).",
  "Quitar bloatware": "Debloater",
  "Quita o desactiva las apps del sistema que no usas (bloatware) sin root, gracias a Shizuku. Clasifica cada app por riesgo (recomendada, avanzada, experta o insegura) y te deja reinstalar las que quitaste.":
    "Removes or disables the system apps you don't use (bloatware) with no root, thanks to Shizuku. Rates each app by risk (recommended, advanced, expert or unsafe) and lets you reinstall the ones you removed.",
  "Necesita Shizuku. Quitar apps del sistema puede causar fallos: consulta antes ADL y no toques las marcadas como inseguras.":
    "Needs Shizuku. Removing system apps can cause problems: check ADL first and leave the ones marked unsafe alone.",
  "Guía anti-bloatware": "Anti-bloatware guide",
  "Android Debloat List: wiki siempre disponible sobre las apps preinstaladas de Android. Busca por nombre o paquete para saber si puedes quitar una app antes de hacerlo con Canta. Cada página trae un enlace para abrirla en App Manager.":
    "Android Debloat List: an always-available wiki about Android's pre-installed apps. Search by name or package to know whether you can remove an app before doing it with Canta. Each page has a link to open the app in App Manager.",
  "Es una web, así que necesita internet. Mírala antes de quitar nada con Canta para no dañar tu móvil.":
    "It's a website, so it needs internet. Check it before removing anything with Canta so you don't break your phone.",
  "Gestor avanzado": "Advanced manager",
  "Gestor de apps avanzado y gratuito: ve y bloquea componentes (actividades, servicios…), detecta rastreadores y permisos, instala y exporta APK y haz copias de seguridad. Funciona sin root y rinde más con root o ADB. Código abierto (GPL-3.0).":
    "Advanced and free app manager: view and block components (activities, services…), detect trackers and permissions, install and export APKs and make backups. Works without root and does more with root or ADB. Open source (GPL-3.0).",
  "Bloquear componentes puede romper apps: hazlo con cuidado.":
    "Blocking components can break apps, so do it carefully.",
  "Permisos finos": "Fine permissions",
  "Controla los permisos de cada app con más detalle que los ajustes normales de Android (AppOps), incluidos algunos que el sistema oculta. Funciona con Shizuku.":
    "Controls each app's permissions in more detail than Android's normal settings (AppOps), including some the system hides. Works with Shizuku.",
  "Necesita Shizuku. Cambiar permisos del sistema puede hacer que algunas apps fallen.":
    "Needs Shizuku. Changing system permissions can make some apps fail.",
  "Limpieza": "Cleaner",
  "Limpia archivos basura, restos de apps desinstaladas y duplicados, y analiza qué ocupa tu almacenamiento. Limpia más a fondo con root, Shizuku o ADB. Código abierto (GPL-3.0).":
    "Cleans junk files, leftovers from uninstalled apps and duplicates, and analyzes what takes up your storage. Cleans deeper with root, Shizuku or ADB. Open source (GPL-3.0).",
  "Algunas funciones son de pago. Revisa bien qué vas a borrar antes de confirmar.":
    "Some features are paid. Check carefully what you're about to delete before confirming.",
  "Automatizaciones": "Automations",
  "Centro de comandos y automatizaciones: ejecuta scripts de shell y Python con una interfaz sencilla, con un Termux integrado. Se lanzan a mano, desde Compartir, al aparecer un archivo, por horario o con un acceso directo o widget. Trae un catálogo de comandos listos. Código abierto (Apache-2.0).":
    "Command hub and automations: runs shell and Python scripts with a simple interface, with a built-in Termux. They launch by hand, from Share, when a file appears, on a schedule or from a shortcut or widget. Comes with a catalog of ready-made commands. Open source (Apache-2.0).",
  "Solo funciona en móviles arm64 (la mayoría de los recientes). Para tareas programadas, desactiva la optimización de batería de la app.":
    "Only works on arm64 phones (most recent ones). For scheduled tasks, turn off battery optimization for the app.",
  "Pantalla en la PC": "Phone screen on PC",
  "Muestra y controla tu Android desde la computadora por USB o Wi-Fi, sin root y sin instalar nada en el móvil. Funciona en Windows, macOS y Linux. Código abierto (Apache-2.0).":
    "Shows and controls your Android from a computer over USB or Wi-Fi, with no root and nothing to install on the phone. Works on Windows, macOS and Linux. Open source (Apache-2.0).",
  "Necesita la depuración USB activada en el móvil y se usa desde la PC.":
    "Needs USB debugging turned on in your phone and is used from a computer.",
  "Móvil desde el navegador": "Phone from your browser",
  "Maneja tu móvil desde el navegador de otro dispositivo por la red local: archivos, fotos, vídeos, música y más, sin nube. Código abierto.":
    "Manage your phone from another device's browser over your local network: files, photos, videos, music and more, with no cloud. Open source.",
  "Pide muchos permisos (archivos, contactos…): dale solo los que uses y úsala en una red de confianza.":
    "It asks for many permissions (files, contacts…): give it only the ones you use and use it on a trusted network.",
  "Ubicación falsa": "Fake location",
  "Cambia tu ubicación GPS a cualquier punto del mapa. Se activa eligiéndola como «app de ubicación simulada» en las Opciones de desarrollador. Código abierto (GPL-3.0).":
    "Changes your GPS location to any point on the map. You turn it on by choosing it as the “mock location app” in Developer options. Open source (GPL-3.0).",
  "Algunas apps detectan la ubicación falsa y pueden restringir tu cuenta: úsala con cuidado.":
    "Some apps detect fake locations and may restrict your account: use it carefully.",
  "Pantalla apagada": "Screen off",
  "Apaga la pantalla de verdad (no pone una capa negra) y mantiene el teléfono despierto para que otras apps sigan funcionando, por ejemplo al escuchar vídeos. Sirve en LCD y OLED y ahorra batería. Se controla con botón flotante, teclas de volumen, toque, notificación, ajuste rápido o ADB. Código abierto (GPL-3.0).":
    "Truly turns the screen off (no black overlay) and keeps the phone awake so other apps keep running, for example when listening to videos. Works on LCD and OLED and saves battery. Controlled with a floating button, volume keys, touch, notification, quick tile or ADB. Open source (GPL-3.0).",
  "En móviles modificados por la marca puede no funcionar bien. Ten a mano cómo volver a encender la pantalla.":
    "On phones customized by the maker it may not work well. Know how to turn the screen back on before you try it.",
  "Pantalla con Shizuku": "Screen via Shizuku",
  "Apaga y enciende la pantalla física sin bloquear el móvil ni detener las apps abiertas. Incluye atajos y un ajuste rápido. Código abierto (MIT). Android 7+.":
    "Turns the physical screen off and on without locking the phone or stopping open apps. Includes shortcuts and a quick tile. Open source (MIT). Android 7+.",
  "Necesita Shizuku.": "Needs Shizuku.",
  "Orientación": "Orientation",
  "Fuerza la orientación de la pantalla (vertical, horizontal, automática…) aunque una app no te deje girarla.":
    "Forces the screen orientation (portrait, landscape, auto…) even when an app won't let you rotate it.",
  "Limpia enlaces": "Link cleaner",
  "Limpia los parámetros de rastreo de los enlaces que compartes desde otras apps, de forma natural. Código abierto (GPL-3.0). Android 8.1+.":
    "Cleans the tracking parameters from links you share from other apps, in a natural way. Open source (GPL-3.0). Android 8.1+.",
  "Pide varios permisos (mostrarse sobre otras apps, inicio automático): revísalos al instalar.":
    "It asks for several permissions (display over other apps, run at startup): review them when installing.",
  "Cámara privada": "Private camera",
  "Cámara que guarda las fotos cifradas en el almacenamiento privado de la app y no tiene permiso de internet. Galería con PIN aparte, borra los metadatos al compartir, desenfoca caras y te deja elegir qué ubicación añadir. Trae un PIN trampa que, al usarlo, borra tus fotos. Código abierto (MIT).":
    "Camera that saves photos encrypted in the app's private storage and has no internet permission. Separate PIN-locked gallery, strips metadata when sharing, blurs faces and lets you choose what location to add. Includes a trap PIN that deletes your photos when used. Open source (MIT).",
  "Las fotos viven solo dentro de la app y no entran en copias de seguridad: guarda aparte las que quieras conservar.":
    "Photos live only inside the app and aren't included in backups: save the ones you want to keep elsewhere.",
  "Fotos cifradas": "Encrypted photos",
  "Copia de seguridad y álbumes de fotos con cifrado de extremo a extremo, sincronizados entre tus dispositivos y compartibles con quien quieras. Esta versión de F-Droid no usa servicios de Google. Código abierto (AGPL-3.0).":
    "Photo backup and albums with end-to-end encryption, synced across your devices and shareable with whoever you want. This F-Droid version doesn't use Google services. Open source (AGPL-3.0).",
  "Necesita internet y una cuenta; el espacio gratis es limitado.":
    "Needs internet and an account; the free storage is limited.",
  "Alternativa a Reddit": "Reddit alternative",
  "Cliente libre y ligero para leer Reddit, sin anuncios. Puedes entrar con tu cuenta o leer sin ella. Código abierto (GPL-3.0).":
    "Free and lightweight client for reading Reddit, with no ads. You can sign in with your account or read without one. Open source (GPL-3.0).",
  "Enviar archivos": "File sharing",
  "Envía archivos y mensajes a dispositivos cercanos por tu Wi-Fi, sin internet, cuentas ni servidores, y con cifrado. Funciona en Android, iOS, Windows, macOS y Linux. Código abierto (Apache-2.0).":
    "Send files and messages to nearby devices over your Wi-Fi, with no internet, accounts or servers, and with encryption. Works on Android, iOS, Windows, macOS and Linux. Open source (Apache-2.0).",
  "Los dispositivos deben estar en la misma red Wi-Fi.":
    "Devices must be on the same Wi-Fi network.",
  "Navegador de PC": "Desktop browser",
  "Navegador basado en Firefox con privacidad y seguridad reforzadas: sin telemetría y con uBlock Origin incluido. Para Windows, macOS y Linux.":
    "Firefox-based browser with hardened privacy and security: no telemetry and uBlock Origin built in. For Windows, macOS and Linux.",
  "Es para computadora: no tiene versión oficial para Android.":
    "Desktop only: there's no official Android version.",
  "Crear música": "Make music",
  "Secuenciador musical libre para componer: editor por patrones, instrumentos SoundFont, escalas exóticas y control de versiones para sincronizar tus proyectos entre dispositivos. Código abierto (GPL-3.0). Android 5+.":
    "Free music sequencer for composing: pattern editor, SoundFont instruments, exotic scales and version control to sync your projects across devices. Open source (GPL-3.0). Android 5+.",
  "Sirve para crear música, no para reproducirla.": "It's for making music, not playing it.",
  "Reproductor retro": "Retro player",
  "Reproductor de la música guardada en tu móvil con el diseño del iPod Classic. Código abierto.":
    "Player for the music saved on your phone, with the iPod Classic design. Open source.",
  "Ahora suena": "Now Playing",
  "Lleva «Ahora suena» de los Pixel a otros Android: reconoce la música de fondo con una base de datos local, con historial, favoritos, widget y reconocimiento manual. Puede mostrar la canción en la pantalla de bloqueo. Necesita Shizuku (Android 12+) o el módulo Sui de Magisk (Android 9+). Android 9+ (se recomienda 11+).":
    "Brings the Pixel's “Now Playing” to other Androids: recognizes background music with a local database, with history, favorites, a widget and manual recognition. Can show the song on the lock screen. Needs Shizuku (Android 12+) or the Sui Magisk module (Android 9+). Android 9+ (11+ recommended).",
  "Con Shizuku hay que volver a iniciarlo tras cada reinicio. Para mostrar la canción en el bloqueo pide un servicio de accesibilidad.":
    "With Shizuku you have to start it again after every reboot. Showing the song on the lock screen needs an accessibility service.",
  "Control": "Control",
  "Control.exe": "Control.exe",
  "Control de apps": "App control",
  "Quita, limita y revisa lo que hacen tus apps": "Remove, limit and check what your apps do",
  "Automatiza, ajusta y conecta con tu PC": "Automate, tweak and connect with your PC",
  "Pantalla": "Screen",
  "Pantalla.exe": "Screen.exe",
  "Pantalla y batería": "Screen & battery",
  "Ahorra batería y controla tu pantalla": "Save battery and control your screen",
  "Protege tus datos, fotos, llamadas y enlaces": "Protect your data, photos, calls and links",
  "Fotos": "Photos",
  "Fotos.exe": "Photos.exe",
  "Fotos y archivos": "Photos & files",
  "Edita, organiza y guarda tus archivos": "Edit, organize and store your files",
  "Internet": "Internet",
  "Internet.exe": "Internet.exe",
  "Navega, lee y comparte por la red": "Browse, read and share over the network",
  "Día a día": "Daily",
  "Día a día.exe": "Daily.exe",
  "Notas, IA, reloj y entrenamientos": "Notes, AI, clock and workouts",
  "Juega tus clásicos y optimiza tus juegos": "Play your classics and optimize your games",
  "Reproducir, descargar y crear": "Play, download and create",
  "Mensajería privada": "Private messaging",
  "Mensajería privada con cifrado de extremo a extremo por defecto: chats, notas de voz, llamadas y videollamadas (grupos de hasta 1.000 personas y llamadas grupales de hasta 50). Tiene mensajes que desaparecen e historias de 24 horas. Es de código abierto, sin anuncios y se financia con donaciones.":
    "Private messaging with end-to-end encryption by default: chats, voice notes, calls and video calls (groups of up to 1,000 people and group calls of up to 50). It has disappearing messages and 24-hour stories. It is open source, ad-free and funded by donations.",
  "Para registrarte necesita un número de teléfono; después puedes ocultarlo a los demás con un nombre de usuario en Ajustes.":
    "You need a phone number to sign up; afterwards you can hide it from others with a username in Settings.",
  "Mensajería privada y de código abierto que no pide número de teléfono ni correo: te registras solo con un ID de cuenta. Sus mensajes viajan por una red descentralizada con enrutamiento cebolla, pensada para proteger tu IP y con quién hablas. Tiene chats, grupos, comunidades de más de 100 personas y mensajes temporales, y no recopila ni vende tus datos.":
    "Open source private messaging that asks for no phone number or email: you sign up with just an Account ID. Its messages travel through a decentralized onion-routed network, designed to protect your IP and who you talk to. It has chats, groups, communities of 100+ people and disappearing messages, and it doesn't collect or sell your data.",
  "Tu cuenta se guarda con una frase de recuperación: anótala en un lugar seguro, porque sin ella no se puede recuperar.":
    "Your account is kept with a recovery phrase: write it down somewhere safe, because without it the account can't be recovered.",
  "Protege tus datos, mensajes, llamadas y enlaces": "Protect your data, messages, calls and links",
  "Mensajes privados": "Private messages",
  "Chatea con cifrado de extremo a extremo, con o sin número de teléfono.":
    "Chat with end-to-end encryption, with or without a phone number.",
};

const CLASES = {
  Clásico: "Classic",
  Valle: "Valley",
  Navidad: "Christmas",
  Primavera: "Spring",
  Verano: "Summer",
  "Otoño": "Autumn",
  Invierno: "Winter",
  "Auto (temporada)": "Auto (season)",
  Lila: "Lilac",
  Menta: "Mint",
  Rosa: "Pink",
  Atardecer: "Sunset",
};

const ESTADOS = { "sí": "on", "no": "off" };

const ETIQUETAS = { "Música": "Music", "Efectos": "Effects", "Logos pixel": "Pixel logos" };

const PATRONES = [
  [
    /^Versión (.+) · publicada (hoy|ayer|hace (\d+) días)$/,
    (m, v, c, n) =>
      `Version ${v} · released ${c === "hoy" ? "today" : c === "ayer" ? "yesterday" : n + " days ago"}`,
  ],
  [
    /^Actualizada (hoy|ayer|hace (\d+) días)$/,
    (m, c, n) => `Updated ${c === "hoy" ? "today" : c === "ayer" ? "yesterday" : n + " days ago"}`,
  ],
  [/^(\d+) apps?$/, (m, n) => `${n} app${Number(n) === 1 ? "" : "s"}`],
  [/^(\d+) packs?$/, (m, n) => `${n} pack${Number(n) === 1 ? "" : "s"}`],
  [
    /^(\d+) apps en (\d+) carpetas\. (.*)$/,
    (m, a, b, c) => `${a} apps in ${b} folders. ${traducir(c)}`,
  ],
  [/^Abre una desde el escritorio\.$/, () => "Open one from the desktop."],
  [/^Toca una para abrirla\.$/, () => "Tap one to open it."],
  [/^(Música|Efectos|Logos pixel): (sí|no)$/, (m, a, b) => `${ETIQUETAS[a]}: ${ESTADOS[b]}`],
  [/^Sonido de lluvia: (sí|no)$/, (m, a) => "Rain sound: " + (a === "sí" ? "on" : "off")],
  [/^Lluvia: (auto|sí|no)$/, (m, a) => "Rain: " + { auto: "auto", "sí": "on", no: "off" }[a]],
  [/^Color: (.*)$/, (m, c) => "Color: " + (CLASES[c] || c)],
  [/^Fondo: (.*)$/, (m, c) => "Background: " + (CLASES[c] || c)],
  [/^Idioma: (.*)$/, (m, c) => "Language: " + c],
  [/^(Android \d+\+)$/, (m, a) => a],
];

export const traducir = (s) => {
  if (Object.prototype.hasOwnProperty.call(TRADUCCIONES, s)) return TRADUCCIONES[s];
  for (const [r, f] of PATRONES) {
    const m = s.match(r);
    if (m) return f(...m);
  }
  return s;
};
