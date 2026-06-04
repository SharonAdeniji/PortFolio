import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronLeft, ChevronRight, X, ZoomIn } from 'lucide-react'
import { PHOTOS, type Photo } from '@/data/photos'

type Album = 'all' | 'nature' | 'urban' | 'portrait' | 'abstract'

const ALBUMS: { id: Album; label: string }[] = [
  { id: 'all', label: 'All Photos' },
  { id: 'nature', label: 'Nature' },
  { id: 'urban', label: 'Urban' },
  { id: 'portrait', label: 'Portrait' },
  { id: 'abstract', label: 'Abstract' },
]

function Lightbox({
  photo,
  onClose,
  onPrevious,
  onNext,
  hasNext,
  hasPrevious,
}: {
  photo: Photo
  onClose: () => void
  onPrevious: () => void
  onNext: () => void
  hasNext: boolean
  hasPrevious: boolean
}) {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowLeft' && hasPrevious) onPrevious()
      if (e.key === 'ArrowRight' && hasNext) onNext()
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [onClose, onPrevious, onNext, hasPrevious, hasNext])

  return (
    <motion.div
      className="absolute inset-0 bg-soil flex items-center justify-center"
      style={{ opacity: 0.92 }}
      initial={{ opacity: 0 }}
      animate={{ opacity: 0.92 }}
      exit={{ opacity: 0 }}
    >
      {/* Navigation Arrows */}
      <motion.button
        onClick={onPrevious}
        disabled={!hasPrevious}
        className="absolute left-6 z-10 text-clay hover:text-terracotta disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
      >
        <ChevronLeft size={40} />
      </motion.button>

      <motion.button
        onClick={onNext}
        disabled={!hasNext}
        className="absolute right-6 z-10 text-clay hover:text-terracotta disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
      >
        <ChevronRight size={40} />
      </motion.button>

      {/* Close Button */}
      <motion.button
        onClick={onClose}
        className="absolute top-6 right-6 text-cream hover:text-clay transition-colors z-10"
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
      >
        <X size={28} />
      </motion.button>

      {/* Image Container */}
      <motion.div
        className="flex flex-col items-center gap-4"
        key={photo.id}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.2 }}
      >
        {/* Photo */}
        <div
          className="rounded-lg shadow-2xl max-w-lg max-h-64"
          style={{
            background: photo.gradient,
            aspectRatio: `${photo.width}/${photo.height}`,
            width: '100%',
          }}
        />

        {/* Info */}
        <div className="text-center">
          <h3 className="font-display text-lg text-sand font-bold mb-1">{photo.title}</h3>
          <p className="font-body text-sm text-stone">{photo.description}</p>
        </div>
      </motion.div>
    </motion.div>
  )
}

export default function PhotosApp() {
  const [activeAlbum, setActiveAlbum] = useState<Album>('all')
  const [selectedPhotoId, setSelectedPhotoId] = useState<string | null>(null)

  const filteredPhotos = activeAlbum === 'all' ? PHOTOS : PHOTOS.filter((p) => p.album === activeAlbum)
  const selectedPhotoIndex = filteredPhotos.findIndex((p) => p.id === selectedPhotoId)
  const selectedPhoto = selectedPhotoIndex >= 0 ? filteredPhotos[selectedPhotoIndex] : null

  const handlePreviousPhoto = () => {
    if (selectedPhotoIndex > 0) {
      setSelectedPhotoId(filteredPhotos[selectedPhotoIndex - 1].id)
    }
  }

  const handleNextPhoto = () => {
    if (selectedPhotoIndex < filteredPhotos.length - 1) {
      setSelectedPhotoId(filteredPhotos[selectedPhotoIndex + 1].id)
    }
  }

  return (
    <div className="flex flex-col h-full bg-cream relative overflow-hidden">
      {/* Toolbar */}
      <div className="h-12 bg-soil border-b border-stone border-opacity-20 flex items-center px-4 gap-2 shrink-0">
        {ALBUMS.map((album) => (
          <button
            key={album.id}
            onClick={() => {
              setActiveAlbum(album.id)
              setSelectedPhotoId(null)
            }}
            className={`px-3 py-2 font-mono text-sm transition-colors border-b-2 ${
              activeAlbum === album.id
                ? 'text-sand border-clay'
                : 'text-stone border-transparent hover:text-sand'
            }`}
          >
            {album.label}
          </button>
        ))}
      </div>

      {/* Gallery Grid */}
      <div className="flex-1 overflow-y-auto p-4">
        <div className="grid grid-cols-3 gap-1 auto-rows-max">
          {filteredPhotos.map((photo) => (
            <motion.button
              key={photo.id}
              onClick={() => setSelectedPhotoId(photo.id)}
              className="group relative overflow-hidden rounded-lg focus:outline-none focus:ring-2 focus:ring-clay"
              style={{
                background: photo.gradient,
                aspectRatio: `${photo.width}/${photo.height}`,
              }}
              whileHover="hover"
              initial="initial"
              variants={{
                initial: { scale: 1 },
                hover: { scale: 1.02 }
              }}
              transition={{ duration: 0.2 }}
            >
              {/* Hover Overlay */}
              <motion.div
                className="absolute inset-0 bg-soil bg-opacity-0 group-hover:bg-opacity-40 flex items-center justify-center transition-all duration-200"
              >
                <motion.div
                  variants={{
                    initial: { opacity: 0, scale: 0.8 },
                    hover: { opacity: 1, scale: 1 }
                  }}
                  className="flex flex-col items-center gap-2"
                >
                  <ZoomIn size={24} className="text-sand" />
                  <p className="text-xs font-mono text-sand">{photo.title}</p>
                </motion.div>
              </motion.div>
            </motion.button>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {selectedPhoto && (
          <Lightbox
            photo={selectedPhoto}
            onClose={() => setSelectedPhotoId(null)}
            onPrevious={handlePreviousPhoto}
            onNext={handleNextPhoto}
            hasPrevious={selectedPhotoIndex > 0}
            hasNext={selectedPhotoIndex < filteredPhotos.length - 1}
          />
        )}
      </AnimatePresence>
    </div>
  )
}
