import { useState } from 'react';
import { Upload, FileText, AlertCircle } from 'lucide-react';
import type { IntegratedData, LifeEvent, CashFlow, BalanceSheet } from '../types';
import {
  loadCSVFile,
  validateLifeEventData,
  validateCashFlowData,
  validateBalanceSheetData
} from '../utils/dataParser';

interface FileUploadSectionProps {
  onDataLoaded: (data: IntegratedData) => void;
}

export default function FileUploadSection({ onDataLoaded }: FileUploadSectionProps) {
  const [files, setFiles] = useState<{
    lifeEvent: File | null;
    cashFlow: File | null;
    balanceSheet: File | null;
  }>({
    lifeEvent: null,
    cashFlow: null,
    balanceSheet: null
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleFileChange = (type: 'lifeEvent' | 'cashFlow' | 'balanceSheet', file: File | null) => {
    setFiles(prev => ({ ...prev, [type]: file }));
    setError(null);
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
  };

  const handleDrop = (type: 'lifeEvent' | 'cashFlow' | 'balanceSheet') =>
    (e: React.DragEvent) => {
      e.preventDefault();
      e.stopPropagation();

      const file = e.dataTransfer.files[0];
      if (file && file.type === 'text/csv') {
        handleFileChange(type, file);
      } else {
        setError('CSVファイルのみアップロード可能です');
      }
    };

  const handleLoadData = async () => {
    if (!files.lifeEvent || !files.cashFlow || !files.balanceSheet) {
      setError('3つのCSVファイルをすべてアップロードしてください');
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const [lifeEvents, cashFlows, balanceSheets] = await Promise.all([
        loadCSVFile<LifeEvent>(files.lifeEvent),
        loadCSVFile<CashFlow>(files.cashFlow),
        loadCSVFile<BalanceSheet>(files.balanceSheet)
      ]);

      validateLifeEventData(lifeEvents);
      validateCashFlowData(cashFlows);
      validateBalanceSheetData(balanceSheets);

      onDataLoaded({
        lifeEvents,
        cashFlows,
        balanceSheets
      });
    } catch (err) {
      setError(err instanceof Error ? err.message : 'データ読み込みエラー');
    } finally {
      setLoading(false);
    }
  };

  const FileDropZone = ({
    type,
    title,
    file
  }: {
    type: 'lifeEvent' | 'cashFlow' | 'balanceSheet';
    title: string;
    file: File | null
  }) => (
    <div
      onDragOver={handleDragOver}
      onDrop={handleDrop(type)}
      className={`border-2 border-dashed rounded-lg p-8 text-center transition-colors ${
        file ? 'border-primary-green bg-green-50' : 'border-gray-300 hover:border-primary-blue'
      }`}
    >
      <div className="flex flex-col items-center">
        {file ? (
          <>
            <FileText className="w-12 h-12 text-primary-green mb-2" />
            <p className="text-sm font-medium text-gray-900">{file.name}</p>
            <p className="text-xs text-gray-500 mt-1">
              {(file.size / 1024).toFixed(1)} KB
            </p>
          </>
        ) : (
          <>
            <Upload className="w-12 h-12 text-gray-400 mb-2" />
            <p className="text-sm font-medium text-gray-900 mb-1">{title}</p>
            <p className="text-xs text-gray-500">
              ドラッグ&ドロップまたはクリックしてファイルを選択
            </p>
          </>
        )}
      </div>
      <input
        type="file"
        accept=".csv"
        onChange={(e) => handleFileChange(type, e.target.files?.[0] || null)}
        className="hidden"
        id={`file-${type}`}
      />
      <label
        htmlFor={`file-${type}`}
        className="mt-4 inline-block px-4 py-2 bg-white border border-gray-300 rounded-md text-sm font-medium text-gray-700 hover:bg-gray-50 cursor-pointer"
      >
        ファイルを選択
      </label>
    </div>
  );

  return (
    <div className="bg-white rounded-lg shadow-md p-8">
      <h2 className="text-2xl font-semibold text-gray-900 mb-6">
        CSVファイルのアップロード
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
        <FileDropZone
          type="lifeEvent"
          title="ライフイベント表"
          file={files.lifeEvent}
        />
        <FileDropZone
          type="cashFlow"
          title="キャッシュフロー表"
          file={files.cashFlow}
        />
        <FileDropZone
          type="balanceSheet"
          title="バランスシート"
          file={files.balanceSheet}
        />
      </div>

      {error && (
        <div className="bg-red-50 border border-red-200 rounded-md p-4 mb-6 flex items-start">
          <AlertCircle className="w-5 h-5 text-red-500 mr-2 flex-shrink-0 mt-0.5" />
          <p className="text-sm text-red-700">{error}</p>
        </div>
      )}

      <button
        onClick={handleLoadData}
        disabled={loading || !files.lifeEvent || !files.cashFlow || !files.balanceSheet}
        className={`w-full py-3 px-6 rounded-md font-medium text-white transition-colors ${
          loading || !files.lifeEvent || !files.cashFlow || !files.balanceSheet
            ? 'bg-gray-300 cursor-not-allowed'
            : 'bg-primary-blue hover:bg-blue-700'
        }`}
      >
        {loading ? 'データ読み込み中...' : 'データを読み込む'}
      </button>
    </div>
  );
}
