"use client";

import { useState, useEffect } from "react";
import { useFramework } from "./FrameworkContext";
import { Upload, X, Image as ImageIcon, Package, DollarSign, Hash, Ruler, Weight, RefreshCw } from "lucide-react";

interface UploadEvent {
  id: string;
  timestamp: number;
  fileExtension: string;
  fileSize: number;
  success: boolean;
  duration?: number;
  error?: string;
}

const trackUploadEvent = (event: UploadEvent) => {
  if (typeof window === 'undefined') return;
  const events = JSON.parse(localStorage.getItem('uploadEvents') || '[]');
  events.push(event);
  // Keep only last 100 events
  const recentEvents = events.slice(-100);
  localStorage.setItem('uploadEvents', JSON.stringify(recentEvents));
};

export default function ProductAdminPanel() {
  const { selectedCategory, answers, updateAnswer } = useFramework();
  const categoryAnswers = answers[selectedCategory || ""] || {};

  const [productData, setProductData] = useState({
    title: categoryAnswers["product-title"] || "",
    description: categoryAnswers["product-description"] || "",
    price: categoryAnswers["product-price"] || "",
    sku: categoryAnswers["product-sku"] || "",
    imageUrl: categoryAnswers["product-image"] || "",
    length: categoryAnswers["product-length"] || "",
    width: categoryAnswers["product-width"] || "",
    height: categoryAnswers["product-height"] || "",
    weight: categoryAnswers["product-weight"] || "",
    category: categoryAnswers["product-category"] || "",
    tags: categoryAnswers["product-tags"] || "",
  });

  const [imagePreview, setImagePreview] = useState<string | null>(productData.imageUrl || null);
  const [isConverting, setIsConverting] = useState(false);
  const [conversionStatus, setConversionStatus] = useState<string | null>(null);

  const updateField = (field: string, value: string) => {
    setProductData(prev => ({ ...prev, [field]: value }));
    updateAnswer(selectedCategory || "", `product-${field}`, value);
  };

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const startTime = performance.now();
    const fileExtension = file.name.split('.').pop()?.toLowerCase() || 'unknown';
    const originalFileSize = file.size;
    const isHeicFormat = ['heic', 'heif'].includes(fileExtension);

    try {
      let processedFile = file;
      let finalExtension = fileExtension;
      let conversionDuration = 0;

      // Convert HEIC/HEIF to JPEG
      if (isHeicFormat) {
        setIsConverting(true);
        setConversionStatus('Converting HEIC/HEIF to JPEG...');
        
        const conversionStartTime = performance.now();
        try {
          // Dynamically import heic2any only when needed (client-side only)
          const heic2any = (await import('heic2any')).default;
          const convertedBlob = await heic2any({
            blob: file,
            toType: 'image/jpeg',
            quality: 0.9
          }) as Blob[];
          
          const conversionEndTime = performance.now();
          conversionDuration = conversionEndTime - conversionStartTime;
          
          // Get the first converted image
          processedFile = new File(
            [convertedBlob[0]], 
            file.name.replace(/\.(heic|heif)$/i, '.jpg'),
            { type: 'image/jpeg' }
          );
          finalExtension = 'jpg';
          
          setConversionStatus(`Converted to JPEG (${(conversionDuration / 1000).toFixed(2)}s)`);
          
          // Track conversion event
          trackUploadEvent({
            id: `conversion-${Date.now()}-${Math.random()}`,
            timestamp: Date.now(),
            fileExtension: fileExtension,
            fileSize: originalFileSize,
            success: true,
            duration: conversionDuration
          });
        } catch (conversionError) {
          setIsConverting(false);
          setConversionStatus(null);
          
          // Track failed conversion
          trackUploadEvent({
            id: `conversion-${Date.now()}-${Math.random()}`,
            timestamp: Date.now(),
            fileExtension: fileExtension,
            fileSize: originalFileSize,
            success: false,
            duration: conversionDuration,
            error: 'HEIC conversion failed'
          });
          
          alert('Failed to convert HEIC/HEIF file. Please try a different image format.');
          return;
        }
      }

      // Read the processed file
      const reader = new FileReader();
      
      reader.onloadend = () => {
        const endTime = performance.now();
        const totalDuration = endTime - startTime;
        const result = reader.result as string;
        setImagePreview(result);
        updateField("image", result);
        
        setIsConverting(false);
        setTimeout(() => setConversionStatus(null), 3000);
        
        // Track successful upload (with converted format if applicable)
        trackUploadEvent({
          id: `upload-${Date.now()}-${Math.random()}`,
          timestamp: Date.now(),
          fileExtension: finalExtension,
          fileSize: processedFile.size,
          success: true,
          duration: totalDuration
        });
      };
      
      reader.onerror = () => {
        const endTime = performance.now();
        const duration = endTime - startTime;
        
        setIsConverting(false);
        setConversionStatus(null);
        
        // Track failed upload
        trackUploadEvent({
          id: `upload-${Date.now()}-${Math.random()}`,
          timestamp: Date.now(),
          fileExtension: finalExtension,
          fileSize: processedFile.size,
          success: false,
          duration,
          error: 'File read error'
        });
      };
      
      reader.readAsDataURL(processedFile);
    } catch (error) {
      setIsConverting(false);
      setConversionStatus(null);
      console.error('Upload error:', error);
      alert('An error occurred while processing the image.');
    }
  };

  const removeImage = () => {
    setImagePreview(null);
    updateField("image", "");
  };

  return (
    <div className="space-y-6">
      <div className="bg-gradient-to-r from-blue-50 to-purple-50 border border-blue-200 rounded-lg p-4 mb-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-2">Product Detail Page (PDP) Admin Panel</h3>
        <p className="text-sm text-gray-600">Curate and manage your product information for the product detail page experience.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Left Column - Product Information */}
        <div className="space-y-6">
          {/* Product Title */}
          <div>
            <label className="block text-sm font-semibold text-gray-900 mb-2 flex items-center gap-2">
              <Package className="w-4 h-4 text-blue-600" />
              Product Title
            </label>
            <input
              type="text"
              value={productData.title}
              onChange={(e) => updateField("title", e.target.value)}
              placeholder="Enter product name..."
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
            />
          </div>

          {/* Description */}
          <div>
            <label className="block text-sm font-semibold text-gray-900 mb-2">Product Description</label>
            <textarea
              value={productData.description}
              onChange={(e) => updateField("description", e.target.value)}
              placeholder="Enter detailed product description..."
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none text-sm"
              rows={6}
            />
          </div>

          {/* Price & SKU */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-semibold text-gray-900 mb-2 flex items-center gap-2">
                <DollarSign className="w-4 h-4 text-green-600" />
                Price
              </label>
              <input
                type="text"
                value={productData.price}
                onChange={(e) => updateField("price", e.target.value)}
                placeholder="0.00"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
              />
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-900 mb-2 flex items-center gap-2">
                <Hash className="w-4 h-4 text-gray-600" />
                SKU
              </label>
              <input
                type="text"
                value={productData.sku}
                onChange={(e) => updateField("sku", e.target.value)}
                placeholder="SKU-12345"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
              />
            </div>
          </div>

          {/* Category & Tags */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-semibold text-gray-900 mb-2">Category</label>
              <input
                type="text"
                value={productData.category}
                onChange={(e) => updateField("category", e.target.value)}
                placeholder="e.g., Electronics"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
              />
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-900 mb-2">Tags</label>
              <input
                type="text"
                value={productData.tags}
                onChange={(e) => updateField("tags", e.target.value)}
                placeholder="tag1, tag2, tag3"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
              />
            </div>
          </div>
        </div>

        {/* Right Column - Image & Dimensions */}
        <div className="space-y-6">
          {/* Image Upload */}
          <div>
            <label className="block text-sm font-semibold text-gray-900 mb-2 flex items-center gap-2">
              <ImageIcon className="w-4 h-4 text-purple-600" />
              Product Image
            </label>
            {isConverting && (
              <div className="mb-3 p-3 bg-blue-50 border border-blue-200 rounded-lg flex items-center gap-3">
                <RefreshCw className="w-5 h-5 text-blue-600 animate-spin" />
                <div className="flex-1">
                  <div className="text-sm font-medium text-blue-900">{conversionStatus}</div>
                  <div className="text-xs text-blue-600">HEIC/HEIF files are automatically converted to JPEG</div>
                </div>
              </div>
            )}
            {conversionStatus && !isConverting && (
              <div className="mb-3 p-3 bg-green-50 border border-green-200 rounded-lg">
                <div className="text-sm text-green-800">{conversionStatus}</div>
              </div>
            )}
            {imagePreview ? (
              <div className="relative border-2 border-dashed border-gray-300 rounded-lg p-4">
                <img
                  src={imagePreview}
                  alt="Product preview"
                  className="w-full h-64 object-contain rounded-lg bg-gray-50"
                />
                <button
                  onClick={removeImage}
                  className="absolute top-2 right-2 p-2 bg-red-600 text-white rounded-full hover:bg-red-700 transition-colors"
                  title="Remove image"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            ) : (
              <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center hover:border-blue-400 transition-colors">
                <input
                  type="file"
                  accept="image/*,.heic,.heif"
                  onChange={handleImageUpload}
                  className="hidden"
                  id="image-upload"
                  disabled={isConverting}
                />
                <label
                  htmlFor="image-upload"
                  className={`cursor-pointer flex flex-col items-center gap-3 ${isConverting ? 'opacity-50 cursor-not-allowed' : ''}`}
                >
                  <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                    {isConverting ? (
                      <RefreshCw className="w-6 h-6 text-blue-600 animate-spin" />
                    ) : (
                      <Upload className="w-6 h-6 text-blue-600" />
                    )}
                  </div>
                  <div className="text-sm text-gray-600">
                    <span className="text-blue-600 font-medium">Click to upload</span> or drag and drop
                  </div>
                  <div className="text-xs text-gray-500">PNG, JPG, GIF, HEIC, HEIF up to 10MB</div>
                  <div className="text-xs text-blue-600 mt-1">
                    <span className="font-medium">Note:</span> HEIC/HEIF files will be automatically converted to JPEG
                  </div>
                </label>
              </div>
            )}
          </div>

          {/* Dimensions */}
          <div className="bg-gray-50 border border-gray-200 rounded-lg p-4">
            <label className="block text-sm font-semibold text-gray-900 mb-4 flex items-center gap-2">
              <Ruler className="w-4 h-4 text-blue-600" />
              Product Dimensions
            </label>
            <div className="grid grid-cols-3 gap-4">
              <div>
                <label className="block text-xs text-gray-600 mb-1">Length</label>
                <div className="flex items-center gap-2">
                  <input
                    type="text"
                    value={productData.length}
                    onChange={(e) => updateField("length", e.target.value)}
                    placeholder="0"
                    className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
                  />
                  <span className="text-xs text-gray-500">in</span>
                </div>
              </div>
              <div>
                <label className="block text-xs text-gray-600 mb-1">Width</label>
                <div className="flex items-center gap-2">
                  <input
                    type="text"
                    value={productData.width}
                    onChange={(e) => updateField("width", e.target.value)}
                    placeholder="0"
                    className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
                  />
                  <span className="text-xs text-gray-500">in</span>
                </div>
              </div>
              <div>
                <label className="block text-xs text-gray-600 mb-1">Height</label>
                <div className="flex items-center gap-2">
                  <input
                    type="text"
                    value={productData.height}
                    onChange={(e) => updateField("height", e.target.value)}
                    placeholder="0"
                    className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
                  />
                  <span className="text-xs text-gray-500">in</span>
                </div>
              </div>
            </div>
            <div className="mt-4">
              <label className="block text-xs text-gray-600 mb-1 flex items-center gap-2">
                <Weight className="w-4 h-4 text-gray-600" />
                Weight
              </label>
              <div className="flex items-center gap-2">
                <input
                  type="text"
                  value={productData.weight}
                  onChange={(e) => updateField("weight", e.target.value)}
                  placeholder="0"
                  className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
                />
                <span className="text-xs text-gray-500">lbs</span>
              </div>
            </div>
          </div>

          {/* Dimensions Summary */}
          {(productData.length || productData.width || productData.height || productData.weight) && (
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
              <h4 className="text-sm font-semibold text-blue-900 mb-2">Dimensions Summary</h4>
              <div className="text-sm text-blue-800 space-y-1">
                {productData.length && productData.width && productData.height && (
                  <div>
                    <strong>Size:</strong> {productData.length}" × {productData.width}" × {productData.height}"
                  </div>
                )}
                {productData.weight && (
                  <div>
                    <strong>Weight:</strong> {productData.weight} lbs
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Preview Section */}
      {(productData.title || productData.description || imagePreview) && (
        <div className="mt-6 border-t border-gray-200 pt-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Product Preview</h3>
          <div className="bg-white border border-gray-200 rounded-lg p-6 shadow-sm">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {imagePreview && (
                <div className="aspect-square bg-gray-50 rounded-lg overflow-hidden">
                  <img
                    src={imagePreview}
                    alt={productData.title || "Product"}
                    className="w-full h-full object-contain"
                  />
                </div>
              )}
              <div className="space-y-4">
                {productData.title && (
                  <h2 className="text-2xl font-bold text-gray-900">{productData.title}</h2>
                )}
                {productData.price && (
                  <div className="text-3xl font-bold text-green-600">${productData.price}</div>
                )}
                {productData.description && (
                  <div className="text-sm text-gray-600 whitespace-pre-wrap">{productData.description}</div>
                )}
                {(productData.length || productData.width || productData.height || productData.weight) && (
                  <div className="pt-4 border-t border-gray-200">
                    <h4 className="text-sm font-semibold text-gray-900 mb-2">Specifications</h4>
                    <div className="text-xs text-gray-600 space-y-1">
                      {productData.length && productData.width && productData.height && (
                        <div>Dimensions: {productData.length}" × {productData.width}" × {productData.height}"</div>
                      )}
                      {productData.weight && <div>Weight: {productData.weight} lbs</div>}
                      {productData.sku && <div>SKU: {productData.sku}</div>}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

