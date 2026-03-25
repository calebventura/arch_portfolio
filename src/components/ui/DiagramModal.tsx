import { useEffect, useRef } from 'react'
import { createPortal } from 'react-dom'
import { TransformWrapper, TransformComponent, useControls } from 'react-zoom-pan-pinch'
import { X, ZoomIn, ZoomOut, Maximize2 } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'

interface DiagramModalProps {
  open: boolean
  onClose: () => void
  src: string
  title: string
}

function ZoomControls() {
  const { zoomIn, zoomOut, resetTransform } = useControls()
  return (
    <div className="flex items-center gap-1 bg-bg-secondary border border-border rounded-lg p-1">
      <button
        onClick={() => zoomOut(0.5)}
        aria-label="Zoom out"
        className="w-8 h-8 flex items-center justify-center rounded text-text-secondary hover:text-text-primary hover:bg-bg-primary transition-colors"
      >
        <ZoomOut size={15} />
      </button>
      <button
        onClick={() => resetTransform()}
        aria-label="Reset zoom"
        className="w-8 h-8 flex items-center justify-center rounded text-text-secondary hover:text-text-primary hover:bg-bg-primary transition-colors"
      >
        <Maximize2 size={14} />
      </button>
      <button
        onClick={() => zoomIn(0.5)}
        aria-label="Zoom in"
        className="w-8 h-8 flex items-center justify-center rounded text-text-secondary hover:text-text-primary hover:bg-bg-primary transition-colors"
      >
        <ZoomIn size={15} />
      </button>
    </div>
  )
}

export default function DiagramModal({ open, onClose, src, title }: DiagramModalProps) {
  const backdropRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!open) return
    document.body.style.overflow = 'hidden'
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose() }
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKey)
    }
  }, [open, onClose])

  return createPortal(
    <AnimatePresence>
      {open && (
        <motion.div
          ref={backdropRef}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={(e) => { if (e.target === backdropRef.current) onClose() }}
          className="fixed inset-0 z-50 flex flex-col bg-black/80 backdrop-blur-sm"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.97 }}
            transition={{ duration: 0.2 }}
            className="flex flex-col flex-1 m-4 sm:m-8 rounded-2xl overflow-hidden border border-border bg-bg-primary shadow-2xl min-h-0"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="flex items-center justify-between px-5 py-3 border-b border-border flex-shrink-0">
              <p className="font-mono text-xs text-accent uppercase tracking-widest truncate pr-4">
                {title}
              </p>
              <button
                onClick={onClose}
                aria-label="Cerrar diagrama"
                className="w-8 h-8 flex items-center justify-center rounded-lg text-text-secondary hover:text-text-primary hover:bg-bg-secondary transition-colors flex-shrink-0"
              >
                <X size={16} />
              </button>
            </div>

            {/* Diagram area + controls — TransformWrapper wraps both so useControls() has context */}
            <TransformWrapper
              initialScale={1}
              minScale={0.2}
              maxScale={4}
              centerOnInit
              limitToBounds={false}
              wheel={{ step: 0.08 }}
            >
              {() => (
                <div className="flex flex-col flex-1 min-h-0">
                  <div className="flex-1 min-h-0 relative">
                    <TransformComponent
                      wrapperStyle={{ width: '100%', height: '100%', position: 'absolute', inset: 0 }}
                      contentStyle={{ width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
                    >
                      <img
                        src={src}
                        alt={`Diagrama de arquitectura — ${title}`}
                        draggable={false}
                        style={{
                          maxWidth: '100%',
                          maxHeight: '100%',
                          objectFit: 'contain',
                          userSelect: 'none',
                          display: 'block',
                        }}
                      />
                    </TransformComponent>
                  </div>

                  <div className="flex justify-center py-3 border-t border-border flex-shrink-0">
                    <ZoomControls />
                  </div>
                </div>
              )}
            </TransformWrapper>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body,
  )
}
