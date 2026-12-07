import React, { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { FileDown, X } from 'lucide-react';

interface CertificateModalProps {
  title: string;
  imageUrl: string | null;
  downloadName?: string;
  onClose: () => void;
}

export const CertificateModal: React.FC<CertificateModalProps> = ({
  title,
  imageUrl,
  downloadName,
  onClose,
}) => {
  useEffect(() => {
    if (!imageUrl) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [imageUrl, onClose]);

  return (
    <AnimatePresence>
      {imageUrl && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={title}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#02050C]/90 p-4 backdrop-blur-md sm:p-6"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.25 }}
            onClick={(e) => e.stopPropagation()}
            className="relative flex max-h-[90vh] w-full max-w-3xl flex-col rounded-3xl border border-[#4B8DFF]/30 bg-[#07152B]/90 p-4 sm:p-6"
          >
            <div className="mb-4 flex items-center justify-between gap-4 border-b border-[#4B8DFF]/20 pb-3">
              <div>
                <span className="font-interface text-[10px] uppercase tracking-[0.2em] text-[#65DDF5]">
                  VERIFIED RECORD
                </span>
                <h3 className="font-display text-base font-semibold text-[#EAF5FF] sm:text-lg">
                  {title}
                </h3>
              </div>
              <div className="flex items-center gap-2">
                {downloadName && (
                  <a
                    href={imageUrl}
                    download={downloadName}
                    className="focus-ring inline-flex items-center gap-1.5 rounded-full bg-[#4B8DFF] px-3.5 py-1.5 font-interface text-xs font-semibold uppercase tracking-wider text-[#EAF5FF]"
                  >
                    <FileDown className="h-3.5 w-3.5" />
                    Download
                  </a>
                )}
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close document preview"
                  className="focus-ring flex h-9 w-9 items-center justify-center rounded-full border border-[#4B8DFF]/35 bg-[#02050C] text-[#EAF5FF] hover:border-[#65DDF5]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            <div className="overflow-auto rounded-2xl bg-[#02050C]/75 p-2">
              <img
                src={imageUrl}
                alt={title}
                className="mx-auto max-h-[72vh] w-auto object-contain"
              />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
