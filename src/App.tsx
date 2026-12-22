import { useCallback, useEffect, useState } from 'react';
import { AboutView } from './components/AboutView';
import { ContactView } from './components/ContactView';
import { EnquiryDrawer } from './components/EnquiryDrawer';
import { EnquiryView } from './components/EnquiryView';
import { FaqView } from './components/FaqView';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { HomeView } from './components/HomeView';
import { JournalArticleView } from './components/JournalArticleView';
import { JournalIndexView } from './components/JournalIndexView';
import { ProductDetailView } from './components/ProductDetailView';
import { SearchOverlay } from './components/SearchOverlay';
import { SeoManager } from './components/SeoManager';
import { ShopView } from './components/ShopView';
import { BAGS, BAG_CATEGORIES } from './data/catalog';
import { DEFAULT_ARTICLE_ID, JOURNAL_ARTICLES } from './data/journal';
import type {
  BagCategory,
  BagItem,
  CollectionId,
  EnquiryItem,
  JournalArticle,
  PageRoute,
  SubmittedEnquiry,
} from './types';

const STORAGE_KEYS = {
  enquiry: 'aurelia_enquiry_bag_v1',
  wishlist: 'aurelia_wishlist_v1',
  bookmarks: 'aurelia_bookmarks_v1',
  submissions: 'aurelia_submissions_v2',
};

function readStorage<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

interface ParsedLocation {
  route: PageRoute;
  productId?: string;
  articleId?: string;
  category?: BagCategory;
  collection?: CollectionId;
}

function parseCurrentLocation(): ParsedLocation {
  const path = window.location.pathname.replace(/\/+$/, '') || '/';
  const params = new URLSearchParams(window.location.search);

  if (path === '/') return { route: 'home' };
  if (path === '/about') return { route: 'about' };
  if (path === '/journal') return { route: 'journal' };
  if (path === '/faq') return { route: 'faq' };
  if (path === '/enquiry') {
    return { route: 'enquiry', productId: params.get('bag') ?? undefined };
  }
  if (path === '/contact') return { route: 'contact' };

  if (path === '/shop') {
    const catParam = params.get('category') as BagCategory | null;
    const colParam = params.get('collection') as CollectionId | null;
    return {
      route: 'shop',
      category:
        catParam && BAG_CATEGORIES.includes(catParam) ? catParam : undefined,
      collection:
        colParam === 'daytime-ease' ||
        colParam === 'evening-poise' ||
        colParam === 'atelier-classics'
          ? colParam
          : undefined,
    };
  }

  if (path.startsWith('/shop/')) {
    const slug = path.slice('/shop/'.length);
    if (BAGS.some((b) => b.id === slug)) {
      return { route: 'product', productId: slug };
    }
    return { route: 'shop' };
  }

  if (path.startsWith('/journal/')) {
    const slug = path.slice('/journal/'.length);
    if (JOURNAL_ARTICLES.some((a) => a.id === slug)) {
      return { route: 'article', articleId: slug };
    }
    return { route: 'journal' };
  }

  return { route: 'home' };
}

