import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Camera, MapPin, Upload, X, CheckCircle2, AlertTriangle, Loader2 } from 'lucide-react';
import { Severity } from '../types';
import { useAuth } from '../contexts/AuthContext';

const Report = () => {
  const { user } = useAuth();
  const [image, setImage] = useState<string | null>(null);
  const [description, setDescription] = useState('');
  const [severity, setSeverity] = useState<Severity>('Medium');
  const [location, setLocation] = useState<{ lat: number; lng: number; address: string } | null>(null);
  const [isLocating, setIsLocating] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImage(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const detectLocation = () => {
    setIsLocating(true);
    if ("geolocation" in navigator) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setLocation({
            lat: position.coords.latitude,
            lng: position.coords.longitude,
            address: "Current Location (GPS Detected)"
          });
          setIsLocating(false);
        },
        (error) => {
          console.error("Error getting location:", error);
          setIsLocating(false);
          alert("Could not detect location. Please enable GPS.");
        }
      );
    } else {
      setIsLocating(false);
      alert("Geolocation is not supported by your browser.");
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!image || !location || !user) {
      alert("Please upload an image and detect your location.");
      return;
    }

    setIsSubmitting(true);
    // Simulate API call for frontend-only demo
    setTimeout(() => {
      setIsSubmitting(false);
      setShowSuccess(true);
      // Reset form
      setImage(null);
      setDescription('');
      setSeverity('Medium');
      setLocation(null);
    }, 1500);
  };

  return (
    <div className="max-w-2xl mx-auto pb-24 md:pb-10">
      <div className="mb-8">
        <h1 className="text-3xl font-black tracking-tight mb-2">REPORT A POTHOLE</h1>
        <p className="text-neutral-500 font-medium">Provide details about the road damage to help us fix it faster.</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Image Upload */}
        <div className="space-y-2">
          <label className="text-sm font-bold uppercase tracking-wider text-neutral-500">Pothole Photo</label>
          <div
            onClick={() => !image && fileInputRef.current?.click()}
            className={`relative h-64 rounded-3xl border-2 border-dashed transition-all flex flex-col items-center justify-center cursor-pointer overflow-hidden ${
              image ? 'border-transparent' : 'border-neutral-300 hover:border-road-yellow bg-neutral-50'
            }`}
          >
            {image ? (
              <>
                <img src={image} alt="Preview" className="w-full h-full object-cover" />
                <button
                  type="button"
                  onClick={(e) => { e.stopPropagation(); setImage(null); }}
                  className="absolute top-4 right-4 bg-road-black/80 text-white p-2 rounded-full hover:bg-road-black transition-colors"
                >
                  <X size={20} />
                </button>
              </>
            ) : (
              <div className="text-center space-y-4 p-6">
                <div className="w-16 h-16 bg-white rounded-2xl shadow-sm flex items-center justify-center mx-auto">
                  <Camera size={32} className="text-road-yellow" />
                </div>
                <div>
                  <p className="font-bold text-lg">Tap to take a photo</p>
                  <p className="text-neutral-400 text-sm">or upload from your gallery</p>
                </div>
                <div className="inline-flex items-center gap-2 bg-road-black text-white px-4 py-2 rounded-xl text-sm font-bold">
                  <Upload size={16} />
                  Choose File
                </div>
              </div>
            )}
            <input
              type="file"
              ref={fileInputRef}
              onChange={handleImageUpload}
              accept="image/*"
              capture="environment"
              className="hidden"
            />
          </div>
        </div>

        {/* Location Detection */}
        <div className="space-y-2">
          <label className="text-sm font-bold uppercase tracking-wider text-neutral-500">Location</label>
          <div className="flex gap-3">
            <div className="flex-1 bg-white border border-neutral-200 rounded-2xl px-4 py-3 flex items-center gap-3">
              <MapPin className={location ? "text-road-yellow" : "text-neutral-300"} size={20} />
              <span className={`text-sm font-medium truncate ${location ? "text-road-black" : "text-neutral-400"}`}>
                {location ? location.address : "Location not detected yet"}
              </span>
            </div>
            <button
              type="button"
              onClick={detectLocation}
              disabled={isLocating}
              className="bg-road-black text-white px-6 rounded-2xl font-bold flex items-center gap-2 hover:bg-neutral-800 transition-colors disabled:opacity-50"
            >
              {isLocating ? <Loader2 size={18} className="animate-spin" /> : <MapPin size={18} />}
              {isLocating ? "Locating..." : "Detect"}
            </button>
          </div>
        </div>

        {/* Description */}
        <div className="space-y-2">
          <label className="text-sm font-bold uppercase tracking-wider text-neutral-500">Description (Optional)</label>
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Describe the size, exact location, or any specific hazards..."
            className="w-full bg-white border border-neutral-200 rounded-2xl px-4 py-3 text-sm focus:ring-2 focus:ring-road-yellow focus:border-transparent outline-none min-h-[100px] resize-none"
          />
        </div>

        {/* Severity */}
        <div className="space-y-2">
          <label className="text-sm font-bold uppercase tracking-wider text-neutral-500">Severity Level</label>
          <div className="grid grid-cols-3 gap-3">
            {(['Low', 'Medium', 'High'] as Severity[]).map((level) => (
              <button
                key={level}
                type="button"
                onClick={() => setSeverity(level)}
                className={`py-3 rounded-2xl font-bold text-sm border-2 transition-all ${
                  severity === level
                    ? 'bg-road-yellow border-road-yellow text-road-black shadow-md'
                    : 'bg-white border-neutral-100 text-neutral-400 hover:border-neutral-200'
                }`}
              >
                {level}
              </button>
            ))}
          </div>
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full bg-road-black text-white py-5 rounded-3xl font-black text-xl flex items-center justify-center gap-3 hover:scale-[1.02] active:scale-[0.98] transition-all shadow-xl disabled:opacity-70"
        >
          {isSubmitting ? (
            <>
              <Loader2 size={24} className="animate-spin" />
              SUBMITTING REPORT...
            </>
          ) : (
            <>
              <AlertTriangle size={24} className="text-road-yellow" />
              SUBMIT REPORT
            </>
          )}
        </button>
      </form>

      {/* Success Popup */}
      <AnimatePresence>
        {showSuccess && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center p-6 bg-road-black/60 backdrop-blur-sm"
          >
            <motion.div
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              className="bg-white rounded-[40px] p-10 max-w-sm w-full text-center space-y-6 shadow-2xl"
            >
              <div className="w-24 h-24 bg-emerald-100 rounded-full flex items-center justify-center mx-auto">
                <CheckCircle2 size={48} className="text-emerald-600" />
              </div>
              <div className="space-y-2">
                <h2 className="text-2xl font-black tracking-tight">REPORT SUBMITTED!</h2>
                <p className="text-neutral-500 font-medium">Thank you for helping us keep our roads safe. We'll review your report shortly.</p>
              </div>
              <button
                onClick={() => setShowSuccess(false)}
                className="w-full bg-road-black text-white py-4 rounded-2xl font-bold hover:bg-neutral-800 transition-colors"
              >
                Got it, thanks!
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Report;
