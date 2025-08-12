import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';
import { ProblemService } from '../services/api.js';
import toast from 'react-hot-toast';

export default function ProgressReportButton({ className = '' }) {
  const generatePdf = async () => {
    try {
      const [stats, list] = await Promise.all([
        ProblemService.stats(),
        ProblemService.list({ page: 1, limit: 1000 }),
      ]);

      const solvedCount = stats.solved.true;
      const unsolvedCount = stats.solved.false;
      const needsReview = stats.review.true;
      const noReview = stats.review.false;

      const doc = new jsPDF();

      doc.setFontSize(18);
      doc.text('LeetCode Tracker - Progress Report', 14, 18);

      doc.setFontSize(11);
      doc.text(`Generated: ${new Date().toLocaleString()}`, 14, 26);

      doc.setFontSize(12);
      doc.text('Overview', 14, 36);
      autoTable(doc, {
        startY: 40,
        head: [['Metric', 'Count']],
        body: [
          ['Solved', solvedCount],
          ['Unsolved', unsolvedCount],
          ['Needs Review', needsReview],
          ['No Review', noReview],
          ['Total', solvedCount + unsolvedCount],
        ],
        theme: 'striped',
        styles: { fontSize: 10 },
      });

      const langStartY = doc.lastAutoTable.finalY + 8;
      doc.text('By Language', 14, langStartY);
      autoTable(doc, {
        startY: langStartY + 4,
        head: [['Language', 'Solutions']],
        body: stats.language.map((l) => [l.language, l.count]),
        theme: 'striped',
        styles: { fontSize: 10 },
      });

      const tableStartY = doc.lastAutoTable.finalY + 8;
      doc.text('Problems', 14, tableStartY);
      autoTable(doc, {
        startY: tableStartY + 4,
        head: [['#', 'Title', 'Difficulty', 'Solved', 'Needs Review', 'Date']],
        body: (list.items || []).map((p) => [
          String(p.problemNumber),
          p.title,
          p.difficulty,
          p.solved ? 'Yes' : 'No',
          p.needsReview ? 'Yes' : 'No',
          p.dateSolved ? new Date(p.dateSolved).toLocaleDateString() : '-',
        ]),
        theme: 'striped',
        styles: { fontSize: 9 },
        headStyles: { fillColor: [16, 185, 129] },
      });

      doc.save('leetcode-progress.pdf');
      toast.success('Report downloaded');
    } catch (e) {
      toast.error('Failed to generate report');
    }
  };

  return (
    <button onClick={generatePdf} className={`btn btn-secondary ${className}`}>Generate Progress PDF</button>
  );
}


