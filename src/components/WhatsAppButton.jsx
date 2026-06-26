const WhatsAppIcon = () => (
  <svg
    aria-hidden="true"
    viewBox="0 0 32 32"
    className="h-7 w-7 sm:h-8 sm:w-8"
    fill="currentColor"
  >
    <path d="M16.04 3.2C9.02 3.2 3.3 8.91 3.3 15.93c0 2.25.59 4.45 1.7 6.38L3.2 28.8l6.64-1.74a12.7 12.7 0 0 0 6.08 1.55h.01c7.02 0 12.73-5.71 12.74-12.73 0-3.4-1.32-6.6-3.72-9.01A12.66 12.66 0 0 0 16.04 3.2Zm.01 2.15c2.88 0 5.59 1.12 7.63 3.16a10.7 10.7 0 0 1 3.16 7.59c0 5.84-4.76 10.6-10.6 10.6h-.01a10.56 10.56 0 0 1-5.4-1.48l-.39-.23-3.94 1.03 1.05-3.84-.25-.4a10.57 10.57 0 0 1-1.62-5.62c0-5.84 4.75-10.6 10.55-10.6Zm-4.45 5.53c-.24 0-.62.09-.95.45-.33.36-1.25 1.22-1.25 2.98s1.28 3.46 1.46 3.7c.18.24 2.52 3.85 6.1 5.4.85.37 1.52.59 2.04.75.86.27 1.64.23 2.25.14.69-.1 2.1-.86 2.4-1.69.3-.83.3-1.54.21-1.69-.09-.15-.33-.24-.69-.42-.36-.18-2.1-1.04-2.43-1.16-.33-.12-.57-.18-.81.18-.24.36-.93 1.16-1.14 1.4-.21.24-.42.27-.78.09-.36-.18-1.52-.56-2.9-1.79a10.87 10.87 0 0 1-2.01-2.5c-.21-.36-.02-.55.16-.73.16-.16.36-.42.54-.63.18-.21.24-.36.36-.6.12-.24.06-.45-.03-.63-.09-.18-.81-1.95-1.11-2.67-.29-.7-.59-.6-.81-.61h-.69Z" />
  </svg>
)

export default function WhatsAppButton() {
  return (
    <a
      href="https://wa.me/254795019206"
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Lens Automation on WhatsApp"
      className="fixed bottom-5 right-5 z-[60] flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-[0_14px_36px_rgba(37,211,102,0.35)] transition-all duration-300 ease-out hover:-translate-y-1 hover:scale-105 hover:shadow-[0_18px_44px_rgba(37,211,102,0.5)] focus:outline-none focus:ring-2 focus:ring-[#25D366] focus:ring-offset-2 focus:ring-offset-[#050505] active:translate-y-0 sm:bottom-6 sm:right-6 sm:h-16 sm:w-16"
    >
      <WhatsAppIcon />
    </a>
  )
}
