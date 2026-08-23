import jsPDF from 'jspdf';
import 'jspdf-autotable';

/**
 * PDF Receipt Generator for ParkSphere AI
 */
export const generateReceiptPDF = (receiptData) => {
  const doc = new jsPDF();

  // Palette Colors
  const oceanBlue = '#6E8E99';
  const textDark = '#2F2F2F';
  const textSub = '#6B7280';

  // Header Banner
  doc.setFillColor(110, 142, 153); // #6E8E99
  doc.rect(0, 0, 210, 36, 'F');

  // Title text
  doc.setTextColor(255, 255, 255);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(22);
  doc.text('ParkSphere AI', 14, 22);

  doc.setFontSize(10);
  doc.setFont('helvetica', 'normal');
  doc.text('Intelligent Parking Receipt & Invoice', 14, 29);

  doc.text(`Receipt ID: ${receiptData.receiptId || 'RCP-' + Math.floor(Math.random()*90000+10000)}`, 140, 22);
  doc.text(`Date: ${new Date().toLocaleDateString('en-IN', { dateStyle: 'medium' })}`, 140, 29);

  // Divider Line
  doc.setDrawColor(232, 228, 223);
  doc.setLineWidth(0.5);
  doc.line(14, 45, 196, 45);

  // Section 1: Customer & Vehicle Information
  doc.setTextColor(47, 47, 47);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(12);
  doc.text('Vehicle & Parking Details', 14, 54);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(10);
  doc.setTextColor(107, 114, 128);

  const leftX = 14;
  const rightX = 110;
  let currY = 64;

  doc.text(`Vehicle Number:`, leftX, currY);
  doc.setFont('helvetica', 'bold');
  doc.setTextColor(47, 47, 47);
  doc.text(`${receiptData.vehicleNumber}`, leftX + 35, currY);

  doc.setFont('helvetica', 'normal');
  doc.setTextColor(107, 114, 128);
  doc.text(`Slot Allocated:`, rightX, currY);
  doc.setFont('helvetica', 'bold');
  doc.setTextColor(47, 47, 47);
  doc.text(`${receiptData.slotNumber}`, rightX + 35, currY);

  currY += 8;
  doc.setFont('helvetica', 'normal');
  doc.setTextColor(107, 114, 128);
  doc.text(`Owner Name:`, leftX, currY);
  doc.setFont('helvetica', 'bold');
  doc.setTextColor(47, 47, 47);
  doc.text(`${receiptData.ownerName || 'Guest User'}`, leftX + 35, currY);

  doc.setFont('helvetica', 'normal');
  doc.setTextColor(107, 114, 128);
  doc.text(`Vehicle Type:`, rightX, currY);
  doc.setFont('helvetica', 'bold');
  doc.setTextColor(47, 47, 47);
  doc.text(`${receiptData.vehicleType}`, rightX + 35, currY);

  currY += 8;
  doc.setFont('helvetica', 'normal');
  doc.setTextColor(107, 114, 128);
  doc.text(`Entry Time:`, leftX, currY);
  doc.setFont('helvetica', 'bold');
  doc.setTextColor(47, 47, 47);
  doc.text(`${new Date(receiptData.entryTime).toLocaleString()}`, leftX + 35, currY);

  doc.setFont('helvetica', 'normal');
  doc.setTextColor(107, 114, 128);
  doc.text(`Exit Time:`, rightX, currY);
  doc.setFont('helvetica', 'bold');
  doc.setTextColor(47, 47, 47);
  doc.text(`${new Date(receiptData.exitTime || Date.now()).toLocaleString()}`, rightX + 35, currY);

  currY += 8;
  doc.setFont('helvetica', 'normal');
  doc.setTextColor(107, 114, 128);
  doc.text(`Total Duration:`, leftX, currY);
  doc.setFont('helvetica', 'bold');
  doc.setTextColor(47, 47, 47);
  doc.text(`${receiptData.durationFormatted || 'N/A'}`, leftX + 35, currY);

  doc.setFont('helvetica', 'normal');
  doc.setTextColor(107, 114, 128);
  doc.text(`Payment Method:`, rightX, currY);
  doc.setFont('helvetica', 'bold');
  doc.setTextColor(47, 47, 47);
  doc.text(`${receiptData.paymentMethod || 'UPI / QR'}`, rightX + 35, currY);

  // Billing Breakdown Table
  currY += 15;
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(12);
  doc.text('Fee Calculation Summary', 14, currY);

  currY += 5;

  const tableBody = [
    ['Base Parking Charge', `Rs. ${receiptData.baseFee || receiptData.totalFee}`],
    ['EV Charging / Off-Peak Discount', `Rs. -${receiptData.discount || 0}`],
    ['Overstay Penalty Charge', `Rs. +${receiptData.overstayPenalty || 0}`],
    ['Total Amount Paid', `Rs. ${receiptData.totalFee}`]
  ];

  doc.autoTable({
    startY: currY,
    head: [['Description', 'Amount (INR)']],
    body: tableBody,
    headStyles: {
      fillColor: [110, 142, 153],
      textColor: [255, 255, 255],
      fontStyle: 'bold'
    },
    alternateRowStyles: {
      fillColor: [250, 248, 245]
    },
    styles: {
      fontSize: 10,
      cellPadding: 4
    },
    margin: { left: 14, right: 14 }
  });

  const finalY = doc.lastAutoTable.finalY + 20;

  // Footer Note
  doc.setFillColor(244, 247, 248);
  doc.roundedRect(14, finalY, 182, 25, 3, 3, 'F');

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9);
  doc.setTextColor(110, 142, 153);
  doc.text('Thank you for choosing ParkSphere AI!', 20, finalY + 10);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8);
  doc.setTextColor(107, 114, 128);
  doc.text('This digital ticket is verified by ParkSphere AI Security Node. Keep this receipt for gate access.', 20, finalY + 18);

  // Save the PDF
  doc.save(`ParkSphere_Receipt_${receiptData.vehicleNumber.replace(/\s+/g, '_')}.pdf`);
};

export const exportHistoryToCSV = (historyData) => {
  if (!historyData || historyData.length === 0) return;

  const headers = ['Receipt ID', 'Vehicle Number', 'Owner Name', 'Vehicle Type', 'Slot', 'Entry Time', 'Exit Time', 'Duration', 'Total Fee (INR)', 'Payment Method'];
  const rows = historyData.map(h => [
    h.receiptId,
    `"${h.vehicleNumber}"`,
    `"${h.ownerName}"`,
    h.vehicleType,
    h.slotNumber,
    `"${new Date(h.entryTime).toLocaleString()}"`,
    `"${new Date(h.exitTime).toLocaleString()}"`,
    `"${h.durationFormatted}"`,
    h.totalFee,
    h.paymentMethod
  ]);

  const csvContent = 'data:text/csv;charset=utf-8,' + [headers.join(','), ...rows.map(e => e.join(','))].join('\n');
  const encodedUri = encodeURI(csvContent);
  const link = document.createElement('a');
  link.setAttribute('href', encodedUri);
  link.setAttribute('download', `ParkSphere_Parking_History_${new Date().toISOString().slice(0,10)}.csv`);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
};