export default function App() {
  const [route, setRoute] = useState<PageRoute>('home');
  const [activeProductId, setActiveProductId] = useState<string>(BAGS[0].id);
  const [activeArticleId, setActiveArticleId] = useState<string>(DEFAULT_ARTICLE_ID);
  const [selectedCategory, setSelectedCategory] = useState<BagCategory | 'All' | 'Saved'>('All');
  const [selectedCollection, setSelectedCollection] = useState<CollectionId | 'All'>('All');
  const [shopSearchQuery, setShopSearchQuery] = useState('');
  const [preselectedEnquiryBagId, setPreselectedEnquiryBagId] = useState<string | null>(null);

  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isEnquiryOpen, setIsEnquiryOpen] = useState(false);
  const [readingProgress, setReadingProgress] = useState(0);
  const [toast, setToast] = useState<string | null>(null);

  const [enquiryItems, setEnquiryItems] = useState<EnquiryItem[]>(() =>
    readStorage<EnquiryItem[]>(STORAGE_KEYS.enquiry, [])
  );
  const [wishlistIds, setWishlistIds] = useState<string[]>(() =>
    readStorage<string[]>(STORAGE_KEYS.wishlist, [])
  );
  const [bookmarkedIds, setBookmarkedIds] = useState<string[]>(() =>
    readStorage<string[]>(STORAGE_KEYS.bookmarks, [])
  );
  const [submittedEnquiries, setSubmittedEnquiries] = useState<SubmittedEnquiry[]>(() =>
    readStorage<SubmittedEnquiry[]>(STORAGE_KEYS.submissions, [])
  );

  // Sync URL on mount & browser back/forward
  useEffect(() => {
    const applyLocation = () => {
      const parsed = parseCurrentLocation();
      setRoute(parsed.route);
      if (parsed.productId) {
        if (parsed.route === 'product') setActiveProductId(parsed.productId);
        if (parsed.route === 'enquiry') setPreselectedEnquiryBagId(parsed.productId);
      }
      if (parsed.articleId) setActiveArticleId(parsed.articleId);
      if (parsed.route === 'shop') {
        setSelectedCategory(parsed.category ?? 'All');
        setSelectedCollection(parsed.collection ?? 'All');
      }
    };
    applyLocation();
    window.addEventListener('popstate', applyLocation);
    return () => window.removeEventListener('popstate', applyLocation);
  }, []);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.enquiry, JSON.stringify(enquiryItems));
    } catch {
      // ignore storage errors
    }
  }, [enquiryItems]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.wishlist, JSON.stringify(wishlistIds));
    } catch {
      // ignore storage errors
    }
  }, [wishlistIds]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.bookmarks, JSON.stringify(bookmarkedIds));
    } catch {
      // ignore storage errors
    }
  }, [bookmarkedIds]);

  useEffect(() => {
    try {
      window.localStorage.setItem(
        STORAGE_KEYS.submissions,
        JSON.stringify(submittedEnquiries)
      );
    } catch {
      // ignore storage errors
    }
  }, [submittedEnquiries]);

  // Reading progress indicator on article pages
  useEffect(() => {
    if (route !== 'article') {
      setReadingProgress(0);
      return;
    }
    const updateProgress = () => {
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      if (docHeight <= 0) {
        setReadingProgress(0);
        return;
      }
      setReadingProgress(Math.min(100, Math.max(0, (window.scrollY / docHeight) * 100)));
    };
    updateProgress();
    window.addEventListener('scroll', updateProgress, { passive: true });
    return () => window.removeEventListener('scroll', updateProgress);
  }, [route, activeArticleId]);

  const showToast = useCallback((message: string) => {
    setToast(message);
    window.setTimeout(() => {
      setToast((current) => (current === message ? null : current));
    }, 2400);
  }, []);

  const pushPath = useCallback((path: string) => {
    if (window.location.pathname + window.location.search !== path) {
      window.history.pushState(null, '', path);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleNavigate = useCallback(
    (nextRoute: PageRoute) => {
      setRoute(nextRoute);
      if (nextRoute === 'home') pushPath('/');
      else if (nextRoute === 'shop') {
        setSelectedCategory('All');
        setSelectedCollection('All');
        setShopSearchQuery('');
        pushPath('/shop');
      } else if (nextRoute === 'about') pushPath('/about');
      else if (nextRoute === 'journal') pushPath('/journal');
      else if (nextRoute === 'article') pushPath(`/journal/${activeArticleId}`);
      else if (nextRoute === 'product') pushPath(`/shop/${activeProductId}`);
      else if (nextRoute === 'faq') pushPath('/faq');
      else if (nextRoute === 'enquiry') pushPath('/enquiry');
      else if (nextRoute === 'contact') pushPath('/contact');
    },
    [activeArticleId, activeProductId, pushPath]
  );

  const handleNavigateShop = useCallback(
    (category?: BagCategory, collection?: CollectionId) => {
      setSelectedCategory(category ?? 'All');
      setSelectedCollection(collection ?? 'All');
      setShopSearchQuery('');
      setRoute('shop');

      const params = new URLSearchParams();
      if (category) params.set('category', category);
      if (collection) params.set('collection', collection);
      const queryStr = params.toString();
      pushPath(queryStr ? `/shop?${queryStr}` : '/shop');
    },
    [pushPath]
  );

  const handleExploreShopWithQuery = useCallback(
    (q: string) => {
      setSelectedCategory('All');
      setSelectedCollection('All');
      setShopSearchQuery(q);
      setRoute('shop');
      pushPath('/shop');
    },
    [pushPath]
  );

  const handleSelectBag = useCallback(
    (bagId: string) => {
      if (!BAGS.some((b) => b.id === bagId)) return;
      setActiveProductId(bagId);
      setRoute('product');
      pushPath(`/shop/${bagId}`);
    },
    [pushPath]
  );

  const handleOpenArticle = useCallback(
    (articleId: string) => {
      if (!JOURNAL_ARTICLES.some((a) => a.id === articleId)) return;
      setActiveArticleId(articleId);
      setRoute('article');
      pushPath(`/journal/${articleId}`);
    },
    [pushPath]
  );

  const handleSelectArticleObj = useCallback(
    (article: JournalArticle) => {
      handleOpenArticle(article.id);
    },
    [handleOpenArticle]
  );

  const handleAddToEnquiry = useCallback(
    (bag: BagItem, colorway: string) => {
      setEnquiryItems((prev) => {
        const idx = prev.findIndex(
          (entry) => entry.bagId === bag.id && entry.colorway === colorway
        );
        if (idx >= 0) {
          const next = [...prev];
          next[idx] = { ...next[idx], quantity: next[idx].quantity + 1 };
          return next;
        }
        return [...prev, { bagId: bag.id, colorway, quantity: 1 }];
      });
      showToast(`Added ${bag.name} to your Enquiry Bag`);
    },
    [showToast]
  );

  const handleEnquireNow = useCallback(
    (bag: BagItem, colorway: string) => {
      setEnquiryItems((prev) => {
        const exists = prev.some(
          (entry) => entry.bagId === bag.id && entry.colorway === colorway
        );
        if (exists) return prev;
        return [...prev, { bagId: bag.id, colorway, quantity: 1 }];
      });
      setPreselectedEnquiryBagId(bag.id);
      setRoute('enquiry');
      pushPath(`/enquiry?bag=${bag.id}`);
    },
    [pushPath]
  );

  const handleQuickAddEnquiry = useCallback(
    (bag: BagItem) => {
      handleAddToEnquiry(bag, bag.colorways[0]?.name ?? 'Signature');
    },
    [handleAddToEnquiry]
  );

  const handleUpdateQuantity = useCallback(
    (bagId: string, colorway: string, delta: number) => {
      setEnquiryItems((prev) =>
        prev
          .map((item) =>
            item.bagId === bagId && item.colorway === colorway
              ? { ...item, quantity: item.quantity + delta }
              : item
          )
          .filter((item) => item.quantity > 0)
      );
    },
    []
  );

  const handleRemoveEnquiryItem = useCallback((bagId: string, colorway: string) => {
    setEnquiryItems((prev) =>
      prev.filter((item) => !(item.bagId === bagId && item.colorway === colorway))
    );
  }, []);

  const handleToggleWishlist = useCallback(
    (bagId: string) => {
      setWishlistIds((prev) => {
        const exists = prev.includes(bagId);
        const bagName = BAGS.find((b) => b.id === bagId)?.name ?? 'handbag';
        if (exists) {
          showToast(`Removed ${bagName} from Saved`);
          return prev.filter((id) => id !== bagId);
        }
        showToast(`Saved ${bagName} to your selection`);
        return [...prev, bagId];
      });
    },
    [showToast]
  );

  const handleToggleBookmark = useCallback(
    (articleId: string) => {
      setBookmarkedIds((prev) => {
        const exists = prev.includes(articleId);
        if (exists) {
          showToast('Removed essay from reading list');
          return prev.filter((id) => id !== articleId);
        }
        showToast('Saved essay to your reading list');
        return [...prev, articleId];
      });
    },
    [showToast]
  );

  const handleSubmitEnquiry = useCallback(
    (enquiry: SubmittedEnquiry) => {
      setSubmittedEnquiries((prev) => [enquiry, ...prev]);
      if (enquiry.kind === 'Product Enquiry') {
        setEnquiryItems([]);
      }
      showToast(`Saved locally · Ref ${enquiry.id}`);
    },
    [showToast]
  );

  const handleFaqNavigate = useCallback(
    (
      nextRoute: PageRoute,
      options?: { category?: BagCategory; articleId?: string }
    ) => {
      if (nextRoute === 'shop') {
        handleNavigateShop(options?.category);
      } else if (nextRoute === 'article' && options?.articleId) {
        handleOpenArticle(options.articleId);
      } else {
        handleNavigate(nextRoute);
      }
    },
    [handleNavigate, handleNavigateShop, handleOpenArticle]
  );

  const activeBag = BAGS.find((b) => b.id === activeProductId) ?? BAGS[0];
  const activeArticle =
    JOURNAL_ARTICLES.find((a) => a.id === activeArticleId) ?? JOURNAL_ARTICLES[0];
  const enquiryCount = enquiryItems.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="min-h-screen flex flex-col bg-surface text-on-surface font-body">
      <SeoManager
        route={route}
        activeBag={route === 'product' ? activeBag : null}
        activeArticle={route === 'article' ? activeArticle : null}
      />

      <Header
        activeRoute={route}
        enquiryCount={enquiryCount}
        readingProgress={readingProgress}
        onNavigate={handleNavigate}
        onOpenSearch={() => setIsSearchOpen(true)}
        onOpenEnquiryDrawer={() => setIsEnquiryOpen(true)}
      />

      <main className="flex-1">
        {route === 'home' && (
          <HomeView
            onNavigateShop={handleNavigateShop}
            onSelectBag={handleSelectBag}
            onOpenArticle={handleOpenArticle}
            onOpenJournal={() => handleNavigate('journal')}
            onNavigateAbout={() => handleNavigate('about')}
            onNavigateFaq={() => handleNavigate('faq')}
            onNavigateEnquiry={() => handleNavigate('enquiry')}
          />
        )}

        {route === 'shop' && (
          <ShopView
            selectedCategory={selectedCategory}
            selectedCollection={selectedCollection}
            searchQuery={shopSearchQuery}
            wishlistIds={wishlistIds}
            onCategoryChange={setSelectedCategory}
            onCollectionChange={setSelectedCollection}
            onSearchChange={setShopSearchQuery}
            onSelectBag={handleSelectBag}
            onToggleWishlist={handleToggleWishlist}
            onQuickAddEnquiry={handleQuickAddEnquiry}
          />
        )}

        {route === 'product' && (
          <ProductDetailView
            bag={activeBag}
            isWishlisted={wishlistIds.includes(activeBag.id)}
            onToggleWishlist={handleToggleWishlist}
            onAddToEnquiry={handleAddToEnquiry}
            onEnquireNow={handleEnquireNow}
            onNavigateShop={(cat) => handleNavigateShop(cat)}
            onSelectBag={handleSelectBag}
            onNavigateHome={() => handleNavigate('home')}
            onNavigateFaq={() => handleNavigate('faq')}
          />
        )}

        {route === 'about' && (
          <AboutView
            onNavigateShop={handleNavigateShop}
            onNavigateJournal={() => handleNavigate('journal')}
            onNavigateEnquiry={() => handleNavigate('enquiry')}
          />
        )}

        {route === 'journal' && (
          <JournalIndexView
            bookmarkedIds={bookmarkedIds}
            onToggleBookmark={handleToggleBookmark}
            onSelectArticle={handleOpenArticle}
          />
        )}

        {route === 'article' && (
          <JournalArticleView
            article={activeArticle}
            isBookmarked={bookmarkedIds.includes(activeArticle.id)}
            onToggleBookmark={handleToggleBookmark}
            onBackToJournal={() => handleNavigate('journal')}
            onSelectArticle={handleOpenArticle}
            onNavigateShop={(cat) => handleNavigateShop(cat)}
            onNavigateFaq={() => handleNavigate('faq')}
            onNavigateEnquiry={() => handleNavigate('enquiry')}
          />
        )}

        {route === 'faq' && <FaqView onNavigate={handleFaqNavigate} />}

        {route === 'enquiry' && (
          <EnquiryView
            enquiryItems={enquiryItems}
            preselectedBagId={preselectedEnquiryBagId}
            submittedEnquiries={submittedEnquiries}
            onSubmitEnquiry={handleSubmitEnquiry}
            onOpenEnquiryDrawer={() => setIsEnquiryOpen(true)}
            onNavigateShop={() => handleNavigateShop()}
            onNavigateFaq={() => handleNavigate('faq')}
          />
        )}

        {route === 'contact' && (
          <ContactView
            submittedEnquiries={submittedEnquiries}
            onSubmitEnquiry={handleSubmitEnquiry}
            onNavigateEnquiry={() => handleNavigate('enquiry')}
            onNavigateFaq={() => handleNavigate('faq')}
          />
        )}
      </main>

      <Footer onNavigate={handleNavigate} />

      <SearchOverlay
        isOpen={isSearchOpen}
        onClose={() => setIsSearchOpen(false)}
        onSelectBag={(bag) => handleSelectBag(bag.id)}
        onSelectArticle={handleSelectArticleObj}
        onExploreShop={handleExploreShopWithQuery}
      />

      <EnquiryDrawer
        isOpen={isEnquiryOpen}
        items={enquiryItems}
        onClose={() => setIsEnquiryOpen(false)}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveEnquiryItem}
        onProceedToEnquiry={() => handleNavigate('enquiry')}
        onBrowseShop={() => handleNavigateShop()}
      />

      {toast && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 px-5 py-3 bg-primary text-on-primary font-body text-body-sm rounded-sm shadow-sm animate-fade-in whitespace-nowrap"
        >
          {toast}
        </div>
      )}
    </div>
  );
}
