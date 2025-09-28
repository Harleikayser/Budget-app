import React, { useState, useCallback } from 'react';
import PageTitle from '../components/PageTitle';
import { Button } from '../components/ui/Button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/Card';
import { FileUp } from '../components/icons/FileUp';
import { Spinner } from '../components/ui/Spinner';
import { uploadGLFile } from '../services/api';

const GLImport: React.FC = () => {
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [status, setStatus] = useState<'idle' | 'uploading' | 'success' | 'error'>('idle');
  const [message, setMessage] = useState('');
  const [summary, setSummary] = useState<any>(null);

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    if (event.target.files && event.target.files[0]) {
      setSelectedFile(event.target.files[0]);
      setStatus('idle');
      setMessage('');
      setSummary(null);
    }
  };

  const handleUpload = useCallback(async () => {
    if (!selectedFile) return;

    setStatus('uploading');
    try {
      const result = await uploadGLFile(selectedFile);
      setStatus('success');
      setMessage(result.message);
      setSummary(result.summary);
    } catch (error: any) {
      setStatus('error');
      setMessage(error.message || 'An unknown error occurred.');
      setSummary(null);
    }
  }, [selectedFile]);

  return (
    <>
      <PageTitle title="GL Import" subtitle="Upload your General Ledger file (CSV or XLSX)." />
      
      <Card className="max-w-xl mx-auto">
        <CardHeader>
          <CardTitle>Upload General Ledger</CardTitle>
          <CardDescription>Select a file from your computer to import transactions.</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col items-center space-y-4">
            <label htmlFor="file-upload" className="w-full flex flex-col items-center justify-center px-6 py-10 border-2 border-dashed rounded-lg cursor-pointer hover:border-primary transition-colors">
              <FileUp className="w-10 h-10 text-gray-400" />
              <span className="mt-2 text-sm text-muted-foreground">
                {selectedFile ? selectedFile.name : 'Click to browse or drag & drop'}
              </span>
              <input id="file-upload" name="file-upload" type="file" className="sr-only" onChange={handleFileChange} accept=".csv, application/vnd.openxmlformats-officedocument.spreadsheetml.sheet, application/vnd.ms-excel" />
            </label>
            
            <Button onClick={handleUpload} disabled={!selectedFile || status === 'uploading'} className="w-full">
              {status === 'uploading' ? (
                <>
                  <Spinner className="w-4 h-4 mr-2" />
                  Processing...
                </>
              ) : 'Upload and Process File'}
            </Button>
            
            {status !== 'idle' && (
              <div className="mt-4 p-4 w-full rounded-md text-sm text-center">
                {status === 'uploading' && <p className="text-blue-600">Uploading and processing file, this may take a moment...</p>}
                {status === 'success' && (
                  <div className="text-green-700 bg-green-50 p-4 rounded-md">
                    <p className="font-bold">{message}</p>
                    {summary && (
                      <ul className="mt-2 list-disc list-inside text-left">
                        <li>Rows Processed: {summary.rows_processed}</li>
                        <li>New Entries Created: {summary.new_entries}</li>
                        <li>Existing Entries Updated: {summary.updated_entries}</li>
                      </ul>
                    )}
                  </div>
                )}
                {status === 'error' && <p className="text-red-700 bg-red-50 p-4 rounded-md font-semibold">{message}</p>}
              </div>
            )}
          </div>
        </CardContent>
      </Card>
    </>
  );
};

export default GLImport;
