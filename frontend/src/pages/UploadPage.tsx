import React, { useState, useRef, useCallback } from 'react';
import { Upload, FileText, CheckCircle, XCircle, Trash2, Info, Download } from 'lucide-react';
import { useData } from '../contexts/DataContext';
import Header from '../components/Layout/Header';

const ACCEPTED = '.csv,.xlsx,.xls';

const SAMPLE_CSV = `date,patient_id,patient_name,age,gender,diagnosis,service_type,doctor,revenue,expenses,payment_type,is_new_patient
2024-01-15,P001,Alice Johnson,34,Female,Hypertension,Cardiology,Dr. Smith,250,80,Insurance,Y
2024-01-16,P002,Bob Mensah,52,Male,Type 2 Diabetes,General Consultation,Dr. Asante,180,60,Cash,N
2024-01-17,P003,Carol Owusu,28,Female,Upper Resp. Infection,General Consultation,Dr. Boateng,150,45,Credit/Debit,Y
2024-01-18,P004,David Acheampong,67,Male,Lower Back Pain,Orthopedics,Dr. Anane,320,100,Insurance,N
2024-01-22,P005,Esi Amponsah,41,Female,Migraine,Neurology,Dr. Ofori,280,90,Insurance,Y
2024-02-03,P006,Frank Adjei,19,Male,Asthma,Pediatrics,Dr. Sarpong,200,65,Cash,Y
2024-02-10,P001,Alice Johnson,34,Female,Hypertension,Cardiology,Dr. Smith,250,80,Insurance,N
2024-02-14,P007,Grace Amoah,55,Female,Thyroid Disorder,General Consultation,Dr. Asante,190,60,Insurance,Y`;

