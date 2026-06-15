import React, { useCallback, useMemo } from 'react';
import { jsPDF } from 'jspdf';
import { useData } from '../context/DataContext';
import { useToast } from '../context/ToastContext';
import { MotionDiv } from '../components/UI/MotionDiv';
import { DownloadIcon, TrashIcon } from '../components/Icons';
import { formatCurrency, formatDate } from '../utils/image';
import type { Invoice } from '../types';

export default function InvoiceManager() {
    const { invoices, deleteInvoice, settings } = useData();
    const { addToast } = useToast();

    const sortedInvoices = useMemo(() =>
        [...invoices].sort((a, b) => b.date.localeCompare(a.date)),
        [invoices]
    );

    const handleDownloadPDF = useCallback((inv: Invoice) => {
        try {
            const doc = new jsPDF('p', 'mm', 'a4');
            const pageWidth = doc.internal.pageSize.getWidth();
            const margin = 20;
            let y = 25;

            // Header bar
            doc.setFillColor(15, 23, 42);
            doc.rect(0, 0, pageWidth, 40, 'F');
            doc.setTextColor(255, 255, 255);
            doc.setFontSize(20);
            doc.setFont('helvetica', 'bold');
            doc.text(settings.agencyName || 'Websiteemaker', margin, 22);
            doc.setFontSize(9);
            doc.setFont('helvetica', 'normal');
            doc.text(settings.email || '', margin, 30);
            doc.text(settings.address || '', margin, 35);

            // INVOICE label
            doc.setFontSize(32);
            doc.setFont('helvetica', 'bold');
            doc.setTextColor(37, 99, 235);
            doc.text('INVOICE', pageWidth - margin, 28, { align: 'right' });

            y = 55;
            doc.setTextColor(30, 41, 59);

            // Invoice details
            doc.setFontSize(10);
            doc.setFont('helvetica', 'normal');
            doc.text('No. Invoice:', margin, y);
            doc.setFont('helvetica', 'bold');
            doc.text(inv.invoiceNumber, margin + 35, y);
            doc.setFont('helvetica', 'normal');
            doc.text('Tanggal:', pageWidth / 2 + 10, y);
            doc.setFont('helvetica', 'bold');
            doc.text(formatDate(inv.date), pageWidth / 2 + 35, y);

            y += 10;
            doc.setFont('helvetica', 'normal');
            doc.text('Kepada:', margin, y);
            y += 7;
            doc.setFont('helvetica', 'bold');
            doc.setFontSize(12);
            doc.text(inv.customerName, margin, y);
            y += 7;
            doc.setFontSize(10);
            doc.setFont('helvetica', 'normal');
            if (inv.company) { doc.text(inv.company, margin, y); y += 6; }
            doc.text(inv.email, margin, y);

            // Divider
            y += 12;
            doc.setDrawColor(226, 232, 240);
            doc.setLineWidth(0.5);
            doc.line(margin, y, pageWidth - margin, y);

            // Table header
            y += 10;
            doc.setFillColor(248, 250, 252);
            doc.rect(margin, y - 5, pageWidth - margin * 2, 10, 'F');
            doc.setFont('helvetica', 'bold');
            doc.setFontSize(9);
            doc.text('No', margin + 3, y + 2);
            doc.text('Deskripsi', margin + 15, y + 2);
            doc.text('Harga', pageWidth - margin - 40, y + 2, { align: 'right' });

            // Table row
            y += 15;
            doc.setFont('helvetica', 'normal');
            doc.text('1', margin + 3, y);
            doc.text(inv.service || 'Jasa Pembuatan Website', margin + 15, y);
            doc.text(formatCurrency(inv.price), pageWidth - margin - 40, y, { align: 'right' });

            // Divider
            y += 10;
            doc.line(pageWidth - margin - 80, y, pageWidth - margin, y);

            // Total
            y += 10;
            doc.setFontSize(9);
            doc.setFont('helvetica', 'normal');
            doc.text('Subtotal:', pageWidth - margin - 80, y);
            doc.text(formatCurrency(inv.subtotal), pageWidth - margin, y, { align: 'right' });

            y += 7;
            doc.setFont('helvetica', 'bold');
            doc.setFontSize(12);
            doc.text('Total:', pageWidth - margin - 80, y);
            doc.text(formatCurrency(inv.total), pageWidth - margin, y, { align: 'right' });

            // Payment info
            y += 20;
            doc.setDrawColor(226, 232, 240);
            doc.line(margin, y, pageWidth - margin, y);
            y += 10;
            doc.setFontSize(9);
            doc.setFont('helvetica', 'bold');
            doc.text('Informasi Pembayaran:', margin, y);
            y += 7;
            doc.setFont('helvetica', 'normal');
            doc.text(settings.bankAccount || '-', margin, y);

            // Footer
            const footerY = doc.internal.pageSize.getHeight() - 20;
            doc.setDrawColor(226, 232, 240);
            doc.line(margin, footerY - 5, pageWidth - margin, footerY - 5);
            doc.setFontSize(8);
            doc.setTextColor(148, 163, 184);
            doc.text(settings.invoiceFooter || 'Terima kasih atas kepercayaan Anda.', margin, footerY);

            doc.save(`${inv.invoiceNumber}.pdf`);
            addToast('Invoice berhasil diunduh.', 'success');
        } catch {
            addToast('Gagal mengunduh invoice.', 'error');
        }
    }, [settings, addToast]);

    const handleDelete = useCallback((id: string) => {
        deleteInvoice(id);
        addToast('Invoice berhasil dihapus.', 'success');
    }, [deleteInvoice, addToast]);

    return (
        <div className="page-manager">
            <MotionDiv animation="fadeUp" className="manager-header">
                <div>
                    <h1 className="manager-title">Invoices</h1>
                    <p className="manager-subtitle">Kelola dan unduh invoice.</p>
                </div>
            </MotionDiv>

            <MotionDiv animation="fadeUp" delay={0.1} className="manager-table-wrapper">
                <table className="manager-table">
                    <thead>
                        <tr>
                            <th>No. Invoice</th>
                            <th>Customer</th>
                            <th>Service</th>
                            <th>Total</th>
                            <th>Tanggal</th>
                            <th>Aksi</th>
                        </tr>
                    </thead>
                    <tbody>
                        {sortedInvoices.length === 0 && (
                            <tr><td colSpan={6} className="manager-table-empty">Belum ada invoice. Buat invoice dari halaman Orders.</td></tr>
                        )}
                        {sortedInvoices.map(inv => (
                            <tr key={inv.id}>
                                <td className="manager-table-invoice">{inv.invoiceNumber}</td>
                                <td>
                                    <div className="manager-customer">
                                        <span className="manager-customer-name">{inv.customerName}</span>
                                        <span className="manager-customer-email">{inv.company}</span>
                                    </div>
                                </td>
                                <td><span className="manager-badge">{inv.service}</span></td>
                                <td className="manager-table-price">{formatCurrency(inv.total)}</td>
                                <td className="manager-table-date">{formatDate(inv.date)}</td>
                                <td>
                                    <div className="manager-actions">
                                        <button onClick={() => handleDownloadPDF(inv)} title="Download PDF" aria-label="Download PDF">
                                            <DownloadIcon size={16} />
                                        </button>
                                        <button onClick={() => handleDelete(inv.id)} title="Hapus" aria-label="Hapus" className="manager-action-danger">
                                            <TrashIcon size={16} />
                                        </button>
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </MotionDiv>
        </div>
    );
}