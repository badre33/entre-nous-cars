import { MessageCircle } from 'lucide-react';
import { useLocation } from 'react-router-dom';
import { analytics } from '@/utils/analytics';
import { useTr } from '@/contexts/LanguageContext';
import { openWidgetWhatsApp } from '@/utils/rentalRequest';

// D033 (28 novembre 2026, consigne de Badre) : le bouton flottant ouvre WhatsApp directement,
// avec un court message prérempli. Le formulaire reste réservé au parcours « Réserver ».
// Mesure : seul l'événement whatsapp_widget_open est enregistré ; whatsapp_handoff reste
// réservé à l'ouverture de WhatsApp après une réservation enregistrée.
export default function WhatsAppButton() {
  const location = useLocation();
  const tr = useTr();
  // Masqué là où un bouton « Réserver » est déjà présent (catalogue, fiches voitures).
  if (location.pathname.startsWith('/vehicule/') || ['/louer', '/en/louer', '/es/louer', '/partenaires', '/auth', '/analytics', '/demandes'].includes(location.pathname.replace(/\/$/, '') || '/')) return null;
  const message = tr(
    "Bonjour Benatna, je souhaite louer une voiture.",
    "Hello Benatna, I would like to rent a car.",
    "Hola Benatna, quiero alquilar un coche.",
  );
  const openWhatsApp = () => {
    analytics.trackChatOpened('whatsapp');
    openWidgetWhatsApp(message); // onglet bloqué (fréquent sur mobile) : WhatsApp s'ouvre dans la même page
  };
  return (
    <button
      type="button"
      onClick={openWhatsApp}
      aria-label={tr("Écrire à Benatna sur WhatsApp", "Message Benatna on WhatsApp", "Escribir a Benatna por WhatsApp")}
      title={tr("Écrire à Benatna sur WhatsApp", "Message Benatna on WhatsApp", "Escribir a Benatna por WhatsApp")}
      className="flex fixed bottom-[144px] md:bottom-24 right-4 md:right-auto md:left-6 z-50 bg-[#25D366] hover:bg-[#128C7E] text-white rounded-full shadow-lg w-16 h-16 md:w-14 md:h-14 items-center justify-center"
    >
      <MessageCircle className="w-7 h-7" />
    </button>
  );
}