function downloadSampleCSV() {
  const blob = new Blob([SAMPLE_CSV], { type: 'text/csv' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url; a.download = 'sample_polyclinic_data.csv';
  a.click(); URL.revokeObjectURL(url);
}

export default function UploadPage() {
  const { uploadFile, uploadStatus, clearData, isLoading } = useData();
  const [dragActive, setDragActive] = useState(false);
  const [uploadResult, setUploadResult] = useState<{ rows: number; columns: string[] } | null>(null);
  const [error, setError] = useState('');
  const fileRef = useRef<HTMLInputElement>(null);

  const processFile = useCallback(async (file: File) => {
    setError('');
    setUploadResult(null);
    try {
      const result = await uploadFile(file);
      setUploadResult(result);
    } catch (err: any) {
      setError(err?.response?.data?.error || err?.message || 'Upload failed. Please try again.');
    }
  }, [uploadFile]);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault(); setDragActive(false);
    const file = e.dataTransfer.files[0];
    if (file) processFile(file);
  }, [processFile]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) processFile(file);
    e.target.value = '';
  };

  const handleClear = async () => {
    await clearData();
    setUploadResult(null);
    setError('');
  };

  return (
    <div>
      <Header title="Upload Data" subtitle="Import your clinic records for instant analysis" />

      <div className="p-8 max-w-4xl mx-auto space-y-6">

        {/* Active upload info */}
        {uploadStatus.hasData && (
          <div className="card p-5 border-emerald-200 bg-emerald-50">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-emerald-100 flex items-center justify-center">
                  <CheckCircle className="w-5 h-5 text-emerald-600" />
                </div>
                <div>
                  <p className="text-emerald-800 font-semibold text-sm">Data active: <span className="font-bold">{uploadStatus.filename}</span></p>
                  <p className="text-emerald-600 text-xs mt-0.5">{uploadStatus.rows.toLocaleString()} records · Uploaded {uploadStatus.uploadedAt ? new Date(uploadStatus.uploadedAt).toLocaleString() : ''}</p>
                </div>
              </div>
              <button onClick={handleClear} className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm text-red-600 hover:bg-red-50 border border-red-200 transition-colors">
                <Trash2 className="w-3.5 h-3.5" />
                Clear
              </button>
            </div>
          </div>
        )}

        {/* Drop zone */}
        <div
          className={`drop-zone ${dragActive ? 'active' : ''} ${isLoading ? 'opacity-60 pointer-events-none' : ''}`}
          onDragOver={e => { e.preventDefault(); setDragActive(true); }}
          onDragLeave={() => setDragActive(false)}
          onDrop={handleDrop}
          onClick={() => fileRef.current?.click()}
        >
          <input ref={fileRef} type="file" accept={ACCEPTED} onChange={handleChange} className="hidden" />

          {isLoading ? (
            <div className="flex flex-col items-center gap-4">
              <div className="w-16 h-16 rounded-full border-4 border-indigo-200 border-t-indigo-600 animate-spin" />
              <p className="text-indigo-600 font-semibold">Processing your data...</p>
              <p className="text-slate-500 text-sm">Analysing records and building insights</p>
            </div>
          ) : (
            <div className="flex flex-col items-center gap-4">
              <div className="w-20 h-20 rounded-3xl bg-indigo-50 border-2 border-dashed border-indigo-200 flex items-center justify-center group-hover:border-indigo-400 transition-colors">
                <Upload className="w-9 h-9 text-indigo-400" />
              </div>
              <div>
                <p className="text-slate-800 font-bold text-lg">Drop your file here</p>
                <p className="text-slate-500 text-sm mt-1">or <span className="text-indigo-600 font-semibold underline cursor-pointer">click to browse</span></p>
              </div>
              <div className="flex items-center gap-2">
                {['CSV', 'XLSX', 'XLS'].map(f => (
                  <span key={f} className="px-2.5 py-1 rounded-lg bg-slate-100 text-slate-600 text-xs font-semibold">{f}</span>
                ))}
              </div>
              <p className="text-slate-400 text-xs">Maximum file size: 20MB</p>
            </div>
          )}
        </div>

        {/* Upload result */}
        {uploadResult && !isLoading && (
          <div className="card p-5 border-indigo-100 bg-indigo-50">
            <div className="flex items-start gap-3">
              <CheckCircle className="w-5 h-5 text-indigo-600 flex-shrink-0 mt-0.5" />
              <div className="flex-1">
                <p className="text-indigo-800 font-bold">Upload successful!</p>
                <p className="text-indigo-600 text-sm mt-0.5">{uploadResult.rows.toLocaleString()} records processed</p>
                <div className="flex flex-wrap gap-1.5 mt-3">
                  {uploadResult.columns.map(col => (
                    <span key={col} className="px-2 py-0.5 rounded bg-white border border-indigo-200 text-indigo-700 text-xs font-medium">{col}</span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Error */}
        {error && (
          <div className="card p-5 border-red-200 bg-red-50">
            <div className="flex items-start gap-3">
              <XCircle className="w-5 h-5 text-red-500 flex-shrink-0 mt-0.5" />
              <div>
                <p className="text-red-700 font-semibold">Upload failed</p>
                <p className="text-red-600 text-sm mt-0.5">{error}</p>
              </div>
            </div>
          </div>
        )}

        {/* Format guide */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          <div className="card p-6">
            <div className="flex items-center gap-2 mb-4">
              <Info className="w-4.5 h-4.5 w-[18px] h-[18px] text-indigo-500" />
              <h3 className="font-bold text-slate-900">Expected Columns</h3>
            </div>
            <div className="space-y-2">
              {[
                ['date', 'Record date (YYYY-MM-DD)', true],
                ['patient_id', 'Unique patient identifier', true],
                ['revenue', 'Service revenue amount', true],
                ['expenses', 'Associated expenses', false],
                ['diagnosis', 'Medical diagnosis', false],
                ['service_type', 'Service category', false],
                ['age', 'Patient age', false],
                ['gender', 'Patient gender', false],
                ['payment_type', 'Cash / Insurance / Card', false],
                ['is_new_patient', 'Y / N or 1 / 0', false],
              ].map(([col, desc, req]) => (
                <div key={col as string} className="flex items-start gap-2">
                  <span className={`flex-shrink-0 px-1.5 py-0.5 rounded text-xs font-mono font-bold ${req ? 'bg-indigo-100 text-indigo-700' : 'bg-slate-100 text-slate-600'}`}>{col}</span>
                  <span className="text-slate-500 text-xs pt-0.5">{desc}</span>
                  {req && <span className="text-red-400 text-xs">*</span>}
                </div>
              ))}
            </div>
            <p className="text-slate-400 text-xs mt-3"><span className="text-red-400">*</span> Required</p>
          </div>

          <div className="card p-6">
            <div className="flex items-center gap-2 mb-4">
              <FileText className="w-4.5 h-4.5 w-[18px] h-[18px] text-indigo-500" />
              <h3 className="font-bold text-slate-900">Sample Data</h3>
            </div>
            <p className="text-slate-500 text-sm mb-4 leading-relaxed">
              Download a sample CSV file to see the exact format expected. You can fill it with your clinic data and upload directly.
            </p>
            <button
              onClick={downloadSampleCSV}
              className="btn-secondary w-full gap-2"
            >
              <Download className="w-4 h-4" />
              Download Sample CSV
            </button>
            <div className="mt-4 p-3 rounded-xl bg-slate-50 border border-slate-100 overflow-auto">
              <p className="text-xs font-mono text-slate-500 leading-relaxed whitespace-pre">
                {'date,patient_id,age,gender,...\n2024-01-15,P001,34,Female,...\n2024-01-16,P002,52,Male,...'}
              </p>
            </div>
            <div className="mt-4 p-3 rounded-xl bg-amber-50 border border-amber-100">
              <p className="text-amber-700 text-xs font-medium">Column names are flexible — the system auto-detects common variations like "service", "service_type", "department".</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
