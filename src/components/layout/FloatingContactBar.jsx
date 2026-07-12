import ContactCTAs from '../ui/ContactCTAs'

/** Sticky call/WhatsApp bar visible on mobile and tablet */
export default function FloatingContactBar() {
  return (
    <div className="lg:hidden fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-md border-t border-gray-200 px-4 py-3 shadow-[0_-4px_20px_rgba(0,0,0,0.08)]">
      <ContactCTAs variant="floating" />
    </div>
  )
}
