"use client";

import { useState } from "react";
import {
  ZoomIn,
  ZoomOut,
  Download,
  Share2,
  Calendar,
  Eye,
  ChevronLeft,
  ChevronRight,
  X,
  Maximize2,
  Grid3x3,
  List,
  ArrowLeftRight,
  MessageSquare,
  Info,
  Clock,
} from "lucide-react";

interface FundusImage {
  id: string;
  date: string;
  eye: "OD" | "OS";
  type: "Color" | "Red-free" | "Autofluorescence" | "FAF";
  photographer: string;
  notes: string;
  annotations: string[];
  imageUrl: string;
  thumbnailUrl: string;
}

export default function FundusPhotographyPage() {
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [selectedImage, setSelectedImage] = useState<FundusImage | null>(null);
  const [zoom, setZoom] = useState(100);
  const [compareMode, setCompareMode] = useState(false);
  const [compareImages, setCompareImages] = useState<FundusImage[]>([]);
  const [showAnnotations, setShowAnnotations] = useState(true);

  const mockImages: FundusImage[] = [
    {
      id: "1",
      date: "2025-10-15",
      eye: "OD",
      type: "Color",
      photographer: "Dr. Sarah Mitchell",
      notes: "Macula appears healthy with sharp foveal reflex. No hemorrhages or exudates observed.",
      annotations: ["Normal optic disc", "Clear macula", "Healthy vasculature"],
      imageUrl: "/fundus-sample.jpg",
      thumbnailUrl: "/fundus-thumb.jpg",
    },
    {
      id: "2",
      date: "2025-10-15",
      eye: "OS",
      type: "Color",
      photographer: "Dr. Sarah Mitchell",
      notes: "Symmetrical appearance to right eye. No signs of pathology.",
      annotations: ["Normal optic disc", "No abnormalities detected"],
      imageUrl: "/fundus-sample.jpg",
      thumbnailUrl: "/fundus-thumb.jpg",
    },
    {
      id: "3",
      date: "2025-07-10",
      eye: "OD",
      type: "Color",
      photographer: "Dr. James Wilson",
      notes: "Follow-up imaging shows stable retinal appearance.",
      annotations: ["Stable findings"],
      imageUrl: "/fundus-sample.jpg",
      thumbnailUrl: "/fundus-thumb.jpg",
    },
    {
      id: "4",
      date: "2025-07-10",
      eye: "OD",
      type: "Red-free",
      photographer: "Dr. James Wilson",
      notes: "Enhanced visualization of nerve fiber layer and blood vessels.",
      annotations: ["RNFL visible", "No defects"],
      imageUrl: "/fundus-sample.jpg",
      thumbnailUrl: "/fundus-thumb.jpg",
    },
    {
      id: "5",
      date: "2025-04-05",
      eye: "OD",
      type: "Color",
      photographer: "Dr. Sarah Mitchell",
      notes: "Baseline imaging. Retina appears healthy with no signs of diabetic retinopathy.",
      annotations: ["Baseline study"],
      imageUrl: "/fundus-sample.jpg",
      thumbnailUrl: "/fundus-thumb.jpg",
    },
    {
      id: "6",
      date: "2025-04-05",
      eye: "OS",
      type: "Color",
      photographer: "Dr. Sarah Mitchell",
      notes: "Baseline imaging of left eye.",
      annotations: ["Baseline study"],
      imageUrl: "/fundus-sample.jpg",
      thumbnailUrl: "/fundus-thumb.jpg",
    },
  ];

  const handleImageClick = (image: FundusImage) => {
    setSelectedImage(image);
    setZoom(100);
  };

  const handleCompareToggle = (image: FundusImage) => {
    if (compareImages.find((img) => img.id === image.id)) {
      setCompareImages(compareImages.filter((img) => img.id !== image.id));
    } else {
      if (compareImages.length < 2) {
        setCompareImages([...compareImages, image]);
      }
    }
  };

  const groupedByDate = mockImages.reduce((acc, image) => {
    const date = image.date;
    if (!acc[date]) {
      acc[date] = [];
    }
    acc[date].push(image);
    return acc;
  }, {} as Record<string, FundusImage[]>);

  const sortedDates = Object.keys(groupedByDate).sort((a, b) => 
    new Date(b).getTime() - new Date(a).getTime()
  );

  return (
    <div className="min-h-screen bg-gray-50 p-4 lg:p-6">
      <div className="max-w-[1800px] mx-auto">
        <div className="mb-6">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Fundus Photography Gallery</h1>
          <p className="text-gray-600">
            View and compare your retinal photographs taken over time
          </p>
        </div>

        {/* Toolbar */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4 mb-6">
          <div className="flex items-center justify-between flex-wrap gap-4">
            <div className="flex items-center gap-2">
              <button
                onClick={() => setViewMode("grid")}
                className={`p-2 rounded-lg transition ${
                  viewMode === "grid"
                    ? "bg-emerald-100 text-emerald-700"
                    : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                }`}
                title="Grid View"
              >
                <Grid3x3 className="w-5 h-5" />
              </button>
              <button
                onClick={() => setViewMode("list")}
                className={`p-2 rounded-lg transition ${
                  viewMode === "list"
                    ? "bg-emerald-100 text-emerald-700"
                    : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                }`}
                title="List View"
              >
                <List className="w-5 h-5" />
              </button>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={() => {
                  setCompareMode(!compareMode);
                  setCompareImages([]);
                }}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg transition font-medium text-sm ${
                  compareMode
                    ? "bg-emerald-600 text-white hover:bg-emerald-700"
                    : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                }`}
              >
                <ArrowLeftRight className="w-4 h-4" />
                {compareMode ? "Exit Compare" : "Compare Images"}
              </button>
            </div>
          </div>

          {compareMode && compareImages.length > 0 && (
            <div className="mt-4 p-3 bg-blue-50 rounded-lg border border-blue-200">
              <p className="text-sm text-blue-700">
                <Info className="w-4 h-4 inline mr-1" />
                Selected {compareImages.length} image{compareImages.length > 1 ? "s" : ""} for comparison
                (max 2)
              </p>
            </div>
          )}
        </div>

        {/* Grid View */}
        {viewMode === "grid" && !compareMode && (
          <div className="space-y-6">
            {sortedDates.map((date) => (
              <div key={date} className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                <div className="flex items-center gap-2 mb-4">
                  <Calendar className="w-5 h-5 text-emerald-600" />
                  <h2 className="text-lg font-semibold text-gray-900">
                    {new Date(date).toLocaleDateString("en-US", {
                      weekday: "long",
                      year: "numeric",
                      month: "long",
                      day: "numeric",
                    })}
                  </h2>
                  <span className="text-sm text-gray-500">
                    ({groupedByDate[date].length} image{groupedByDate[date].length > 1 ? "s" : ""})
                  </span>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                  {groupedByDate[date].map((image) => (
                    <div
                      key={image.id}
                      onClick={() => handleImageClick(image)}
                      className="group relative bg-gray-900 rounded-lg overflow-hidden cursor-pointer aspect-square border-2 border-gray-200 hover:border-emerald-500 transition-all"
                    >
                      {/* Simulated Fundus Image */}
                      <div className="absolute inset-0 bg-gradient-radial from-orange-900 via-red-900 to-black">
                        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-24 h-24 bg-yellow-500 rounded-full opacity-30 blur-2xl" />
                        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-12 h-12 bg-pink-600 rounded-full opacity-20 blur-xl" />
                      </div>

                      {/* Overlay */}
                      <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-all flex items-center justify-center">
                        <Maximize2 className="w-8 h-8 text-white opacity-0 group-hover:opacity-100 transition-opacity" />
                      </div>

                      {/* Info Badge */}
                      <div className="absolute top-2 left-2 right-2 flex items-center justify-between">
                        <span className="px-2 py-1 bg-blue-600/90 text-white text-xs font-medium rounded backdrop-blur-sm">
                          {image.eye}
                        </span>
                        <span className="px-2 py-1 bg-purple-600/90 text-white text-xs font-medium rounded backdrop-blur-sm">
                          {image.type}
                        </span>
                      </div>

                      {/* Photographer */}
                      <div className="absolute bottom-2 left-2 right-2">
                        <p className="text-xs text-white/90 font-medium truncate backdrop-blur-sm bg-black/30 px-2 py-1 rounded">
                          {image.photographer}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}

        {/* List View */}
        {viewMode === "list" && !compareMode && (
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
            <table className="w-full">
              <thead className="bg-gray-50 border-b border-gray-200">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                    Date
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                    Eye
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                    Type
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                    Photographer
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                    Notes
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {mockImages.map((image) => (
                  <tr key={image.id} className="hover:bg-gray-50 transition">
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                      {new Date(image.date).toLocaleDateString()}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className="px-2 py-1 bg-blue-100 text-blue-700 text-xs font-medium rounded">
                        {image.eye}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                      {image.type}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
                      {image.photographer}
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-600 max-w-md truncate">
                      {image.notes}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm">
                      <button
                        onClick={() => handleImageClick(image)}
                        className="text-emerald-600 hover:text-emerald-700 font-medium"
                      >
                        View
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* Compare Mode */}
        {compareMode && (
          <div className="space-y-6">
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
              {mockImages.map((image) => (
                <div
                  key={image.id}
                  onClick={() => handleCompareToggle(image)}
                  className={`group relative bg-gray-900 rounded-lg overflow-hidden cursor-pointer aspect-square border-2 transition-all ${
                    compareImages.find((img) => img.id === image.id)
                      ? "border-emerald-500 ring-4 ring-emerald-200"
                      : "border-gray-200 hover:border-emerald-300"
                  }`}
                >
                  <div className="absolute inset-0 bg-gradient-radial from-orange-900 via-red-900 to-black">
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-24 h-24 bg-yellow-500 rounded-full opacity-30 blur-2xl" />
                  </div>

                  <div className="absolute top-2 left-2 right-2 flex items-center justify-between">
                    <span className="px-2 py-1 bg-blue-600/90 text-white text-xs font-medium rounded">
                      {image.eye}
                    </span>
                    <span className="px-2 py-1 bg-purple-600/90 text-white text-xs font-medium rounded">
                      {new Date(image.date).toLocaleDateString("en-US", { month: "short", year: "2-digit" })}
                    </span>
                  </div>
                </div>
              ))}
            </div>

            {compareImages.length === 2 && (
              <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
                  <ArrowLeftRight className="w-5 h-5 text-emerald-600" />
                  Side-by-Side Comparison
                </h2>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {compareImages.map((image) => (
                    <div key={image.id} className="space-y-4">
                      <div className="relative bg-gray-900 rounded-lg overflow-hidden aspect-square">
                        <div className="absolute inset-0 bg-gradient-radial from-orange-900 via-red-900 to-black">
                          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-32 h-32 bg-yellow-500 rounded-full opacity-30 blur-3xl" />
                        </div>
                      </div>

                      <div className="space-y-2">
                        <div className="flex items-center justify-between">
                          <h3 className="text-lg font-semibold text-gray-900">
                            {new Date(image.date).toLocaleDateString()}
                          </h3>
                          <span className="px-2 py-1 bg-blue-100 text-blue-700 text-xs font-medium rounded">
                            {image.eye}
                          </span>
                        </div>
                        <p className="text-sm text-gray-600">{image.type}</p>
                        <p className="text-sm text-gray-700">{image.notes}</p>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="mt-6 p-4 bg-blue-50 rounded-lg border border-blue-200">
                  <h3 className="text-sm font-semibold text-blue-900 mb-2">Comparison Notes</h3>
                  <p className="text-sm text-blue-700">
                    Time between images:{" "}
                    {Math.round(
                      (new Date(compareImages[0].date).getTime() -
                        new Date(compareImages[1].date).getTime()) /
                        (1000 * 60 * 60 * 24)
                    )}{" "}
                    days
                  </p>
                  <p className="text-sm text-blue-700 mt-1">
                    Both images show stable retinal appearance with no significant changes detected.
                  </p>
                </div>
              </div>
            )}
          </div>
        )}

        {/* Full Image Modal */}
        {selectedImage && (
          <div className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-4">
            <div className="bg-white rounded-lg max-w-6xl w-full max-h-[90vh] overflow-hidden flex flex-col">
              {/* Modal Header */}
              <div className="flex items-center justify-between p-4 border-b border-gray-200">
                <div>
                  <h3 className="text-lg font-semibold text-gray-900">
                    {new Date(selectedImage.date).toLocaleDateString()} - {selectedImage.eye}
                  </h3>
                  <p className="text-sm text-gray-600">{selectedImage.type}</p>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => setZoom(Math.max(50, zoom - 25))}
                    className="p-2 hover:bg-gray-100 rounded-lg transition"
                  >
                    <ZoomOut className="w-5 h-5 text-gray-600" />
                  </button>
                  <span className="text-sm font-medium text-gray-700 min-w-[60px] text-center">
                    {zoom}%
                  </span>
                  <button
                    onClick={() => setZoom(Math.min(400, zoom + 25))}
                    className="p-2 hover:bg-gray-100 rounded-lg transition"
                  >
                    <ZoomIn className="w-5 h-5 text-gray-600" />
                  </button>
                  <button className="p-2 hover:bg-gray-100 rounded-lg transition ml-2">
                    <Download className="w-5 h-5 text-gray-600" />
                  </button>
                  <button className="p-2 hover:bg-gray-100 rounded-lg transition">
                    <Share2 className="w-5 h-5 text-gray-600" />
                  </button>
                  <button
                    onClick={() => setSelectedImage(null)}
                    className="p-2 hover:bg-gray-100 rounded-lg transition ml-2"
                  >
                    <X className="w-5 h-5 text-gray-600" />
                  </button>
                </div>
              </div>

              {/* Modal Content */}
              <div className="flex-1 overflow-auto p-6">
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                  {/* Image Viewer */}
                  <div className="lg:col-span-2">
                    <div className="relative bg-gray-900 rounded-lg overflow-hidden" style={{ height: "500px" }}>
                      <div
                        className="absolute inset-0 bg-gradient-radial from-orange-900 via-red-900 to-black transition-transform"
                        style={{ transform: `scale(${zoom / 100})` }}
                      >
                        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-48 bg-yellow-500 rounded-full opacity-30 blur-3xl" />
                        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-24 h-24 bg-pink-600 rounded-full opacity-20 blur-2xl" />

                        {showAnnotations && (
                          <div className="absolute top-1/2 left-1/4 w-3 h-3 bg-emerald-500 rounded-full border-2 border-white shadow-lg" />
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Details Panel */}
                  <div className="space-y-4">
                    <div>
                      <h4 className="text-sm font-semibold text-gray-900 mb-2">Image Details</h4>
                      <div className="space-y-2 text-sm">
                        <div className="flex justify-between">
                          <span className="text-gray-600">Date:</span>
                          <span className="font-medium text-gray-900">
                            {new Date(selectedImage.date).toLocaleDateString()}
                          </span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-600">Eye:</span>
                          <span className="font-medium text-gray-900">{selectedImage.eye}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-600">Type:</span>
                          <span className="font-medium text-gray-900">{selectedImage.type}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-600">Photographer:</span>
                          <span className="font-medium text-gray-900">{selectedImage.photographer}</span>
                        </div>
                      </div>
                    </div>

                    <div className="pt-4 border-t border-gray-200">
                      <h4 className="text-sm font-semibold text-gray-900 mb-2">Clinical Notes</h4>
                      <p className="text-sm text-gray-700">{selectedImage.notes}</p>
                    </div>

                    <div className="pt-4 border-t border-gray-200">
                      <div className="flex items-center justify-between mb-2">
                        <h4 className="text-sm font-semibold text-gray-900 flex items-center gap-2">
                          <MessageSquare className="w-4 h-4" />
                          Annotations
                        </h4>
                        <button
                          onClick={() => setShowAnnotations(!showAnnotations)}
                          className="text-xs text-emerald-600 hover:text-emerald-700 font-medium"
                        >
                          {showAnnotations ? "Hide" : "Show"}
                        </button>
                      </div>
                      <ul className="space-y-1">
                        {selectedImage.annotations.map((annotation, index) => (
                          <li key={index} className="text-sm text-gray-700 flex items-start gap-2">
                            <span className="text-emerald-600 mt-1">•</span>
                            {annotation}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Info Panel */}
        <div className="mt-6 bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
            <Info className="w-5 h-5 text-blue-600" />
            About Fundus Photography
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h3 className="text-sm font-semibold text-gray-900 mb-2">What is Fundus Photography?</h3>
              <p className="text-sm text-gray-700 mb-3">
                Fundus photography captures detailed images of the interior surface of your eye, including
                the retina, optic disc, macula, and blood vessels. These images help detect and monitor eye
                diseases.
              </p>
            </div>
            <div>
              <h3 className="text-sm font-semibold text-gray-900 mb-2">Image Types</h3>
              <ul className="space-y-2 text-sm text-gray-700">
                <li><strong>Color:</strong> Standard full-color retinal imaging</li>
                <li><strong>Red-free:</strong> Enhanced view of nerve fiber layer and blood vessels</li>
                <li><strong>Autofluorescence:</strong> Shows retinal pigment epithelium health</li>
                <li><strong>FAF:</strong> Fundus autofluorescence for advanced diagnostics</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
