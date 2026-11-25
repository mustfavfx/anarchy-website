import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Download, X, Monitor, Cpu, HardDrive, MemoryStick } from 'lucide-react'
import { useLanguage } from '../contexts/LanguageContext'

export default function DirectAccess() {
  const { t, lang } = useLanguage()
  const [showRequirements, setShowRequirements] = useState(false)

  const systemRequirements = {
    os: 'Windows 10/11 (64-bit)',
    processor: 'Intel Core i5 or AMD equivalent',
    memory: '8 GB RAM minimum (16 GB recommended)',
    graphics: 'NVIDIA GTX 1060 / AMD RX 580 or better',
    storage: '500 MB available space',
    internet: 'Required for AI generation'
  }

  return (
    <section id="download" className="relative overflow-hidden">
      {/* Full-bleed render behind the download call */}
      <img
        src="/renders/villa-sunset.webp"
        alt=""
        aria-hidden="true"
        loading="lazy"
        className="absolute inset-0 h-full w-full object-cover object-[center_40%]"
      />
      <div className="absolute inset-0 bg-anarchy-dark/75" />
      <div className="absolute inset-0 bg-gradient-to-b from-anarchy-dark via-transparent to-anarchy-dark" />

      <div className="relative z-10 mx-auto max-w-4xl px-6 py-32 text-center lg:py-44">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          <h2 className="text-[40px] leading-[1.02] sm:text-6xl lg:text-7xl font-semibold tracking-[-0.035em] text-white">
            {lang === 'ar' ? 'ابدأ أول رندر' : 'Start your first render'}
            <br />
            <span className={lang === 'ar' ? 'text-anarchy-red' : 'font-display italic font-normal tracking-[-0.01em] text-anarchy-red'}>
              {lang === 'ar' ? 'اليوم.' : 'today.'}
            </span>
          </h2>

          <p className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-gray-300">
            {t.download.description}
          </p>

          <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <a
              href="/api/download"
              className="inline-flex items-center gap-2.5 rounded-full bg-anarchy-red px-7 py-4 text-sm font-semibold text-white shadow-[0_10px_40px_-10px_rgba(230,48,48,0.8)] transition hover:bg-[#ff3b3b]"
            >
              <Download size={18} />
              {t.download.downloadNow}
            </a>
            <button
              onClick={() => setShowRequirements(true)}
              className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-black/30 px-6 py-4 text-sm font-medium text-white backdrop-blur transition hover:bg-white/10"
            >
              <Monitor size={17} />
              {t.download.systemRequirements}
            </button>
          </div>

          <p className="mt-8 text-sm text-gray-400">
            <span className="me-2 inline-block h-2 w-2 rounded-full bg-green-500 align-middle" />
            {t.download.windows}
          </p>
          <p className="mx-auto mt-3 max-w-md text-xs leading-relaxed text-gray-500">
            {lang === 'ar'
              ? 'لمستخدمي الإصدارات السابقة: إذا لم يظهر إشعار التحديث، حمّل أحدث إصدار وثبّته يدوياً.'
              : 'Existing users: if the update notification does not appear, download and install the latest version manually.'}
          </p>

        </motion.div>
      </div>

      {/* System Requirements Modal */}
      <AnimatePresence>
        {showRequirements && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4"
            onClick={() => setShowRequirements(false)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              transition={{ type: 'spring', damping: 25, stiffness: 300 }}
              className="bg-gray-900/95 border border-white/10 rounded-2xl p-8 max-w-md w-full shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Header */}
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-xl bg-anarchy-red/10 border border-anarchy-red/20 flex items-center justify-center">
                    <Monitor size={24} className="text-anarchy-red" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-white">{t.download.systemRequirements}</h3>
                    <p className="text-sm text-gray-400">Anarchy AI Desktop</p>
                  </div>
                </div>
                <button
                  onClick={() => setShowRequirements(false)}
                  className="p-2 hover:bg-white/10 rounded-lg transition-colors text-gray-400 hover:text-white"
                >
                  <X size={20} />
                </button>
              </div>

              {/* Requirements List */}
              <div className="space-y-4">
                <div className="flex items-start gap-3 p-3 bg-white/5 rounded-lg">
                  <Monitor size={18} className="text-anarchy-red mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="text-sm text-gray-400">Operating System</p>
                    <p className="text-white font-medium">{systemRequirements.os}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3 p-3 bg-white/5 rounded-lg">
                  <Cpu size={18} className="text-anarchy-red mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="text-sm text-gray-400">Processor</p>
                    <p className="text-white font-medium">{systemRequirements.processor}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3 p-3 bg-white/5 rounded-lg">
                  <MemoryStick size={18} className="text-anarchy-red mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="text-sm text-gray-400">Memory</p>
                    <p className="text-white font-medium">{systemRequirements.memory}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3 p-3 bg-white/5 rounded-lg">
                  <HardDrive size={18} className="text-anarchy-red mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="text-sm text-gray-400">Storage</p>
                    <p className="text-white font-medium">{systemRequirements.storage}</p>
                  </div>
                </div>
              </div>

              {/* Footer */}
              <div className="mt-6 pt-4 border-t border-white/10">
                <p className="text-xs text-gray-500 text-center">
                  Internet connection required for AI generation features
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
