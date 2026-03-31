import { useState, useEffect, useRef } from 'react';
import { useSearchParams } from 'react-router-dom';
import { reports as reportsApi, weeks as weeksApi } from '../services/api';
import { SECTIONS } from '../config/sections';
import { Printer, FileDown, Calendar, Building2, Loader2 } from 'lucide-react';
import {
  Document, Packer, Paragraph, Table, TableRow, TableCell,
  WidthType, TextRun, AlignmentType, HeadingLevel, BorderStyle
} from 'docx';
import { saveAs } from 'file-saver';

export default function ReportPreview() {
  const [searchParams] = useSearchParams();
  const [weeksList, setWeeksList] = useState([]);
  const [selectedWeekId, setSelectedWeekId] = useState(searchParams.get('weekId') || '');
  const [reportData, setReportData] = useState(null);
  const [loading, setLoading] = useState(false);
  const printRef = useRef(null);

  useEffect(() => {
    weeksApi.list().then(setWeeksList).catch(console.error);
  }, []);

  useEffect(() => {
    if (selectedWeekId) loadReport();
  }, [selectedWeekId]);

  useEffect(() => {
    if (!selectedWeekId && weeksList.length > 0) {
      setSelectedWeekId(String(weeksList[0].id));
    }
  }, [weeksList]);

  const loadReport = async () => {
    setLoading(true);
    try {
      const data = await reportsApi.get(selectedWeekId);
      setReportData(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handlePrint = () => window.print();

  const exportDocx = async () => {
    if (!reportData) return;
    const { week, sections } = reportData;

    const children = [];

    // Header
    children.push(
      new Paragraph({ alignment: AlignmentType.CENTER, spacing: { after: 100 },
        children: [new TextRun({ text: week.college_name || 'College Name', bold: true, size: 32, font: 'Times New Roman' })] }),
      new Paragraph({ alignment: AlignmentType.CENTER, spacing: { after: 100 },
        children: [new TextRun({ text: week.accreditations || '', size: 20, font: 'Times New Roman', italics: true })] }),
      new Paragraph({ alignment: AlignmentType.CENTER, spacing: { after: 200 },
        children: [new TextRun({ text: week.college_address || '', size: 20, font: 'Times New Roman' })] }),
      new Paragraph({ alignment: AlignmentType.CENTER, spacing: { after: 200 },
        children: [new TextRun({ text: 'WEEKLY REPORT', bold: true, size: 28, font: 'Times New Roman', underline: {} })] }),
      new Paragraph({ spacing: { after: 100 },
        children: [new TextRun({ text: `Week Duration: ${week.week_start} to ${week.week_end}`, size: 22, font: 'Times New Roman' })] }),
      new Paragraph({ spacing: { after: 300 },
        children: [new TextRun({ text: `Department: ${week.department}`, size: 22, font: 'Times New Roman' })] }),
    );

    // Sections
    SECTIONS.forEach(section => {
      const sectionEntries = sections[section.id] || [];

      children.push(
        new Paragraph({
          heading: HeadingLevel.HEADING_2, spacing: { before: 300, after: 150 },
          children: [new TextRun({ text: `${section.id}. ${section.title}`, bold: true, size: 24, font: 'Times New Roman' })]
        })
      );

      if (sectionEntries.length === 0) {
        children.push(new Paragraph({
          spacing: { after: 200 },
          children: [new TextRun({ text: 'Nil', italics: true, size: 22, font: 'Times New Roman' })]
        }));
        return;
      }

      // Create table
      const headerCells = [
        new TableCell({ children: [new Paragraph({ children: [new TextRun({ text: 'S.No', bold: true, size: 20, font: 'Times New Roman' })] })], width: { size: 8, type: WidthType.PERCENTAGE } }),
        ...section.fields.map(f =>
          new TableCell({ children: [new Paragraph({ children: [new TextRun({ text: f.label, bold: true, size: 20, font: 'Times New Roman' })] })],
            width: { size: Math.floor(92 / section.fields.length), type: WidthType.PERCENTAGE } })
        )
      ];

      const dataRows = sectionEntries.map((entry, idx) =>
        new TableRow({
          children: [
            new TableCell({ children: [new Paragraph({ children: [new TextRun({ text: `${idx + 1}`, size: 20, font: 'Times New Roman' })] })] }),
            ...section.fields.map(f =>
              new TableCell({ children: [new Paragraph({ children: [new TextRun({ text: String(entry.data[f.key] || '—'), size: 20, font: 'Times New Roman' })] })] })
            )
          ]
        })
      );

      children.push(
        new Table({
          rows: [new TableRow({ children: headerCells, tableHeader: true }), ...dataRows],
          width: { size: 100, type: WidthType.PERCENTAGE },
        })
      );

      children.push(new Paragraph({ spacing: { after: 200 }, children: [] }));
    });

    const doc = new Document({ sections: [{ children }] });
    const blob = await Packer.toBlob(doc);
    saveAs(blob, `Weekly_Report_${reportData.week.week_start}_${reportData.week.week_end}.docx`);
  };

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Controls - no-print */}
      <div className="no-print flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-white flex items-center gap-2">
            <FileDown size={24} className="text-brand-400" />
            Report Preview
          </h1>
          <p className="text-surface-500 text-sm mt-1">Preview and export weekly report</p>
        </div>
        <div className="flex items-center gap-3 flex-wrap">
          <select
            value={selectedWeekId}
            onChange={e => setSelectedWeekId(e.target.value)}
            className="select-field max-w-xs text-sm"
            id="report-week-selector"
          >
            <option value="">Select Week</option>
            {weeksList.map(w => (
              <option key={w.id} value={w.id}>{w.week_start} — {w.week_end} ({w.department})</option>
            ))}
          </select>
          <button onClick={handlePrint} disabled={!reportData} className="btn-secondary flex items-center gap-2">
            <Printer size={16} />
            Print / PDF
          </button>
          <button onClick={exportDocx} disabled={!reportData} className="btn-primary flex items-center gap-2" id="btn-export-docx">
            <FileDown size={16} />
            Export DOCX
          </button>
        </div>
      </div>

      {/* Report Content */}
      {loading ? (
        <div className="flex items-center justify-center h-64">
          <Loader2 size={32} className="text-brand-500 animate-spin" />
        </div>
      ) : !reportData ? (
        <div className="glass-card p-12 text-center">
          <Calendar size={48} className="text-surface-700 mx-auto mb-3" />
          <p className="text-surface-500">Select a week to preview the report</p>
        </div>
      ) : (
        <div ref={printRef} className="bg-white text-black rounded-2xl shadow-2xl mx-auto max-w-4xl overflow-hidden" style={{ fontFamily: "'Times New Roman', serif" }}>
          {/* Report Header */}
          <div className="bg-gradient-to-b from-blue-50 to-white p-8 text-center border-b-2 border-blue-800">
            <h1 className="text-2xl font-bold text-blue-900 uppercase tracking-wide">
              {reportData.week.college_name || 'College Name'}
            </h1>
            {reportData.week.accreditations && (
              <p className="text-sm text-blue-700 mt-1 italic">{reportData.week.accreditations}</p>
            )}
            {reportData.week.college_address && (
              <p className="text-sm text-gray-600 mt-1">{reportData.week.college_address}</p>
            )}
            <div className="mt-6 inline-block">
              <h2 className="text-xl font-bold text-blue-900 border-b-2 border-blue-900 pb-1 px-4">
                WEEKLY REPORT
              </h2>
            </div>
            <div className="mt-4 text-sm text-gray-700 space-y-1">
              <p><strong>Week Duration:</strong> {reportData.week.week_start} to {reportData.week.week_end}</p>
              <p><strong>Department:</strong> {reportData.week.department}</p>
            </div>
          </div>

          {/* Report Sections */}
          <div className="p-6 space-y-6">
            {SECTIONS.map(section => {
              const sectionEntries = reportData.sections[section.id] || [];
              return (
                <div key={section.id} className="break-inside-avoid">
                  <h3 className="text-base font-bold text-blue-900 mb-2 border-b border-gray-300 pb-1">
                    {section.id}. {section.title}
                  </h3>

                  {sectionEntries.length === 0 ? (
                    <p className="text-sm text-gray-500 italic ml-4">Nil</p>
                  ) : (
                    <div className="overflow-x-auto">
                      <table className="w-full border-collapse text-sm">
                        <thead>
                          <tr className="bg-blue-50">
                            <th className="border border-gray-400 px-3 py-2 text-left font-semibold text-blue-900 w-12">S.No</th>
                            {section.fields.map(f => (
                              <th key={f.key} className="border border-gray-400 px-3 py-2 text-left font-semibold text-blue-900">
                                {f.label}
                              </th>
                            ))}
                          </tr>
                        </thead>
                        <tbody>
                          {sectionEntries.map((entry, idx) => (
                            <tr key={entry.id} className={idx % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
                              <td className="border border-gray-300 px-3 py-2 text-center">{idx + 1}</td>
                              {section.fields.map(f => (
                                <td key={f.key} className="border border-gray-300 px-3 py-2">
                                  {entry.data[f.key] || '—'}
                                </td>
                              ))}
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Footer */}
          <div className="p-6 border-t-2 border-blue-800 bg-blue-50 text-center">
            <p className="text-xs text-gray-500">
              Generated by Synergia — Collaborative Weekly Report Management System
            </p>
            <p className="text-xs text-gray-400 mt-0.5">
              Report generated on {new Date().toLocaleDateString('en-IN', { day: '2-digit', month: 'long', year: 'numeric' })}
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
