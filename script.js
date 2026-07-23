/**
 * ==========================================================================
 * RIZKI GENERATOR TOOLS - BRAT ENGINE core framework
 * Senior Architecture Design Pattern Core Implementation
 * ==========================================================================
 */

// Module configuration container constants
const CONFIG = {
    API_URL_BRAT: 'https://api.cmnty.biz.id/maker/brat?text=',
    API_URL_BRATVID: 'https://api.cmnty.biz.id/maker/bratvid?text=',
    FILE_NAME_IMAGE: 'Brat.png',
    FILE_NAME_VIDEO: 'Bratvid.gif'
};

// Application Global State Instance
let appState = {
    ffmpegInstance: null,
    isFFmpegLoading: false,
    currentBlobUrl: null
};

// Cache DOM Nodes Selection Matrix
const DOM = {
    btnGenerate: document.getElementById('btnGenerate'),
    btnDownload: document.getElementById('btnDownload'),
    btnReset: document.getElementById('btnReset'),
    textInput: document.getElementById('textInput'),
    typeSelect: document.getElementById('typeSelect'),
    processingArea: document.getElementById('processingArea'),
    statusMessage: document.getElementById('statusMessage'),
    progressBar: document.getElementById('progressBar'),
    resultSection: document.getElementById('resultSection'),
    mediaContainer: document.getElementById('mediaContainer'),
    toastContainer: document.getElementById('toastContainer')
};

/**
 * Main System Bootstrap Lifecycle Event Handler
 */
document.addEventListener('DOMContentLoaded', () => {
    initializeEventHandlers();
});

/**
 * Register Event Handlers Engine binding core UI actions
 */
function initializeEventHandlers() {
    DOM.btnGenerate.addEventListener('click', (e) => {
        createRippleEffect(e);
        handleGenerationProcess();
    });
    
    DOM.btnDownload.addEventListener('click', executeDownloadAsset);
    
    DOM.btnReset.addEventListener('click', resetInterfaceState);
}

/**
 * Functional Logic Core for orchestrating the dynamic asset creation
 */
async function handleGenerationProcess() {
    const rawText = DOM.textInput.value.trim();
    const generatorType = DOM.typeSelect.value;

    // Phase 1: Client Validation Architecture
    if (!rawText) {
        showToastNotification("Masukkan teks terlebih dahulu.");
        return;
    }

    if (!navigator.onLine) {
        showToastNotification("Periksa koneksi internet Anda.");
        return;
    }

    // Phase 2: Lock UI and Transition to Loading State
    toggleGlobalLoadingState(true);
    updateProgressUI(20, "Mengirim request ke server...");

    try {
        const encodedText = encodeURIComponent(rawText);
        const requestUrl = generatorType === 'brat' 
            ? `${CONFIG.API_URL_BRAT}${encodedText}` 
            : `${CONFIG.API_URL_BRATVID}${encodedText}`;

        updateProgressUI(40, "Mengambil data dari server...");
        
        // Fetch raw target binary directly tracking pipeline
        const response = await fetch(requestUrl);
        if (!response.ok) throw new Error("Server communication fault");

        const contentBlob = await response.blob();
        const detectedMime = contentBlob.type;

        updateProgressUI(70, "Memproses hasil media...");

        // Branching process logic handling based on data response structure
        if (generatorType === 'brat') {
            renderFinalPreview(contentBlob, 'image');
        } else {
            // Handle Bratvid Dynamic Media Strategy Response (mp4 or native gif)
            if (detectedMime.includes('video/mp4') || detectedMime.includes('octet-stream')) {
                updateProgressUI(80, "Mengonversi video ke GIF (Lokal)...");
                const processedGifBlob = await convertVideoToGifLocally(contentBlob);
                renderFinalPreview(processedGifBlob, 'gif');
            } else {
                // If endpoint already directly yielded pure clean GIF format structure
                renderFinalPreview(contentBlob, 'gif');
            }
        }

        updateProgressUI(100, "Selesai!");
        
        // Trigger subtle transition switch window phase latency 
        setTimeout(() => {
            toggleGlobalLoadingState(false);
            DOM.resultSection.classList.remove('hidden');
        }, 400);

    } catch (error) {
        console.error("Pipeline breakdown error context tracking:", error);
        toggleGlobalLoadingState(false);
        showToastNotification("Gagal mengambil data dari server.");
    }
}

/**
 * Client Side FFmpeg.wasm Transcoding Processing Module
 * Converts MP4 raw blobs straight inside hardware container locally
 */
