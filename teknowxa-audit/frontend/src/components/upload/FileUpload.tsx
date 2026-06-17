import { useState, useCallback } from 'react';
import { uploadService } from '../../services/uploadService';
import { Upload, X, File, Image, FileText, Download, Trash2 } from 'lucide-react';

export default function FileUpload({ userId, onUploadComplete }) {
  const [files, setFiles] = useState([]);
  const [uploading, setUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState({});
  const [dragActive, setDragActive] = useState(false);

  const handleDrag = useCallback((e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true);
    } else if (e.type === 'dragleave') {
      setDragActive(false);
    }
  }, []);

  const handleDrop = useCallback((e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);

    const droppedFiles = Array.from(e.dataTransfer.files);
    handleFiles(droppedFiles);
  }, []);

  const handleFiles = async (selectedFiles) => {
    setUploading(true);
    const newFiles = [...files];

    for (const file of selectedFiles) {
      // Validate file size (max 5MB for images, 10MB for documents)
      const maxSize = file.type.startsWith('image/') ? 5 * 1024 * 1024 : 10 * 1024 * 1024;
      if (file.size > maxSize) {
        alert(`File ${file.name} is too large! Max ${maxSize / (1024*1024)}MB`);
        continue;
      }

      // Simulate upload progress
      const interval = setInterval(() => {
        setUploadProgress(prev => ({
          ...prev,
          [file.name]: Math.min((prev[file.name] || 0) + 10, 90)
        }));
      }, 200);

      try {
        const result = await uploadService.uploadFile(file);
        clearInterval(interval);
        setUploadProgress(prev => ({ ...prev, [file.name]: 100 }));
        newFiles.push({ ...result, name: file.name, size: file.size, type: file.type });
        setTimeout(() => {
          setUploadProgress(prev => {
            const newProgress = { ...prev };
            delete newProgress[file.name];
            return newProgress;
          });
        }, 1000);
      } catch (error) {
        console.error('Upload failed:', error);
        clearInterval(interval);
        alert(`Failed to upload ${file.name}`);
      }
    }

    setFiles(newFiles);
    setUploading(false);
    onUploadComplete?.(newFiles);
  };

  const handleDelete = async (fileId) => {
    if (window.confirm('Delete this file?')) {
      await uploadService.deleteFile(fileId);
      setFiles(files.filter(f => f.id !== fileId));
    }
  };

  const getFileIcon = (type) => {
    if (type.startsWith('image/')) return <Image className="w-8 h-8 text-blue-500" />;
    if (type === 'application/pdf') return <FileText className="w-8 h-8 text-red-500" />;
    return <File className="w-8 h-8 text-gray-500" />;
  };

  const formatFileSize = (bytes) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  return (
    <div className="space-y-4">
      {/* Upload Area */}
      <div
        className={`border-2 border-dashed rounded-lg p-8 text-center transition-colors
          ${dragActive ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/20' : 'border-gray-300 dark:border-gray-600'}`}
        onDragEnter={handleDrag}
        onDragLeave={handleDrag}
        onDragOver={handleDrag}
        onDrop={handleDrop}
      >
        <input
          type="file"
          id="file-upload"
          className="hidden"
          multiple
          onChange={(e) => handleFiles(Array.from(e.target.files))}
          accept="image/*,application/pdf,.doc,.docx,.txt"
        />
        <label htmlFor="file-upload" className="cursor-pointer">
          <Upload className="w-12 h-12 mx-auto text-gray-400 mb-4" />
          <p className="text-lg font-medium">Drag & drop files here</p>
          <p className="text-sm text-gray-500">or click to browse</p>
          <p className="text-xs text-gray-400 mt-2">Supports: Images, PDF, DOC, TXT (Max 10MB)</p>
        </label>
      </div>

      {/* File List */}
      {files.length > 0 && (
        <div className="space-y-2">
          <h3 className="font-semibold">Uploaded Files</h3>
          {files.map((file) => (
            <div key={file.id || file.name} className="bg-gray-50 dark:bg-gray-800 rounded-lg p-3 flex items-center justify-between">
              <div className="flex items-center space-x-3">
                {getFileIcon(file.type)}
                <div>
                  <p className="font-medium">{file.name}</p>
                  <p className="text-xs text-gray-500">{formatFileSize(file.size)}</p>
                </div>
              </div>

              {uploadProgress[file.name] && uploadProgress[file.name] < 100 ? (
                <div className="w-32">
                  <div className="h-2 bg-gray-200 rounded">
                    <div
                      className="h-2 bg-blue-500 rounded transition-all"
                      style={{ width: `${uploadProgress[file.name]}%` }}
                    ></div>
                  </div>
                  <p className="text-xs text-center mt-1">{uploadProgress[file.name]}%</p>
                </div>
              ) : (
                <div className="flex space-x-2">
                  <button onClick={() => uploadService.downloadFile(file.id)} className="p-1 hover:bg-gray-200 rounded">
                    <Download className="w-4 h-4" />
                  </button>
                  <button onClick={() => handleDelete(file.id)} className="p-1 hover:bg-gray-200 rounded text-red-500">
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              )}
            </div>
          ))}
        </div>
      )}

      {uploading && (
        <div className="text-center text-sm text-gray-500">
          Uploading files...
        </div>
      )}
    </div>
  );
}