import { useNavigate } from 'react-router-dom'

const Footer = () => {
  const navigate = useNavigate()

  return (
    <footer className="relative w-screen h-[70vh] overflow-hidden rounded-t-2xl">
      {/* Background Video */}
      <video
        autoPlay
        loop
        muted
        playsInline
        className="absolute inset-0 w-full h-full object-cover rounded-t-2xl"
      >
        <source
          src="https://cmsassets.rgpub.io/sanity/files/dsfx7636/news/409ab2fc369ba5e1fe50bac10c6676d7d1365a9f.mp4?accountingTag=VAL"
          type="video/mp4"
        />
      </video>

      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-black/60 rounded-t-2xl" />

      {/* Content */}
      <div className="relative z-10 flex items-center justify-center h-full">
        <div className="text-center">
          <button
            onClick={() => navigate('/dashboard')}
            className="group relative px-8 py-3 bg-transparent border border-white/30 hover:border-white/60 text-white font-light text-sm uppercase tracking-[0.2em] rounded-full transition-all backdrop-blur-sm"
          >
            <span className="flex items-center gap-3">
              Prepare Your Strategy Now
              <svg 
                className="w-4 h-4 transition-transform group-hover:translate-x-1" 
                fill="none" 
                stroke="currentColor" 
                viewBox="0 0 24 24"
                strokeWidth="1.5"
              >
                <line x1="5" y1="12" x2="19" y2="12" strokeLinecap="round" />
                <polyline
                  points="12 5 19 12 12 19"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </span>
          </button>
        </div>
      </div>
    </footer>
  )
}

export default Footer
