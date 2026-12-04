import React, { useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  ImagePlus,
  Music,
  Plus,
  RotateCcw,
  Trash2,
  X,
} from 'lucide-react';
import { SurpriseContent } from '../types/content';
import { resizeImageFileToDataUrl } from '../data/defaultContent';

interface CustomizeDrawerProps {
  isOpen: boolean;
  content: SurpriseContent;
  onClose: () => void;
  onChange: (next: SurpriseContent) => void;
  onReset: () => void;
}

type CustomizeTab = 'welcome' | 'messages' | 'photos' | 'scrapbook' | 'letter';

const TABS: { id: CustomizeTab; label: string }[] = [
  { id: 'welcome', label: 'Welcome' },
  { id: 'messages', label: 'Messages' },
  { id: 'photos', label: 'Photos' },
  { id: 'scrapbook', label: 'Scrapbook' },
  { id: 'letter', label: 'Letter & Music' },
];

export const CustomizeDrawer: React.FC<CustomizeDrawerProps> = ({
  isOpen,
  content,
  onClose,
  onChange,
  onReset,
}) => {
  const [activeTab, setActiveTab] = useState<CustomizeTab>('welcome');
  const [confirmReset, setConfirmReset] = useState(false);
  const photoUploadRef = useRef<HTMLInputElement | null>(null);
  const audioUploadRef = useRef<HTMLInputElement | null>(null);

  const handlePhotoUpload = async (files: FileList | null) => {
    if (!files || files.length === 0) return;
    const imageFiles = Array.from(files).filter((f) => f.type.startsWith('image/'));
    const nextPhotos = [...content.photos];
    for (let i = 0; i < imageFiles.length; i += 1) {
      const dataUrl = await resizeImageFileToDataUrl(imageFiles[i]);
      nextPhotos.push({
        id: `photo-${Date.now()}-${i}`,
        imageUrl: dataUrl,
        caption: 'A favorite memory with you.',
        dateLabel: 'Cherished Day',
        tilt: (nextPhotos.length + i) % 2 === 0 ? -1.8 : 1.9,
      });
    }
    onChange({ ...content, photos: nextPhotos });
  };

  const handleAudioUpload = (file: File | undefined) => {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        onChange({
          ...content,
          customAudioDataUrl: reader.result,
          customAudioName: file.name,
        });
      }
    };
    reader.readAsDataURL(file);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-50 flex justify-end bg-[#2A0E17]/45 backdrop-blur-[2px]"
          onClick={onClose}
        >
          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            aria-label="Customize website content"
            className="flex h-full w-full max-w-xl flex-col border-l border-[#F3D4DF] bg-[#FFFDFD] shadow-2xl"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-[#F3D4DF] px-6 py-4">
              <div>
                <h2 className="font-editorial text-2xl font-semibold text-[#3B1522]">
                  Personalize Your Surprise
                </h2>
                <p className="text-xs text-[#7C4D5E]">
                  All changes save automatically in your browser.
                </p>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close customization panel"
                className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#F3D4DF] bg-white text-[#3B1522] hover:bg-[#FDF2F5]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Segmented Tab Controls */}
            <div className="border-b border-[#F3D4DF]/70 bg-[#FDF2F5]/70 px-6 py-3">
              <div className="flex flex-wrap gap-1.5">
                {TABS.map((tab) => {
                  const active = activeTab === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => setActiveTab(tab.id)}
                      className={`min-h-[36px] rounded-lg px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap ${
                        active
                          ? 'bg-[#C83E67] text-white shadow-sm'
                          : 'bg-white/80 text-[#7C4D5E] hover:bg-white hover:text-[#3B1522]'
                      }`}
                    >
                      {tab.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Scrollable Form Body */}
            <div className="flex-1 overflow-y-auto px-6 py-6">
              {activeTab === 'welcome' && (
                <div className="space-y-5">
                  <div>
                    <label className="mb-1.5 block text-xs font-medium text-[#7C4D5E]">
                      Website Title (Top Bar)
                    </label>
                    <input
                      type="text"
                      value={content.siteTitle}
                      onChange={(e) =>
                        onChange({ ...content, siteTitle: e.target.value })
                      }
                      className="w-full rounded-xl border border-[#F3D4DF] bg-white px-3.5 py-2.5 text-sm text-[#3B1522] focus:border-[#C83E67] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="mb-1.5 block text-xs font-medium text-[#7C4D5E]">
                      Welcome Greeting
                    </label>
                    <input
                      type="text"
                      value={content.welcomeGreeting}
                      onChange={(e) =>
                        onChange({ ...content, welcomeGreeting: e.target.value })
                      }
                      className="w-full rounded-xl border border-[#F3D4DF] bg-white px-3.5 py-2.5 text-sm text-[#3B1522] focus:border-[#C83E67] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="mb-1.5 block text-xs font-medium text-[#7C4D5E]">
                      Welcome Subtitle
                    </label>
                    <input
                      type="text"
                      value={content.welcomeSubtitle}
                      onChange={(e) =>
                        onChange({ ...content, welcomeSubtitle: e.target.value })
                      }
                      className="w-full rounded-xl border border-[#F3D4DF] bg-white px-3.5 py-2.5 text-sm text-[#3B1522] focus:border-[#C83E67] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="mb-1.5 block text-xs font-medium text-[#7C4D5E]">
                      Button Label
                    </label>
                    <input
                      type="text"
                      value={content.welcomeButtonLabel}
                      onChange={(e) =>
                        onChange({
                          ...content,
                          welcomeButtonLabel: e.target.value,
                        })
                      }
                      className="w-full rounded-xl border border-[#F3D4DF] bg-white px-3.5 py-2.5 text-sm text-[#3B1522] focus:border-[#C83E67] focus:outline-none"
                    />
                  </div>
                </div>
              )}

              {activeTab === 'messages' && (
                <div className="space-y-6">
                  {content.messages.map((msg, idx) => (
                    <div
                      key={msg.id}
                      className="space-y-3 rounded-2xl border border-[#F3D4DF] bg-[#FDF2F5]/40 p-4"
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-semibold text-[#C83E67]">
                          Message {idx + 1}
                        </span>
                        {content.messages.length > 1 && (
                          <button
                            type="button"
                            onClick={() =>
                              onChange({
                                ...content,
                                messages: content.messages.filter(
                                  (m) => m.id !== msg.id
                                ),
                              })
                            }
                            aria-label={`Remove message ${idx + 1}`}
                            className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-[#9F1239] hover:bg-[#FFF1F2]"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        )}
                      </div>
                      <input
                        type="text"
                        placeholder="Chapter label"
                        value={msg.note}
                        onChange={(e) =>
                          onChange({
                            ...content,
                            messages: content.messages.map((m) =>
                              m.id === msg.id ? { ...m, note: e.target.value } : m
                            ),
                          })
                        }
                        className="w-full rounded-lg border border-[#F3D4DF] bg-white px-3 py-2 text-xs text-[#3B1522] focus:border-[#C83E67] focus:outline-none"
                      />
                      <input
                        type="text"
                        placeholder="Headline"
                        value={msg.headline}
                        onChange={(e) =>
                          onChange({
                            ...content,
                            messages: content.messages.map((m) =>
                              m.id === msg.id
                                ? { ...m, headline: e.target.value }
                                : m
                            ),
                          })
                        }
                        className="w-full rounded-lg border border-[#F3D4DF] bg-white px-3 py-2 text-sm font-medium text-[#3B1522] focus:border-[#C83E67] focus:outline-none"
                      />
                      <textarea
                        rows={3}
                        placeholder="Romantic message..."
                        value={msg.body}
                        onChange={(e) =>
                          onChange({
                            ...content,
                            messages: content.messages.map((m) =>
                              m.id === msg.id ? { ...m, body: e.target.value } : m
                            ),
                          })
                        }
                        className="w-full rounded-lg border border-[#F3D4DF] bg-white px-3 py-2 text-sm text-[#3B1522] focus:border-[#C83E67] focus:outline-none"
                      />
                    </div>
                  ))}

                  <button
                    type="button"
                    onClick={() =>
                      onChange({
                        ...content,
                        messages: [
                          ...content.messages,
                          {
                            id: `msg-${Date.now()}`,
                            note: `Chapter ${content.messages.length + 1}`,
                            headline: 'Another reason I adore you.',
                            body: 'Write your heartfelt note right here.',
                          },
                        ],
                      })
                    }
                    className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl border border-dashed border-[#E5B3C5] bg-[#FDF2F5]/60 px-4 py-2.5 text-xs font-semibold text-[#C83E67] hover:bg-[#FCE7EE]"
                  >
                    <Plus className="h-4 w-4" aria-hidden="true" />
                    <span>Add Another Message</span>
                  </button>
                </div>
              )}

              {activeTab === 'photos' && (
                <div className="space-y-5">
                  <input
                    ref={photoUploadRef}
                    type="file"
                    accept="image/*"
                    multiple
                    className="hidden"
                    onChange={(e) => {
                      void handlePhotoUpload(e.target.files);
                      e.target.value = '';
                    }}
                  />
                  <button
                    type="button"
                    onClick={() => photoUploadRef.current?.click()}
                    className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl bg-[#C83E67] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#AD2D53]"
                  >
                    <ImagePlus className="h-4 w-4" aria-hidden="true" />
                    <span>Upload New Photos</span>
                  </button>

                  {content.photos.map((photo, idx) => (
                    <div
                      key={photo.id}
                      className="flex gap-4 rounded-2xl border border-[#F3D4DF] bg-[#FDF2F5]/40 p-3.5"
                    >
                      <img
                        src={photo.imageUrl}
                        alt={photo.caption}
                        referrerPolicy="no-referrer"
                        className="h-20 w-20 shrink-0 rounded-lg border border-[#F3D4DF] object-cover"
                      />
                      <div className="flex-1 space-y-2">
                        <div className="flex items-center justify-between">
                          <span className="text-xs font-semibold text-[#C83E67]">
                            Polaroid {idx + 1}
                          </span>
                          {content.photos.length > 1 && (
                            <button
                              type="button"
                              onClick={() =>
                                onChange({
                                  ...content,
                                  photos: content.photos.filter(
                                    (p) => p.id !== photo.id
                                  ),
                                })
                              }
                              aria-label={`Delete photo ${idx + 1}`}
                              className="inline-flex h-7 w-7 items-center justify-center rounded-md text-[#9F1239] hover:bg-[#FFF1F2]"
                            >
                              <Trash2 className="h-3.5 w-3.5" />
                            </button>
                          )}
                        </div>
                        <input
                          type="text"
                          value={photo.caption}
                          onChange={(e) =>
                            onChange({
                              ...content,
                              photos: content.photos.map((p) =>
                                p.id === photo.id
                                  ? { ...p, caption: e.target.value }
                                  : p
                              ),
                            })
                          }
                          placeholder="Cute caption..."
                          className="w-full rounded-lg border border-[#F3D4DF] bg-white px-2.5 py-1.5 text-xs text-[#3B1522] focus:border-[#C83E67] focus:outline-none"
                        />
                        <input
                          type="text"
                          value={photo.dateLabel}
                          onChange={(e) =>
                            onChange({
                              ...content,
                              photos: content.photos.map((p) =>
                                p.id === photo.id
                                  ? { ...p, dateLabel: e.target.value }
                                  : p
                              ),
                            })
                          }
                          placeholder="Date or season..."
                          className="w-full rounded-lg border border-[#F3D4DF] bg-white px-2.5 py-1.5 text-xs text-[#7C4D5E] focus:border-[#C83E67] focus:outline-none"
                        />
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {activeTab === 'scrapbook' && (
                <div className="space-y-6">
                  {content.moments.map((moment, idx) => (
                    <div
                      key={moment.id}
                      className="space-y-3 rounded-2xl border border-[#F3D4DF] bg-[#FDF2F5]/40 p-4"
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-semibold text-[#C83E67]">
                          Scrapbook Note {idx + 1}
                        </span>
                        {content.moments.length > 1 && (
                          <button
                            type="button"
                            onClick={() =>
                              onChange({
                                ...content,
                                moments: content.moments.filter(
                                  (m) => m.id !== moment.id
                                ),
                              })
                            }
                            aria-label={`Remove moment ${idx + 1}`}
                            className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-[#9F1239] hover:bg-[#FFF1F2]"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        )}
                      </div>
                      <div className="grid grid-cols-2 gap-2">
                        <input
                          type="text"
                          placeholder="Date label"
                          value={moment.dateLabel}
                          onChange={(e) =>
                            onChange({
                              ...content,
                              moments: content.moments.map((m) =>
                                m.id === moment.id
                                  ? { ...m, dateLabel: e.target.value }
                                  : m
                              ),
                            })
                          }
                          className="rounded-lg border border-[#F3D4DF] bg-white px-3 py-2 text-xs text-[#3B1522] focus:border-[#C83E67] focus:outline-none"
                        />
                        <input
                          type="text"
                          placeholder="Location"
                          value={moment.location}
                          onChange={(e) =>
                            onChange({
                              ...content,
                              moments: content.moments.map((m) =>
                                m.id === moment.id
                                  ? { ...m, location: e.target.value }
                                  : m
                              ),
                            })
                          }
                          className="rounded-lg border border-[#F3D4DF] bg-white px-3 py-2 text-xs text-[#3B1522] focus:border-[#C83E67] focus:outline-none"
                        />
                      </div>
                      <input
                        type="text"
                        placeholder="Moment title"
                        value={moment.title}
                        onChange={(e) =>
                          onChange({
                            ...content,
                            moments: content.moments.map((m) =>
                              m.id === moment.id
                                ? { ...m, title: e.target.value }
                                : m
                            ),
                          })
                        }
                        className="w-full rounded-lg border border-[#F3D4DF] bg-white px-3 py-2 text-sm font-medium text-[#3B1522] focus:border-[#C83E67] focus:outline-none"
                      />
                      <textarea
                        rows={3}
                        placeholder="Personal note..."
                        value={moment.note}
                        onChange={(e) =>
                          onChange({
                            ...content,
                            moments: content.moments.map((m) =>
                              m.id === moment.id
                                ? { ...m, note: e.target.value }
                                : m
                            ),
                          })
                        }
                        className="w-full rounded-lg border border-[#F3D4DF] bg-white px-3 py-2 text-sm text-[#3B1522] focus:border-[#C83E67] focus:outline-none"
                      />
                    </div>
                  ))}

                  <button
                    type="button"
                    onClick={() =>
                      onChange({
                        ...content,
                        moments: [
                          ...content.moments,
                          {
                            id: `moment-${Date.now()}`,
                            title: 'A Special Day Together',
                            dateLabel: `Memory 0${content.moments.length + 1}`,
                            location: 'Our Favorite Spot',
                            note: 'Write a personal memory or note here.',
                            tapeTone:
                              content.moments.length % 2 === 0 ? 'blush' : 'rose',
                            tilt: content.moments.length % 2 === 0 ? -1 : 1,
                          },
                        ],
                      })
                    }
                    className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl border border-dashed border-[#E5B3C5] bg-[#FDF2F5]/60 px-4 py-2.5 text-xs font-semibold text-[#C83E67] hover:bg-[#FCE7EE]"
                  >
                    <Plus className="h-4 w-4" aria-hidden="true" />
                    <span>Add Scrapbook Note</span>
                  </button>
                </div>
              )}

              {activeTab === 'letter' && (
                <div className="space-y-5">
                  <div>
                    <label className="mb-1.5 block text-xs font-medium text-[#7C4D5E]">
                      Salutation
                    </label>
                    <input
                      type="text"
                      value={content.letterSalutation}
                      onChange={(e) =>
                        onChange({ ...content, letterSalutation: e.target.value })
                      }
                      className="w-full rounded-xl border border-[#F3D4DF] bg-white px-3.5 py-2.5 text-sm text-[#3B1522] focus:border-[#C83E67] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="mb-1.5 block text-xs font-medium text-[#7C4D5E]">
                      Letter Body (separate paragraphs with a blank line)
                    </label>
                    <textarea
                      rows={7}
                      value={content.letterParagraphs.join('\n\n')}
                      onChange={(e) => {
                        const paras = e.target.value
                          .split(/\n\s*\n/)
                          .map((p) => p.trim())
                          .filter(Boolean);
                        onChange({
                          ...content,
                          letterParagraphs:
                            paras.length > 0 ? paras : [''],
                        });
                      }}
                      className="w-full rounded-xl border border-[#F3D4DF] bg-white px-3.5 py-2.5 text-sm leading-relaxed text-[#3B1522] focus:border-[#C83E67] focus:outline-none"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="mb-1.5 block text-xs font-medium text-[#7C4D5E]">
                        Closing Line
                      </label>
                      <input
                        type="text"
                        value={content.letterClosing}
                        onChange={(e) =>
                          onChange({ ...content, letterClosing: e.target.value })
                        }
                        className="w-full rounded-xl border border-[#F3D4DF] bg-white px-3 py-2 text-sm text-[#3B1522] focus:border-[#C83E67] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="mb-1.5 block text-xs font-medium text-[#7C4D5E]">
                        Your Signature
                      </label>
                      <input
                        type="text"
                        value={content.letterSignature}
                        onChange={(e) =>
                          onChange({
                            ...content,
                            letterSignature: e.target.value,
                          })
                        }
                        className="w-full rounded-xl border border-[#F3D4DF] bg-white px-3 py-2 text-sm text-[#3B1522] focus:border-[#C83E67] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="mb-1.5 block text-xs font-medium text-[#7C4D5E]">
                      Final Heart Message
                    </label>
                    <input
                      type="text"
                      value={content.finalHeartLine}
                      onChange={(e) =>
                        onChange({ ...content, finalHeartLine: e.target.value })
                      }
                      className="w-full rounded-xl border border-[#F3D4DF] bg-white px-3.5 py-2.5 text-sm text-[#3B1522] focus:border-[#C83E67] focus:outline-none"
                    />
                  </div>

                  {/* Custom Background Song Upload */}
                  <div className="rounded-2xl border border-[#F3D4DF] bg-[#FDF2F5]/60 p-4">
                    <div className="mb-2 flex items-center gap-2 text-xs font-semibold text-[#3B1522]">
                      <Music className="h-4 w-4 text-[#C83E67]" aria-hidden="true" />
                      <span>Background Music Track</span>
                    </div>
                    <p className="mb-3 text-xs text-[#7C4D5E]">
                      {content.customAudioName
                        ? `Custom track active: ${content.customAudioName}`
                        : 'Currently playing the built-in romantic piano & music-box melody. You can upload your own MP3 or WAV track if you like.'}
                    </p>
                    <input
                      ref={audioUploadRef}
                      type="file"
                      accept="audio/*"
                      className="hidden"
                      onChange={(e) => {
                        handleAudioUpload(e.target.files?.[0]);
                        e.target.value = '';
                      }}
                    />
                    <div className="flex flex-wrap items-center gap-2">
                      <button
                        type="button"
                        onClick={() => audioUploadRef.current?.click()}
                        className="min-h-[38px] rounded-lg border border-[#F3D4DF] bg-white px-3.5 py-1.5 text-xs font-medium text-[#3B1522] hover:bg-[#FCE7EE]"
                      >
                        Choose Audio File
                      </button>
                      {content.customAudioDataUrl && (
                        <button
                          type="button"
                          onClick={() =>
                            onChange({
                              ...content,
                              customAudioDataUrl: null,
                              customAudioName: null,
                            })
                          }
                          className="min-h-[38px] rounded-lg px-3 py-1.5 text-xs font-medium text-[#9F1239] hover:bg-[#FFF1F2]"
                        >
                          Use Built-In Melody
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Footer Actions */}
            <div className="flex items-center justify-between border-t border-[#F3D4DF] bg-[#FFFDFD] px-6 py-4">
              {confirmReset ? (
                <div className="flex items-center gap-2">
                  <span className="text-xs text-[#9F1239]">Reset all text & photos?</span>
                  <button
                    type="button"
                    onClick={() => {
                      onReset();
                      setConfirmReset(false);
                    }}
                    className="min-h-[36px] rounded-lg bg-[#9F1239] px-3 py-1.5 text-xs font-semibold text-white"
                  >
                    Yes, Reset
                  </button>
                  <button
                    type="button"
                    onClick={() => setConfirmReset(false)}
                    className="min-h-[36px] rounded-lg px-2.5 py-1.5 text-xs text-[#7C4D5E]"
                  >
                    Cancel
                  </button>
                </div>
              ) : (
                <button
                  type="button"
                  onClick={() => setConfirmReset(true)}
                  className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg px-3 py-2 text-xs font-medium text-[#7C4D5E] hover:bg-[#FDF2F5] hover:text-[#3B1522]"
                >
                  <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Reset Defaults</span>
                </button>
              )}

              <button
                type="button"
                onClick={onClose}
                className="min-h-[40px] rounded-xl bg-[#C83E67] px-5 py-2 text-xs font-semibold text-white hover:bg-[#AD2D53]"
              >
                Done
              </button>
            </div>
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
