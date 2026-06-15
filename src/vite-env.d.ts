/// <reference types="vite/client" />

declare global {
    interface Window {
        jspdf: {
            jsPDF: typeof import('jspdf').default;
        };
    }
}

export { };