async function convertVideoToGifLocally(videoBlob) {
    try {
        // Initialize dynamic loading instance state singleton architecture context safely
        if (!appState.ffmpegInstance) {
            appState.isFFmpegLoading = true;
            appState.ffmpegInstance = window.FFmpeg.createFFmpeg({ log: false });
            await appState.ffmpegInstance.load();
            appState.isFFmpegLoading = false;
        }

        const ffmpeg = appState.ffmpegInstance;
        
        // Transform incoming raw system blob arrays efficiently into memory structures
        const videoArrayBuffer = await videoBlob.arrayBuffer();
        ffmpeg.FS('writeFile', 'input.mp4', new Uint8Array(videoArrayBuffer));

        // Transcode execution with optimized scale filtering to keep look premium and file small
        await ffmpeg.run(
            '-i', 'input.mp4',
            '-vf', 'fps=15,scale=320:-1:flags=lanczos,split[s0][s1];[s0]palettegen[p];[s1][p]paletteuse',
            'output.gif'
        );

        // Read resulting buffer memory structure back to standard DOM interface safely
        const resultingData = ffmpeg.FS('readFile', 'output.gif');
        const optimalGifBlob = new Blob([resultingData.buffer], { type: 'image/gif' });

        // Memory cleanup procedures immediately freeing RAM allocations
        ffmpeg.FS('unlink', 'input.mp4');
        ffmpeg.FS('unlink', 'output.gif');

        return optimalGifBlob;

    } catch (ffmpegCrashError) {
        console.error("FFmpeg core context crash details:", ffmpegCrashError);
        throw new Error("Gagal mengubah Bratvid menjadi GIF.");
    }
}

/**
 * Injects DOM components dynamically updating final render preview UI panel layout
 */
function renderFinalPreview(dataBlob, targetType) {
    // Clear out residual historic allocations context to guard execution environment leak paths
    if (appState.currentBlobUrl) {
        URL.revokeObjectURL(appState.currentBlobUrl);
    }

    appState.currentBlobUrl = URL.createObjectURL(dataBlob);
    DOM.mediaContainer.innerHTML = '';

    const previewMediaNode = document.createElement('img');
    previewMediaNode.src = appState.currentBlobUrl;
    previewMediaNode.alt = targetType === 'image' ? 'Brat Production Image' : 'Bratvid Animated Loop';
    
    DOM.mediaContainer.appendChild(previewMediaNode);
}

/**
 * Handles Trigger Actions generating direct standard safe browser storage download
 */
function executeDownloadAsset() {
    if (!appState.currentBlobUrl) return;

    const downloadModeType = DOM.typeSelect.value;
    const downloadAnchorTarget = document.createElement('a');
    
    downloadAnchorTarget.href = appState.currentBlobUrl;
    downloadAnchorTarget.download = downloadModeType === 'brat' ? CONFIG.FILE_NAME_IMAGE : CONFIG.FILE_NAME_VIDEO;
    
    document.body.appendChild(downloadAnchorTarget);
    downloadAnchorTarget.click();
    document.body.removeChild(downloadAnchorTarget);
}

/**
 * Resets State and Form to standard baseline parameters values layout
 */
function resetInterfaceState() {
    DOM.textInput.value = '';
    DOM.resultSection.classList.add('hidden');
    DOM.mediaContainer.innerHTML = '';
    
    if (appState.currentBlobUrl) {
        URL.revokeObjectURL(appState.currentBlobUrl);
        appState.currentBlobUrl = null;
    }
    
    updateProgressUI(0, "");
}

/**
 * Toggles interface components system global locks locks
 */
function toggleGlobalLoadingState(shouldLock) {
    DOM.btnGenerate.disabled = shouldLock;
    DOM.textInput.disabled = shouldLock;
    DOM.typeSelect.disabled = shouldLock;

    if (shouldLock) {
        DOM.processingArea.classList.remove('hidden');
        DOM.resultSection.classList.add('hidden');
    } else {
        DOM.processingArea.classList.add('hidden');
    }
}

/**
 * Clean State updates to tracking bar indicator values components
 */
function updateProgressUI(percentageValue, contextualString) {
    DOM.progressBar.style.width = `${percentageValue}%`;
    DOM.statusMessage.textContent = contextualString;
}

/**
 * Material Ripple click animation generation rendering layer utility function
 */
function createRippleEffect(clickEvent) {
    const interactionTargetButton = clickEvent.currentTarget;
    const rippleSpanElement = document.createElement('span');
    const boundsCalculation = interactionTargetButton.getBoundingClientRect();
    
    const largestDimension = Math.max(boundsCalculation.width, boundsCalculation.height);
    rippleSpanElement.style.width = rippleSpanElement.style.height = `${largestDimension}px`;
    
    rippleSpanElement.style.left = `${clickEvent.clientX - boundsCalculation.left - largestDimension / 2}px`;
    rippleSpanElement.style.top = `${clickEvent.clientY - boundsCalculation.top - largestDimension / 2}px`;
    
    rippleSpanElement.classList.add('ripple');
    
    // Safety verification removal framework
    const existingRippleNode = interactionTargetButton.querySelector('.ripple');
    if (existingRippleNode) existingRippleNode.remove();
    
    interactionTargetButton.appendChild(rippleSpanElement);
}

/**
 * Toast feedback engine injecting native dynamic element alerts seamlessly
 */
function showToastNotification(errorOutputMessage) {
    const toastBoxNode = document.createElement('div');
    toastBoxNode.classList.add('toast');
    toastBoxNode.textContent = errorOutputMessage;

    DOM.toastContainer.appendChild(toastBoxNode);

    // Fade out schedule structure animation latency logic control
    setTimeout(() => {
        toastBoxNode.style.animation = 'toastOut 0.4s ease forwards';
        setTimeout(() => toastBoxNode.remove(), 400);
    }, 4000);
}
