import { useEffect, useState } from 'react';
import { onAuthStateChanged, type User } from 'firebase/auth';
import { auth, fetchOrdersForUserOrAdmin } from './lib/firebase';
import { SITE_CONTENT } from './config/siteContent';
import { ErrorBoundary } from './components/ErrorBoundary';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { EnsemblesAndPackages } from './components/EnsemblesAndPackages';
import { QuoteEstimatorAndOrderForm } from './components/QuoteEstimatorAndOrderForm';
import { ShowcaseAndTestimonials } from './components/ShowcaseAndTestimonials';
import { OrderDeskModal } from './components/OrderDeskModal';
import { Footer } from './components/Footer';
import type {
  BookingOrder,
  EnsembleTier,
  EventCategory,
  EventPackage,
} from './types/booking';

export default function App() {
  const [user, setUser] = useState<User | null>(null);
  const [authReady, setAuthReady] = useState(false);
  const [orders, setOrders] = useState<BookingOrder[]>([]);
  const [orderDeskOpen, setOrderDeskOpen] = useState(false);

  const [ensembleTier, setEnsembleTier] = useState<EnsembleTier>('band');
  const [musicianCount, setMusicianCount] = useState<number>(21);
  const [durationHours, setDurationHours] = useState<number>(3);
  const [packageName, setPackageName] = useState<string>(
    SITE_CONTENT.packagesSection.items[1]?.name || 'SONAY B SPY Royal Band (31 Artists)'
  );
  const [eventType, setEventType] = useState<EventCategory>('Wedding Baraat');

  useEffect(() => {
    const canonicalUrl = window.location.origin + window.location.pathname;
    let canonicalLink = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!canonicalLink) {
      canonicalLink = document.createElement('link');
      canonicalLink.rel = 'canonical';
      document.head.appendChild(canonicalLink);
    }
    canonicalLink.href = canonicalUrl;

    let ogUrlMeta = document.querySelector<HTMLMetaElement>('meta[property="og:url"]');
    if (!ogUrlMeta) {
      ogUrlMeta = document.createElement('meta');
      ogUrlMeta.setAttribute('property', 'og:url');
      document.head.appendChild(ogUrlMeta);
    }
    ogUrlMeta.content = canonicalUrl;
  }, []);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (nextUser) => {
      setUser(nextUser);
      setAuthReady(true);
      if (nextUser) {
        try {
          const loaded = await fetchOrdersForUserOrAdmin(nextUser);
          setOrders(loaded);
        } catch {
          // Handled via Order Desk error states if needed
        }
      } else {
        setOrders([]);
      }
    });
    return unsubscribe;
  }, []);

  function scrollToElement(id: string) {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }

  function handleSelectEnsemble(tier: EnsembleTier, defaultCount: number) {
    const found = SITE_CONTENT.ensemblesSection.items.find((e) => e.id === tier);
    setEnsembleTier(tier);
    setMusicianCount(defaultCount);
    setDurationHours(3);
    setPackageName(found ? `${found.title} (${defaultCount} Artists)` : `SONAY B SPY ${tier}`);
    setEventType(tier === 'baja' ? 'Festival & Procession' : 'Wedding Baraat');
    scrollToElement('estimator');
  }

  function handleSelectPackage(pkg: EventPackage) {
    setEnsembleTier(pkg.ensembleTier);
    setMusicianCount(pkg.musicianCount);
    setDurationHours(pkg.durationHours);
    setPackageName(pkg.name);
    setEventType(pkg.category);
    scrollToElement('book-order');
  }

  function handleOrderCreated(created: BookingOrder) {
    setOrders((prev) => [created, ...prev]);
  }

  return (
    <ErrorBoundary>
      <div className="min-h-screen flex flex-col bg-[#F6F7F5] text-[#141917]">
        <Header
          onOpenOrderDesk={() => setOrderDeskOpen(true)}
          orderCount={orders.length}
        />

        <main className="flex-1">
          <HeroSection />

          <EnsemblesAndPackages
            onSelectEnsemble={handleSelectEnsemble}
            onSelectPackage={handleSelectPackage}
          />

          <QuoteEstimatorAndOrderForm
            user={user}
            ensembleTier={ensembleTier}
            onChangeEnsembleTier={setEnsembleTier}
            musicianCount={musicianCount}
            onChangeMusicianCount={setMusicianCount}
            durationHours={durationHours}
            onChangeDurationHours={setDurationHours}
            packageName={packageName}
            onChangePackageName={setPackageName}
            eventType={eventType}
            onChangeEventType={setEventType}
            onOrderCreated={handleOrderCreated}
            onOpenOrderDesk={() => setOrderDeskOpen(true)}
          />

          <ShowcaseAndTestimonials />
        </main>

        <Footer onOpenOrderDesk={() => setOrderDeskOpen(true)} />

        <OrderDeskModal
          open={orderDeskOpen}
          onClose={() => setOrderDeskOpen(false)}
          user={user}
          authReady={authReady}
          orders={orders}
          onOrdersLoaded={setOrders}
        />
      </div>
    </ErrorBoundary>
  );
}
