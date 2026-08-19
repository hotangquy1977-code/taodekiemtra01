import { TestResult } from '../types';

/**
 * Utility to export student test history to an Excel-compatible CSV file with UTF-8 BOM.
 * Opens seamlessly in Microsoft Excel, Google Sheets, etc. with full Vietnamese accents.
 */
export function exportTestHistoryToExcel(history: TestResult[], customFilename?: string) {
  if (!history || history.length === 0) {
    alert('Không có dữ liệu lịch sử để xuất file Excel!');
    return;
  }

  // Format time in seconds to mm:ss
  const formatTime = (secs: number) => {
    const mins = Math.floor(secs / 60);
    const remainderSecs = secs % 60;
    return `${mins < 10 ? '0' : ''}${mins}:${remainderSecs < 10 ? '0' : ''}${remainderSecs}`;
  };

  // Helper to escape special characters in CSV cells
  const escapeCsv = (val: string | number | undefined | null) => {
    if (val === undefined || val === null) return '""';
    const str = String(val).replace(/"/g, '""');
    return `"${str}"`;
  };

  // CSV Columns Header
  const headers = [
    'STT',
    'Mã Bài Thi',
    'Ngày Giờ Nộp Bài',
    'Họ Và Tên Học Sinh',
    'Lớp',
    'Nội Dung Bài Kiểm Tra',
    'Số Câu Đúng',
    'Tổng Số Câu',
    'Tỷ Lệ (%)',
    'Xếp Loại',
    'Mức Nhận Biết (Đúng/Tổng)',
    'Mức Thông Hiểu (Đúng/Tổng)',
    'Mức Vận Dụng (Đúng/Tổng)',
    'Thời Gian Làm Bài',
    'Nhận Xét Từ GV Dương Đoàn'
  ];

  const rows: string[][] = [];

  history.forEach((item, index) => {
    const nhanBietStr = `${item.breakdown?.nhanBiet?.correct || 0}/${item.breakdown?.nhanBiet?.total || 0}`;
    const thongHieuStr = `${item.breakdown?.thongHieu?.correct || 0}/${item.breakdown?.thongHieu?.total || 0}`;
    const vanDungStr = `${item.breakdown?.vanDung?.correct || 0}/${item.breakdown?.vanDung?.total || 0}`;

    rows.push([
      String(index + 1),
      item.id,
      item.completedAt,
      item.studentName,
      item.className,
      item.unitName,
      String(item.correctAnswers),
      String(item.totalQuestions),
      `${item.scorePercentage}%`,
      item.gradeLabel,
      nhanBietStr,
      thongHieuStr,
      vanDungStr,
      formatTime(item.timeSpentSeconds),
      item.teacherComments?.summary || ''
    ]);
  });

  // Construct CSV content with UTF-8 BOM (\uFEFF) for Excel
  const csvContent =
    '\uFEFF' +
    headers.map(escapeCsv).join(',') +
    '\n' +
    rows.map((row) => row.map(escapeCsv).join(',')).join('\n');

  // Create downloadable file
  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');

  const now = new Date();
  const dateStr = `${now.getFullYear()}${String(now.getMonth() + 1).padStart(2, '0')}${String(now.getDate()).padStart(2, '0')}_${String(now.getHours()).padStart(2, '0')}${String(now.getMinutes()).padStart(2, '0')}`;
  const filename = customFilename || `Lich_Su_Bai_Lam_Hoc_Sinh_TiengAnh10_${dateStr}.csv`;

  link.setAttribute('href', url);
  link.setAttribute('download', filename);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
