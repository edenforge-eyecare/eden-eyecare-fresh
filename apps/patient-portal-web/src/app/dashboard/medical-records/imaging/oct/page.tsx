"use client";

import { useState, useRef, useEffect } from "react";
import {
  ZoomIn,
  ZoomOut,
  Maximize2,
  Minimize2,
  Ruler,
  Layers,
  Calendar,
  Download,
  Printer,
  Share2,
  ChevronLeft,
  ChevronRight,
  Eye,
  EyeOff,
  RotateCcw,
  Grid3x3,
  Info,
} from "lucide-react";

interface OCTLayer {
  id: string;
  name: string;
  color: string;
  visible: boolean;
  thickness: number;
}

interface OCTScan {
  id: string;
  date: string;
  eye: "OD" | "OS";
  scanType: string;
  technician: string;
  notes: string;
  imageUrl: string;
}

export default function OCTViewerPage() {
  const [selectedScan, setSelectedScan] = useState<OCTScan | null>(null);
  const [zoom, setZoom] = useState(100);
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const [isPanning, setIsPanning] = useState(false);
  const [panStart, setPanStart] = useState({ x: 0, y: 0 });
  const [measurementMode, setMeasurementMode] = useState(false);
  const [showComparison, setShowComparison] = useState(false);
  const [selectedLayers, setSelectedLayers] = useState<string[]>([]);
  const [view3D, setView3D] = useState(false);
  const canvasRef = useRef<HTMLDivElement>(null);

  const [layers, setLayers] = useState<OCTLayer[]>([
    { id: "rnfl", name: "RNFL (Retinal Nerve Fiber Layer)", color: "#ef4444", visible: true, thickness: 98 },
    { id: "gci", name: "GCI (Ganglion Cell Inner Plexiform)", color: "#f59e0b", visible: true, thickness: 82 },
    { id: "ipl", name: "IPL (Inner Plexiform Layer)", color: "#eab308", visible: true, thickness: 45 },
    { id: "inl", name: "INL (Inner Nuclear Layer)", color: "#84cc16", visible: true, thickness: 38 },
    { id: "opl", name: "OPL (Outer Plexiform Layer)", color: "#10b981", visible: true, thickness: 32 },
    { id: "onl", name: "ONL (Outer Nuclear Layer)", color: "#06b6d4", visible: true, thickness: 68 },
    { id: "pr", name: "PR (Photoreceptor Layer)", color: "#3b82f6", visible: true, thickness: 55 },
    { id: "rpe", name: "RPE (Retinal Pigment Epithelium)", color: "#8b5cf6", visible: true, thickness: 14 },
  ]);

  const mockScans: OCTScan[] = [
    {
      id: "1",
      date: "2025-10-15",
      eye: "OD",
      scanType: "Macular Cube 512x128",
      technician: "Dr. Sarah Mitchell",
      notes: "Baseline scan - Normal retinal structure",
      imageUrl: "/oct-sample.jpg",
    },
    {
      id: "2",
      date: "2025-07-10",
      eye: "OD",
      scanType: "Macular Cube 512x128",
      technician: "Dr. James Wilson",
      notes: "Follow-up scan - Stable findings",
      imageUrl: "/oct-sample.jpg",
    },
    {
      id: "3",
      date: "2025-04-05",
      eye: "OD",
      scanType: "Macular Cube 512x128",
      technician: "Dr. Sarah Mitchell",
      notes: "Initial presentation - Mild thickening observed",
      imageUrl: "/oct-sample.jpg",
    },
  ];

  useEffect(() => {
    if (!selectedScan && mockScans.length > 0) {
      setSelectedScan(mockScans[0]);
    }
  }, []);

  const handleZoomIn = () => {
    setZoom((prev) => Math.min(prev + 25, 400));
  };

  const handleZoomOut = () => {
    setZoom((prev) => Math.max(prev - 25, 50));
  };

  const handleResetView = () => {
    setZoom(100);
    setPan({ x: 0, y: 0 });
  };

  const toggleLayer = (layerId: string) => {
    setLayers((prev) =>
      prev.map((layer) =>
        layer.id === layerId ? { ...layer, visible: !layer.visible } : layer
      )
    );
  };

  const handleMouseDown = (e: React.MouseEvent) => {
    if (!measurementMode) {
      setIsPanning(true);
      setPanStart({ x: e.clientX - pan.x, y: e.clientY - pan.y });
    }
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (isPanning) {
      setPan({
        x: e.clientX - panStart.x,
        y: e.clientY - panStart.y,
      });
    }
  };

  const handleMouseUp = () => {
    setIsPanning(false);
  };

  const handleDownload = () => {
    alert("OCT scan downloaded successfully!");
  };

  const handlePrint = () => {
    window.print();
  };

  const handleShare = () => {
    alert("Share feature - Generate secure link for healthcare provider");
  };

  return (
    <div className="min-h-screen bg-gray-50 p-4 lg:p-6">
      <div className="max-w-[1800px] mx-auto">
        <div className="mb-6">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">OCT Scan Viewer</h1>
          <p className="text-gray-600">
            View and analyze your Optical Coherence Tomography (OCT) scans with layer-by-layer visualization
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Left Sidebar - Scan List */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
              <h2 className="text-lg font-semibold text-gray-900 mb-4">Your OCT Scans</h2>
              <div className="space-y-3">
                {mockScans.map((scan) => (
                  <div
                    key={scan.id}
                    onClick={() => setSelectedScan(scan)}
                    className={`p-3 rounded-lg border-2 cursor-pointer transition-all ${
                      selectedScan?.id === scan.id
                        ? "border-emerald-500 bg-emerald-50"
                        : "border-gray-200 hover:border-emerald-300 hover:bg-gray-50"
                    }`}
                  >
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm font-semibold text-gray-900">
                        {new Date(scan.date).toLocaleDateString("en-US", {
                          month: "short",
                          day: "numeric",
                          year: "numeric",
                        })}
                      </span>
                      <span className="px-2 py-0.5 bg-blue-100 text-blue-700 text-xs font-medium rounded">
                        {scan.eye}
                      </span>
                    </div>
                    <p className="text-xs text-gray-600 mb-1">{scan.scanType}</p>
                    <p className="text-xs text-gray-500">{scan.technician}</p>
                  </div>
                ))}
              </div>

              <div className="mt-6 p-4 bg-blue-50 rounded-lg border border-blue-200">
                <div className="flex items-start gap-2">
                  <Info className="w-4 h-4 text-blue-600 mt-0.5 flex-shrink-0" />
                  <div>
                    <h3 className="text-sm font-semibold text-blue-900 mb-1">
                      About OCT Scans
                    </h3>
                    <p className="text-xs text-blue-700">
                      OCT creates detailed cross-sectional images of your retina, helping detect conditions like macular degeneration, diabetic retinopathy, and glaucoma.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Main Viewer Area */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-lg shadow-sm border border-gray-200">
              {/* Toolbar */}
              <div className="border-b border-gray-200 p-4">
                <div className="flex items-center justify-between flex-wrap gap-3">
                  <div className="flex items-center gap-2">
                    <button
                      onClick={handleZoomOut}
                      className="p-2 hover:bg-gray-100 rounded-lg transition"
                      title="Zoom Out"
                    >
                      <ZoomOut className="w-5 h-5 text-gray-600" />
                    </button>
                    <span className="text-sm font-medium text-gray-700 min-w-[60px] text-center">
                      {zoom}%
                    </span>
                    <button
                      onClick={handleZoomIn}
                      className="p-2 hover:bg-gray-100 rounded-lg transition"
                      title="Zoom In"
                    >
                      <ZoomIn className="w-5 h-5 text-gray-600" />
                    </button>
                    <button
                      onClick={handleResetView}
                      className="p-2 hover:bg-gray-100 rounded-lg transition ml-2"
                      title="Reset View"
                    >
                      <RotateCcw className="w-5 h-5 text-gray-600" />
                    </button>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => setMeasurementMode(!measurementMode)}
                      className={`p-2 rounded-lg transition ${
                        measurementMode
                          ? "bg-emerald-100 text-emerald-700"
                          : "hover:bg-gray-100 text-gray-600"
                      }`}
                      title="Measurement Tool"
                    >
                      <Ruler className="w-5 h-5" />
                    </button>
                    <button
                      onClick={() => setShowComparison(!showComparison)}
                      className={`p-2 rounded-lg transition ${
                        showComparison
                          ? "bg-emerald-100 text-emerald-700"
                          : "hover:bg-gray-100 text-gray-600"
                      }`}
                      title="Compare Scans"
                    >
                      <Calendar className="w-5 h-5" />
                    </button>
                    <button
                      onClick={() => setView3D(!view3D)}
                      className={`p-2 rounded-lg transition ${
                        view3D
                          ? "bg-emerald-100 text-emerald-700"
                          : "hover:bg-gray-100 text-gray-600"
                      }`}
                      title="3D View"
                    >
                      <Grid3x3 className="w-5 h-5" />
                    </button>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      onClick={handleDownload}
                      className="p-2 hover:bg-gray-100 rounded-lg transition"
                      title="Download"
                    >
                      <Download className="w-5 h-5 text-gray-600" />
                    </button>
                    <button
                      onClick={handlePrint}
                      className="p-2 hover:bg-gray-100 rounded-lg transition"
                      title="Print"
                    >
                      <Printer className="w-5 h-5 text-gray-600" />
                    </button>
                    <button
                      onClick={handleShare}
                      className="p-2 hover:bg-gray-100 rounded-lg transition"
                      title="Share"
                    >
                      <Share2 className="w-5 h-5 text-gray-600" />
                    </button>
                  </div>
                </div>
              </div>

              {/* Viewer Canvas */}
              <div
                ref={canvasRef}
                className="relative bg-black overflow-hidden cursor-move"
                style={{ height: "600px" }}
                onMouseDown={handleMouseDown}
                onMouseMove={handleMouseMove}
                onMouseUp={handleMouseUp}
                onMouseLeave={handleMouseUp}
              >
                {selectedScan && (
                  <div
                    className="absolute inset-0 flex items-center justify-center"
                    style={{
                      transform: `scale(${zoom / 100}) translate(${pan.x}px, ${pan.y}px)`,
                      transition: isPanning ? "none" : "transform 0.2s ease",
                    }}
                  >
                    {/* Simulated OCT Cross-Section */}
                    <div className="relative">
                      <div className="w-[800px] h-[400px] bg-gradient-to-b from-gray-900 to-black border-2 border-gray-700 rounded">
                        {/* Layer Visualization */}
                        <div className="relative h-full flex flex-col justify-center p-8">
                          {layers
                            .filter((l) => l.visible)
                            .map((layer, index) => (
                              <div
                                key={layer.id}
                                className="relative transition-all duration-300"
                                style={{
                                  height: `${layer.thickness}px`,
                                  backgroundColor: layer.color,
                                  opacity: 0.7,
                                  marginBottom: index < layers.filter((l) => l.visible).length - 1 ? "2px" : "0",
                                }}
                              >
                                <div className="absolute right-4 top-1/2 -translate-y-1/2 text-white text-xs font-mono opacity-80">
                                  {layer.name} - {layer.thickness}μm
                                </div>
                              </div>
                            ))}
                        </div>

                        {/* Grid Overlay */}
                        <div className="absolute inset-0 pointer-events-none">
                          <svg className="w-full h-full opacity-20">
                            <defs>
                              <pattern
                                id="grid"
                                width="50"
                                height="50"
                                patternUnits="userSpaceOnUse"
                              >
                                <path
                                  d="M 50 0 L 0 0 0 50"
                                  fill="none"
                                  stroke="white"
                                  strokeWidth="0.5"
                                />
                              </pattern>
                            </defs>
                            <rect width="100%" height="100%" fill="url(#grid)" />
                          </svg>
                        </div>
                      </div>

                      {/* Measurement Indicators */}
                      {measurementMode && (
                        <div className="absolute top-4 right-4 bg-emerald-600 text-white px-3 py-1.5 rounded text-sm font-medium">
                          Measurement Mode Active
                        </div>
                      )}
                    </div>
                  </div>
                )}

                {!selectedScan && (
                  <div className="flex items-center justify-center h-full">
                    <p className="text-gray-400">Select a scan to view</p>
                  </div>
                )}
              </div>

              {/* Scan Information */}
              {selectedScan && (
                <div className="border-t border-gray-200 p-4 bg-gray-50">
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    <div>
                      <p className="text-xs text-gray-500 mb-1">Date</p>
                      <p className="text-sm font-semibold text-gray-900">
                        {new Date(selectedScan.date).toLocaleDateString()}
                      </p>
                    </div>
                    <div>
                      <p className="text-xs text-gray-500 mb-1">Eye</p>
                      <p className="text-sm font-semibold text-gray-900">{selectedScan.eye}</p>
                    </div>
                    <div>
                      <p className="text-xs text-gray-500 mb-1">Scan Type</p>
                      <p className="text-sm font-semibold text-gray-900">{selectedScan.scanType}</p>
                    </div>
                    <div>
                      <p className="text-xs text-gray-500 mb-1">Technician</p>
                      <p className="text-sm font-semibold text-gray-900">{selectedScan.technician}</p>
                    </div>
                  </div>
                  {selectedScan.notes && (
                    <div className="mt-4">
                      <p className="text-xs text-gray-500 mb-1">Clinical Notes</p>
                      <p className="text-sm text-gray-700">{selectedScan.notes}</p>
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>

          {/* Right Sidebar - Layer Controls */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
              <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
                <Layers className="w-5 h-5" />
                Retinal Layers
              </h2>
              <div className="space-y-2">
                {layers.map((layer) => (
                  <div
                    key={layer.id}
                    className="flex items-center justify-between p-2 rounded-lg hover:bg-gray-50 transition"
                  >
                    <div className="flex items-center gap-3 flex-1">
                      <div
                        className="w-4 h-4 rounded border-2 border-gray-300"
                        style={{ backgroundColor: layer.color }}
                      />
                      <div className="flex-1">
                        <p className="text-sm font-medium text-gray-900">{layer.name.split("(")[0]}</p>
                        <p className="text-xs text-gray-500">{layer.thickness}μm</p>
                      </div>
                    </div>
                    <button
                      onClick={() => toggleLayer(layer.id)}
                      className="p-1 hover:bg-gray-100 rounded transition"
                    >
                      {layer.visible ? (
                        <Eye className="w-4 h-4 text-emerald-600" />
                      ) : (
                        <EyeOff className="w-4 h-4 text-gray-400" />
                      )}
                    </button>
                  </div>
                ))}
              </div>

              <div className="mt-6 p-3 bg-gray-50 rounded-lg">
                <h3 className="text-sm font-semibold text-gray-900 mb-2">Layer Analysis</h3>
                <div className="space-y-2 text-xs">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Total Thickness:</span>
                    <span className="font-semibold text-gray-900">
                      {layers.reduce((sum, l) => sum + l.thickness, 0)}μm
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Visible Layers:</span>
                    <span className="font-semibold text-gray-900">
                      {layers.filter((l) => l.visible).length} / {layers.length}
                    </span>
                  </div>
                </div>
              </div>

              <button className="w-full mt-4 px-4 py-2 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 transition font-medium text-sm">
                Generate Report
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
