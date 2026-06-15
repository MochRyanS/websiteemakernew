declare module 'jspdf' {
    export interface jsPDFOptions {
        orientation?: 'p' | 'portrait' | 'l' | 'landscape';
        unit?: 'pt' | 'px' | 'in' | 'mm' | 'cm' | 'ex' | 'em' | 'pc';
        format?: string | number[];
    }

    export class jsPDF {
        constructor(options?: jsPDFOptions);
        text(text: string, x: number, y: number, options?: { align?: string }): jsPDF;
        setFillColor(r: number, g: number, b: number): jsPDF;
        rect(x: number, y: number, w: number, h: number, style: string): jsPDF;
        setTextColor(r: number, g: number, b: number): jsPDF;
        setFont(family: string, style?: string, size?: number | string): jsPDF;
        setFontSize(size: number): jsPDF;
        setDrawColor(r: number, g: number, b: number): jsPDF;
        setLineWidth(width: number): jsPDF;
        line(x1: number, y1: number, x2: number, y2: number): jsPDF;
        save(filename: string): void;
        internal: {
            pageSize: {
                getWidth(): number;
                getHeight(): number;
            };
        };
    }

    const jsPDF: new (options?: jsPDFOptions) => jsPDF;
    export default jsPDF;
}