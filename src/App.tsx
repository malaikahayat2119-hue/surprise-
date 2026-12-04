/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import {
  loadSurpriseContent,
  resetSurpriseContent,
  saveSurpriseContent,
} from './data/defaultContent';
import { PhotoMemory, SurpriseContent } from './types/content';
import { musicEngine } from './utils/musicEngine';
import { FloatingHearts } from './components/FloatingHearts';
import { Navbar } from './components/Navbar';
import { WelcomeHero } from './components/WelcomeHero';
import { SweetMessages } from './components/SweetMessages';
import { PhotoMemories } from './components/PhotoMemories';
import { ScrapbookMoments } from './components/ScrapbookMoments';
import { FinalEnvelope } from './components/FinalEnvelope';
import { CustomizeDrawer } from './components/CustomizeDrawer';

export default function App() {
  const [content, setContent] = useState<SurpriseContent>(() =>
    loadSurpriseContent()
  );
  const [isPlaying, setIsPlaying] = useState(false);
  const [burstKey, setBurstKey] = useState(0);
  const [customizeOpen, setCustomizeOpen] = useState(false);

  useEffect(() => {
    saveSurpriseContent(content);
  }, [content]);

  useEffect(() => {
    musicEngine.setCustomAudio(content.customAudioDataUrl);
  }, [content.customAudioDataUrl]);

  useEffect(() => {
    return () => {
      musicEngine.stop();
    };
  }, []);

  const handleToggleMusic = async () => {
    const nextPlaying = await musicEngine.toggle();
    setIsPlaying(nextPlaying);
  };

  const handleOpenSurprise = () => {
    setBurstKey((prev) => prev + 1);
    const target = document.getElementById('messages');
    target?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleAddPhotos = (newPhotos: PhotoMemory[]) => {
    setContent((prev) => ({
      ...prev,
      photos: [...prev.photos, ...newPhotos],
    }));
  };

  const handleUpdatePhoto = (updated: PhotoMemory) => {
    setContent((prev) => ({
      ...prev,
      photos: prev.photos.map((p) => (p.id === updated.id ? updated : p)),
    }));
  };

  const handleDeletePhoto = (id: string) => {
    setContent((prev) => ({
      ...prev,
      photos: prev.photos.filter((p) => p.id !== id),
    }));
  };

  const handleReset = () => {
    const fresh = resetSurpriseContent();
    setContent(fresh);
  };

  return (
    <div className="relative min-h-screen bg-[#FFFDFD] text-[#3B1522]">
      <FloatingHearts burstKey={burstKey} />

      <Navbar
        siteTitle={content.siteTitle}
        isPlaying={isPlaying}
        onToggleMusic={() => void handleToggleMusic()}
      />

      <main className="relative z-10">
        <WelcomeHero
          greeting={content.welcomeGreeting}
          subtitle={content.welcomeSubtitle}
          buttonLabel={content.welcomeButtonLabel}
          onOpenSurprise={handleOpenSurprise}
          onOpenCustomize={() => setCustomizeOpen(true)}
        />

        <SweetMessages
          messages={content.messages}
          onOpenCustomize={() => setCustomizeOpen(true)}
        />

        <PhotoMemories
          photos={content.photos}
          onAddPhotos={handleAddPhotos}
          onUpdatePhoto={handleUpdatePhoto}
          onDeletePhoto={handleDeletePhoto}
        />

        <ScrapbookMoments
          moments={content.moments}
          onOpenCustomize={() => setCustomizeOpen(true)}
        />

        <FinalEnvelope
          salutation={content.letterSalutation}
          paragraphs={content.letterParagraphs}
          closing={content.letterClosing}
          signature={content.letterSignature}
          finalHeartLine={content.finalHeartLine}
          onEnvelopeOpened={() => setBurstKey((prev) => prev + 1)}
        />
      </main>

      <footer className="relative z-10 border-t border-[#F3D4DF]/70 bg-[#FDF2F5]/60 px-4 py-8 sm:px-6">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 text-xs text-[#7C4D5E] sm:flex-row">
          <p className="font-editorial text-base font-medium text-[#3B1522]">
            {content.siteTitle}
          </p>
          <div className="flex items-center gap-5">
            <a href="#welcome" className="hover:text-[#3B1522]">
              Back to Top
            </a>
            <button
              type="button"
              onClick={() => setCustomizeOpen(true)}
              className="font-medium text-[#C83E67] hover:underline"
            >
              Customize Text & Photos
            </button>
          </div>
        </div>
      </footer>

      <CustomizeDrawer
        isOpen={customizeOpen}
        content={content}
        onClose={() => setCustomizeOpen(false)}
        onChange={setContent}
        onReset={handleReset}
      />
    </div>
  );
}
