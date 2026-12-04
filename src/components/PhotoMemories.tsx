import React, { useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Check, ImagePlus, Pencil, Trash2, Upload, X } from 'lucide-react';
import { PhotoMemory } from '../types/content';
import { resizeImageFileToDataUrl } from '../data/defaultContent';

interface PhotoMemoriesProps {
  photos: PhotoMemory[];
  onAddPhotos: (newPhotos: PhotoMemory[]) => void;
  onUpdatePhoto: (updated: PhotoMemory) => void;
  onDeletePhoto: (id: string) => void;
}

export const PhotoMemories: React.FC<PhotoMemoriesProps> = ({
  photos,
  onAddPhotos,
  onUpdatePhoto,
  onDeletePhoto,
}) => {
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const replaceInputRef = useRef<HTMLInputElement | null>(null);
  const [selectedPhotoId, setSelectedPhotoId] = useState<string | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const [editingCaption, setEditingCaption] = useState('');
  const [editingDate, setEditingDate] = useState('');
  const [isEditingModal, setIsEditingModal] = useState(false);

  const selectedPhoto = photos.find((p) => p.id === selectedPhotoId) ?? null;

  const processFiles = async (files: FileList | null) => {
    if (!files || files.length === 0) return;
    setIsUploading(true);
    try {
      const imageFiles = Array.from(files).filter((f) => f.type.startsWith('image/'));
      const added: PhotoMemory[] = [];
      for (let i = 0; i < imageFiles.length; i += 1) {
        const file = imageFiles[i];
        const dataUrl = await resizeImageFileToDataUrl(file);
        const cleanName = file.name.replace(/\.[^/.]+$/, '').replace(/[-_]+/g, ' ');
        added.push({
          id: `photo-${Date.now()}-${i}`,
          imageUrl: dataUrl,
          caption: cleanName ? `${cleanName} — a favorite memory.` : 'A moment worth keeping forever.',
          dateLabel: 'Added Memory',
          tilt: (photos.length + i) % 2 === 0 ? -1.8 : 1.9,
        });
      }
      if (added.length > 0) {
        onAddPhotos(added);
      }
    } finally {
      setIsUploading(false);
    }
  };

  const handleOpenLightbox = (photo: PhotoMemory) => {
    setSelectedPhotoId(photo.id);
    setEditingCaption(photo.caption);
    setEditingDate(photo.dateLabel);
    setIsEditingModal(false);
  };

  const handleSaveModalEdit = () => {
    if (!selectedPhoto) return;
    onUpdatePhoto({
      ...selectedPhoto,
      caption: editingCaption.trim() || 'A moment worth keeping forever.',
      dateLabel: editingDate.trim() || 'Cherished Memory',
    });
    setIsEditingModal(false);
  };

  const handleReplaceImage = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !selectedPhoto) return;
    const dataUrl = await resizeImageFileToDataUrl(file);
    onUpdatePhoto({
      ...selectedPhoto,
      imageUrl: dataUrl,
    });
    e.target.value = '';
  };

  return (
    <section id="memories" className="relative px-4 py-20 sm:px-6 lg:py-28">
      <div className="mx-auto max-w-6xl">
        {/* Section Header */}
        <div className="mb-12 flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
          <div>
            <p className="mb-2 text-xs font-medium tracking-[0.16em] text-[#C83E67]">
              My Favourite Pictures ❤️
            </p>
            <h2 className="font-editorial text-3xl font-semibold text-[#3B1522] sm:text-5xl">
              A Few Pictures, A Million Feelings
            </h2>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#7C4D5E] sm:text-base">
              Some of my favourite pictures of the person who makes my world a little more beautiful. Every picture has its own charm, and I could never get tired of looking at you. 🥹💕
            </p>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              multiple
              className="hidden"
              onChange={(e) => {
                void processFiles(e.target.files);
                e.target.value = '';
              }}
            />
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              disabled={isUploading}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[#C83E67] px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#AD2D53] disabled:opacity-60 whitespace-nowrap"
            >
              <ImagePlus className="h-4 w-4" aria-hidden="true" />
              <span>{isUploading ? 'Adding Photo...' : 'Add Your Photos'}</span>
            </button>
          </div>
        </div>

        {/* Polaroid Grid */}
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {photos.map((photo) => (
            <button
              key={photo.id}
              type="button"
              onClick={() => handleOpenLightbox(photo)}
              style={{ '--polaroid-tilt': `${photo.tilt}deg` } as React.CSSProperties}
              className="polaroid-shadow group relative flex flex-col border border-[#F3D4DF]/80 bg-white p-4 pb-6 text-left transition-all duration-300 ease-out [transform:rotate(var(--polaroid-tilt))] hover:z-10 hover:scale-[1.02] hover:[transform:rotate(0deg)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C83E67]"
            >
              {/* Photo Frame with Fallback Background */}
              <div className="relative aspect-square w-full overflow-hidden bg-gradient-to-br from-[#FDF2F5] via-[#FCE7EE] to-[#F9D5E2]">
                <img
                  src={photo.imageUrl}
                  alt={photo.caption}
                  referrerPolicy="no-referrer"
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#3B1522]/15 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
              </div>

              {/* Caption & Unboxed Date */}
              <div className="mt-4 flex flex-1 flex-col justify-between gap-2 px-1">
                <p className="font-editorial text-xl leading-snug font-medium italic text-[#3B1522]">
                  {photo.caption}
                </p>
                <div className="flex items-center justify-between text-xs text-[#7C4D5E]">
                  <span>{photo.dateLabel}</span>
                  <span className="opacity-0 transition-opacity duration-200 group-hover:opacity-100">
                    Click to view or edit
                  </span>
                </div>
              </div>
            </button>
          ))}

          {/* Easy Drag-and-Drop Polaroid Uploader Card */}
          <div
            onDragOver={(e) => {
              e.preventDefault();
              setIsDragging(true);
            }}
            onDragLeave={() => setIsDragging(false)}
            onDrop={(e) => {
              e.preventDefault();
              setIsDragging(false);
              void processFiles(e.dataTransfer.files);
            }}
            className={`flex min-h-[340px] flex-col items-center justify-center border-2 border-dashed p-8 text-center transition-colors duration-200 ${
              isDragging
                ? 'border-[#C83E67] bg-[#FCE7EE]/70'
                : 'border-[#E9C3D1] bg-[#FDF2F5]/60 hover:border-[#C83E67]/70 hover:bg-[#FDF2F5]'
            }`}
          >
            <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-full border border-[#F3D4DF] bg-white text-[#C83E67] shadow-sm">
              <Upload className="h-6 w-6" aria-hidden="true" />
            </div>
            <h3 className="font-editorial mb-2 text-2xl font-semibold text-[#3B1522]">
              Add a New Polaroid
            </h3>
            <p className="mb-6 max-w-xs text-sm text-[#7C4D5E]">
              Drop your favorite pictures here or choose files from your phone or computer.
            </p>
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-[#F3D4DF] bg-white px-5 py-2.5 text-xs font-semibold text-[#3B1522] transition-colors hover:bg-[#FCE7EE] whitespace-nowrap"
            >
              <ImagePlus className="h-4 w-4 text-[#C83E67]" aria-hidden="true" />
              <span>Choose Image</span>
            </button>
          </div>
        </div>
      </div>

      {/* Fullscreen Lightbox & Inline Polaroid Editor */}
      <AnimatePresence>
        {selectedPhoto && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#2A0E17]/75 p-4 backdrop-blur-sm"
            onClick={() => setSelectedPhotoId(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-xl border border-[#F3D4DF] bg-white p-5 pb-7 shadow-2xl sm:p-6"
            >
              <button
                type="button"
                onClick={() => setSelectedPhotoId(null)}
                aria-label="Close photo preview"
                className="absolute top-3 right-3 z-10 inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/95 text-[#3B1522] shadow-md transition-colors hover:bg-[#FDF2F5]"
              >
                <X className="h-5 w-5" />
              </button>

              <div className="relative aspect-square w-full overflow-hidden bg-[#FDF2F5]">
                <img
                  src={selectedPhoto.imageUrl}
                  alt={selectedPhoto.caption}
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover"
                />
              </div>

              <div className="mt-5">
                {isEditingModal ? (
                  <div className="space-y-3">
                    <div>
                      <label className="mb-1 block text-xs font-medium text-[#7C4D5E]">
                        Caption
                      </label>
                      <input
                        type="text"
                        value={editingCaption}
                        onChange={(e) => setEditingCaption(e.target.value)}
                        className="w-full rounded-lg border border-[#F3D4DF] bg-[#FFFDFD] px-3 py-2 text-sm text-[#3B1522] focus:border-[#C83E67] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="mb-1 block text-xs font-medium text-[#7C4D5E]">
                        Date or Label
                      </label>
                      <input
                        type="text"
                        value={editingDate}
                        onChange={(e) => setEditingDate(e.target.value)}
                        className="w-full rounded-lg border border-[#F3D4DF] bg-[#FFFDFD] px-3 py-2 text-sm text-[#3B1522] focus:border-[#C83E67] focus:outline-none"
                      />
                    </div>
                    <div className="flex items-center justify-end gap-2 pt-2">
                      <button
                        type="button"
                        onClick={() => setIsEditingModal(false)}
                        className="min-h-[40px] rounded-lg px-4 py-2 text-xs font-medium text-[#7C4D5E] hover:bg-[#FDF2F5]"
                      >
                        Cancel
                      </button>
                      <button
                        type="button"
                        onClick={handleSaveModalEdit}
                        className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg bg-[#C83E67] px-4 py-2 text-xs font-semibold text-white hover:bg-[#AD2D53]"
                      >
                        <Check className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Save Changes</span>
                      </button>
                    </div>
                  </div>
                ) : (
                  <div>
                    <p className="font-editorial text-2xl font-medium italic text-[#3B1522]">
                      {selectedPhoto.caption}
                    </p>
                    <p className="mt-1 text-xs text-[#7C4D5E]">
                      {selectedPhoto.dateLabel}
                    </p>

                    <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-[#F3D4DF]/70 pt-4">
                      <div className="flex flex-wrap items-center gap-2">
                        <input
                          ref={replaceInputRef}
                          type="file"
                          accept="image/*"
                          className="hidden"
                          onChange={(e) => void handleReplaceImage(e)}
                        />
                        <button
                          type="button"
                          onClick={() => replaceInputRef.current?.click()}
                          className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-[#F3D4DF] bg-[#FDF2F5] px-3.5 py-2 text-xs font-medium text-[#3B1522] hover:bg-[#FCE7EE] whitespace-nowrap"
                        >
                          <Upload className="h-3.5 w-3.5 text-[#C83E67]" aria-hidden="true" />
                          <span>Replace Photo</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => setIsEditingModal(true)}
                          className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-[#F3D4DF] bg-white px-3.5 py-2 text-xs font-medium text-[#3B1522] hover:bg-[#FDF2F5] whitespace-nowrap"
                        >
                          <Pencil className="h-3.5 w-3.5 text-[#C83E67]" aria-hidden="true" />
                          <span>Edit Caption</span>
                        </button>
                      </div>

                      {photos.length > 1 && (
                        <button
                          type="button"
                          onClick={() => {
                            onDeletePhoto(selectedPhoto.id);
                            setSelectedPhotoId(null);
                          }}
                          className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg px-3 py-2 text-xs font-medium text-[#9F1239] hover:bg-[#FFF1F2] whitespace-nowrap"
                        >
                          <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Remove</span>
                        </button>
                      )}
                    </div>
                  </div>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
