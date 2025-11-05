"use client";

import { useState, useEffect } from "react";
import { useFramework } from "./FrameworkContext";
import { TrendingUp, TrendingDown, AlertCircle, CheckCircle, Clock, FileImage, BarChart3, Database, Trash2, Download, Upload as UploadIcon } from "lucide-react";

interface UploadEvent {
  id: string;
  timestamp: number;
  fileExtension: string;
  fileSize: number;
  success: boolean;
  duration?: number;
  error?: string;
}

interface FormatStats {
  extension: string;
  total: number;
  successful: number;
  failed: number;
  avgDuration: number;
  totalSize: number;
  successRate: number;
}

export default function UploadAnalytics() {
  const { selectedCategory, answers, updateAnswer } = useFramework();
  const categoryAnswers = answers[selectedCategory || ""] || {};
  const [events, setEvents] = useState<UploadEvent[]>([]);
  const [formatStats, setFormatStats] = useState<FormatStats[]>([]);
  const [overallStats, setOverallStats] = useState({
    totalUploads: 0,
    successfulUploads: 0,
    failedUploads: 0,
    overallSuccessRate: 0,
    avgDuration: 0,
    totalSize: 0
  });

  useEffect(() => {
    if (typeof window === 'undefined') return;
    
    const loadEvents = () => {
      const stored = localStorage.getItem('uploadEvents');
      if (stored) {
        const parsedEvents = JSON.parse(stored) as UploadEvent[];
        setEvents(parsedEvents);
        calculateStats(parsedEvents);
      }
    };

    loadEvents();
    // Refresh every 2 seconds to catch new events
    const interval = setInterval(loadEvents, 2000);
    return () => clearInterval(interval);
  }, []);

  const generateMockData = () => {
    const formats = [
      { ext: 'jpg', sizeRange: [50000, 2000000], successRate: 0.95, avgDuration: 150 },
      { ext: 'jpeg', sizeRange: [50000, 2000000], successRate: 0.95, avgDuration: 150 },
      { ext: 'png', sizeRange: [100000, 5000000], successRate: 0.92, avgDuration: 200 },
      { ext: 'heic', sizeRange: [200000, 3000000], successRate: 0.75, avgDuration: 500 },
      { ext: 'heif', sizeRange: [200000, 3000000], successRate: 0.75, avgDuration: 500 },
      { ext: 'gif', sizeRange: [50000, 10000000], successRate: 0.88, avgDuration: 300 },
      { ext: 'webp', sizeRange: [30000, 1500000], successRate: 0.93, avgDuration: 120 },
      { ext: 'bmp', sizeRange: [200000, 4000000], successRate: 0.85, avgDuration: 400 },
    ];

    const mockEvents: UploadEvent[] = [];
    const now = Date.now();
    const daysAgo = 7 * 24 * 60 * 60 * 1000; // 7 days

    formats.forEach(format => {
      const eventCount = Math.floor(Math.random() * 15) + 10; // 10-25 events per format
      
      for (let i = 0; i < eventCount; i++) {
        const timestamp = now - Math.random() * daysAgo;
        const fileSize = Math.floor(Math.random() * (format.sizeRange[1] - format.sizeRange[0]) + format.sizeRange[0]);
        const success = Math.random() < format.successRate;
        const duration = format.avgDuration + (Math.random() * 200 - 100); // ±100ms variation
        
        mockEvents.push({
          id: `mock-${format.ext}-${i}-${timestamp}`,
          timestamp,
          fileExtension: format.ext,
          fileSize,
          success,
          duration: success ? duration : undefined,
          error: success ? undefined : (Math.random() > 0.5 ? 'File read error' : 'Format not supported')
        });
      }
    });

    // Sort by timestamp
    mockEvents.sort((a, b) => a.timestamp - b.timestamp);
    
    if (typeof window !== 'undefined') {
      localStorage.setItem('uploadEvents', JSON.stringify(mockEvents));
    }
    setEvents(mockEvents);
    calculateStats(mockEvents);
  };

  const clearAllData = () => {
    if (typeof window === 'undefined') return;
    if (confirm('Are you sure you want to clear all upload event data? This cannot be undone.')) {
      localStorage.removeItem('uploadEvents');
      setEvents([]);
      calculateStats([]);
    }
  };

  const exportData = () => {
    const dataStr = JSON.stringify(events, null, 2);
    const dataBlob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(dataBlob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `upload-events-${new Date().toISOString().split('T')[0]}.json`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const importData = () => {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = '.json';
    input.onchange = (e) => {
      const file = (e.target as HTMLInputElement).files?.[0];
      if (file) {
        const reader = new FileReader();
        reader.onload = (event) => {
          try {
            const importedEvents = JSON.parse(event.target?.result as string) as UploadEvent[];
            if (Array.isArray(importedEvents)) {
              // Merge with existing events
              const existing = typeof window !== 'undefined' 
                ? JSON.parse(localStorage.getItem('uploadEvents') || '[]') as UploadEvent[]
                : [];
              const merged = [...existing, ...importedEvents];
              // Remove duplicates and keep only last 1000 events
              const uniqueEvents = merged
                .filter((event, index, self) => 
                  index === self.findIndex(e => e.id === event.id)
                )
                .slice(-1000);
              
              if (typeof window !== 'undefined') {
                localStorage.setItem('uploadEvents', JSON.stringify(uniqueEvents));
              }
              setEvents(uniqueEvents);
              calculateStats(uniqueEvents);
              alert(`Successfully imported ${importedEvents.length} events. Total events: ${uniqueEvents.length}`);
            } else {
              alert('Invalid file format. Expected an array of upload events.');
            }
          } catch (error) {
            alert('Error parsing JSON file. Please check the file format.');
            console.error('Import error:', error);
          }
        };
        reader.readAsText(file);
      }
    };
    input.click();
  };

  const calculateStats = (uploadEvents: UploadEvent[]) => {
    if (uploadEvents.length === 0) {
      setOverallStats({
        totalUploads: 0,
        successfulUploads: 0,
        failedUploads: 0,
        overallSuccessRate: 0,
        avgDuration: 0,
        totalSize: 0
      });
      setFormatStats([]);
      return;
    }

    // Overall stats
    const successful = uploadEvents.filter(e => e.success).length;
    const failed = uploadEvents.filter(e => !e.success).length;
    const durations = uploadEvents.filter(e => e.duration).map(e => e.duration!);
    const avgDuration = durations.length > 0 
      ? durations.reduce((a, b) => a + b, 0) / durations.length 
      : 0;
    const totalSize = uploadEvents.reduce((sum, e) => sum + e.fileSize, 0);

    setOverallStats({
      totalUploads: uploadEvents.length,
      successfulUploads: successful,
      failedUploads: failed,
      overallSuccessRate: uploadEvents.length > 0 ? (successful / uploadEvents.length) * 100 : 0,
      avgDuration,
      totalSize
    });

    // Format-specific stats
    const formatMap = new Map<string, UploadEvent[]>();
    uploadEvents.forEach(event => {
      const ext = event.fileExtension.toUpperCase();
      if (!formatMap.has(ext)) {
        formatMap.set(ext, []);
      }
      formatMap.get(ext)!.push(event);
    });

    const stats: FormatStats[] = Array.from(formatMap.entries()).map(([extension, formatEvents]) => {
      const successful = formatEvents.filter(e => e.success).length;
      const failed = formatEvents.filter(e => !e.success).length;
      const durations = formatEvents.filter(e => e.duration).map(e => e.duration!);
      const avgDuration = durations.length > 0 
        ? durations.reduce((a, b) => a + b, 0) / durations.length 
        : 0;
      const totalSize = formatEvents.reduce((sum, e) => sum + e.fileSize, 0);

      return {
        extension,
        total: formatEvents.length,
        successful,
        failed,
        avgDuration,
        totalSize,
        successRate: formatEvents.length > 0 ? (successful / formatEvents.length) * 100 : 0
      };
    });

    // Sort by total uploads descending
    stats.sort((a, b) => b.total - a.total);
    setFormatStats(stats);
  };

  const formatFileSize = (bytes: number) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return Math.round((bytes / Math.pow(k, i)) * 100) / 100 + ' ' + sizes[i];
  };

  const formatDuration = (ms: number) => {
    if (ms < 1000) return `${Math.round(ms)}ms`;
    return `${(ms / 1000).toFixed(2)}s`;
  };

  const getFormatIcon = (extension: string) => {
    const ext = extension.toLowerCase();
    if (['jpg', 'jpeg'].includes(ext)) return '📷';
    if (ext === 'png') return '🖼️';
    if (['heic', 'heif'].includes(ext)) return '📱';
    if (ext === 'gif') return '🎬';
    if (ext === 'webp') return '🌐';
    return '📄';
  };

  return (
    <div className="space-y-6">
      <div className="bg-gradient-to-r from-purple-50 to-blue-50 border border-purple-200 rounded-lg p-4 mb-6">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2 flex items-center gap-2">
              <BarChart3 className="w-5 h-5 text-purple-600" />
              Image Upload Performance Analytics
            </h3>
            <p className="text-sm text-gray-600">Real-time tracking of upload success rates, performance metrics, and failures by file format.</p>
          </div>
          <div className="flex flex-wrap gap-2">
            <button
              onClick={generateMockData}
              className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm font-medium"
            >
              <Database className="w-4 h-4" />
              Generate Mock Data
            </button>
            {events.length > 0 && (
              <>
                <button
                  onClick={exportData}
                  className="flex items-center gap-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors text-sm font-medium"
                >
                  <Download className="w-4 h-4" />
                  Export Data
                </button>
                <button
                  onClick={importData}
                  className="flex items-center gap-2 px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors text-sm font-medium"
                >
                  <UploadIcon className="w-4 h-4" />
                  Import Data
                </button>
                <button
                  onClick={clearAllData}
                  className="flex items-center gap-2 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors text-sm font-medium"
                >
                  <Trash2 className="w-4 h-4" />
                  Clear All
                </button>
              </>
            )}
          </div>
        </div>
      </div>

      {/* Overall Statistics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white border border-gray-200 rounded-lg p-4">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-gray-600">Total Uploads</span>
            <FileImage className="w-4 h-4 text-blue-600" />
          </div>
          <div className="text-2xl font-bold text-gray-900">{overallStats.totalUploads}</div>
        </div>

        <div className="bg-white border border-green-200 rounded-lg p-4">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-gray-600">Success Rate</span>
            <CheckCircle className="w-4 h-4 text-green-600" />
          </div>
          <div className="text-2xl font-bold text-green-600">
            {overallStats.overallSuccessRate.toFixed(1)}%
          </div>
          <div className="text-xs text-gray-500 mt-1">
            {overallStats.successfulUploads} successful / {overallStats.failedUploads} failed
          </div>
        </div>

        <div className="bg-white border border-blue-200 rounded-lg p-4">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-gray-600">Avg Duration</span>
            <Clock className="w-4 h-4 text-blue-600" />
          </div>
          <div className="text-2xl font-bold text-blue-600">
            {formatDuration(overallStats.avgDuration)}
          </div>
        </div>

        <div className="bg-white border border-purple-200 rounded-lg p-4">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-gray-600">Total Size</span>
            <TrendingUp className="w-4 h-4 text-purple-600" />
          </div>
          <div className="text-2xl font-bold text-purple-600">
            {formatFileSize(overallStats.totalSize)}
          </div>
        </div>
      </div>

      {/* Format-Specific Analytics */}
      <div className="bg-white border border-gray-200 rounded-lg p-6">
        <h4 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
          <BarChart3 className="w-5 h-5 text-blue-600" />
          Performance by File Format
        </h4>

        {formatStats.length === 0 ? (
          <div className="text-center py-12 text-gray-500">
            <FileImage className="w-12 h-12 mx-auto mb-4 text-gray-300" />
            <p className="text-sm">No upload events recorded yet.</p>
            <p className="text-xs mt-1">Upload an image in Section 9 to see analytics.</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full border-collapse">
              <thead>
                <tr className="bg-gray-50 border-b-2 border-gray-300">
                  <th className="text-left p-3 text-sm font-semibold text-gray-900">Format</th>
                  <th className="text-center p-3 text-sm font-semibold text-gray-900">Total</th>
                  <th className="text-center p-3 text-sm font-semibold text-gray-900">Success</th>
                  <th className="text-center p-3 text-sm font-semibold text-gray-900">Failed</th>
                  <th className="text-center p-3 text-sm font-semibold text-gray-900">Success Rate</th>
                  <th className="text-center p-3 text-sm font-semibold text-gray-900">Avg Duration</th>
                  <th className="text-center p-3 text-sm font-semibold text-gray-900">Total Size</th>
                </tr>
              </thead>
              <tbody>
                {formatStats.map((stat, index) => (
                  <tr
                    key={stat.extension}
                    className={`border-b border-gray-200 ${index % 2 === 0 ? 'bg-white' : 'bg-gray-50'}`}
                  >
                    <td className="p-3">
                      <div className="flex items-center gap-2">
                        <span className="text-lg">{getFormatIcon(stat.extension)}</span>
                        <span className="font-medium text-gray-900">{stat.extension}</span>
                      </div>
                    </td>
                    <td className="p-3 text-center text-sm text-gray-700 font-medium">
                      {stat.total}
                    </td>
                    <td className="p-3 text-center">
                      <div className="flex items-center justify-center gap-1">
                        <CheckCircle className="w-4 h-4 text-green-600" />
                        <span className="text-sm text-green-700 font-medium">{stat.successful}</span>
                      </div>
                    </td>
                    <td className="p-3 text-center">
                      <div className="flex items-center justify-center gap-1">
                        <AlertCircle className="w-4 h-4 text-red-600" />
                        <span className="text-sm text-red-700 font-medium">{stat.failed}</span>
                      </div>
                    </td>
                    <td className="p-3 text-center">
                      <div className="flex items-center justify-center gap-2">
                        <div className="flex-1 bg-gray-200 rounded-full h-2 max-w-[60px]">
                          <div
                            className={`h-2 rounded-full ${
                              stat.successRate >= 90 ? 'bg-green-600' :
                              stat.successRate >= 70 ? 'bg-yellow-500' :
                              'bg-red-600'
                            }`}
                            style={{ width: `${stat.successRate}%` }}
                          />
                        </div>
                        <span className={`text-sm font-medium ${
                          stat.successRate >= 90 ? 'text-green-700' :
                          stat.successRate >= 70 ? 'text-yellow-700' :
                          'text-red-700'
                        }`}>
                          {stat.successRate.toFixed(1)}%
                        </span>
                      </div>
                    </td>
                    <td className="p-3 text-center text-sm text-gray-700">
                      {formatDuration(stat.avgDuration)}
                    </td>
                    <td className="p-3 text-center text-sm text-gray-700">
                      {formatFileSize(stat.totalSize)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Recent Events */}
      {events.length > 0 && (
        <div className="bg-white border border-gray-200 rounded-lg p-6">
          <h4 className="text-lg font-semibold text-gray-900 mb-4">Recent Upload Events</h4>
          <div className="space-y-2 max-h-64 overflow-y-auto">
            {events.slice().reverse().slice(0, 10).map((event) => (
              <div
                key={event.id}
                className={`flex items-center justify-between p-3 rounded-lg border ${
                  event.success ? 'bg-green-50 border-green-200' : 'bg-red-50 border-red-200'
                }`}
              >
                <div className="flex items-center gap-3">
                  <span className="text-lg">{getFormatIcon(event.fileExtension)}</span>
                  <div>
                    <div className="text-sm font-medium text-gray-900">
                      {event.fileExtension.toUpperCase()} • {formatFileSize(event.fileSize)}
                    </div>
                    <div className="text-xs text-gray-500">
                      {new Date(event.timestamp).toLocaleString()}
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  {event.duration && (
                    <span className="text-xs text-gray-600">{formatDuration(event.duration)}</span>
                  )}
                  {event.success ? (
                    <CheckCircle className="w-5 h-5 text-green-600" />
                  ) : (
                    <div className="flex items-center gap-1">
                      <AlertCircle className="w-5 h-5 text-red-600" />
                      {event.error && (
                        <span className="text-xs text-red-600">{event.error}</span>
                      )}
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Notes Section */}
      <div className="bg-white border border-gray-200 rounded-lg p-6">
        <label className="block text-sm font-semibold text-gray-900 mb-2">
          Analytics Insights & Recommendations
        </label>
        <textarea
          id={`textarea-analytics-notes`}
          value={categoryAnswers["analytics-notes"] || ""}
          onChange={(e) => updateAnswer(selectedCategory || "", "analytics-notes", e.target.value)}
          placeholder="Document insights, trends, or recommendations based on the upload performance data..."
          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none text-sm"
          rows={4}
        />
      </div>
    </div>
  );
}

