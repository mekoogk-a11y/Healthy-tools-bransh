import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import {
  Product,
  CategoryItem,
  ServiceItem,
  GalleryProject,
  BrandPartner,
  FAQItem,
  CustomerInquiry,
  CartItem,
  SudaneseAdScript,
  ProductCategory
} from '../types';
import {
  INITIAL_CATEGORIES,
  INITIAL_PRODUCTS,
  INITIAL_SERVICES,
  INITIAL_GALLERY,
  INITIAL_BRANDS,
  INITIAL_FAQS,
  INITIAL_SUDANESE_SCRIPTS
} from '../data/initialData';

export type NavView =
  | 'home'
  | 'products'
  | 'services'
  | 'gallery'
  | 'offers'
  | 'brands'
  | 'why-us'
  | 'about'
  | 'contact'
  | 'sudanese-voice'
  | 'admin';

interface FilterState {
  searchQuery: string;
  selectedCategory: string | 'all';
  selectedBrand: string | 'all';
  selectedMaterial: string | 'all';
  selectedColor: string | 'all';
  minPrice: number;
  maxPrice: number;
  onlyOffers: boolean;
  onlyInStock: boolean;
  sortBy: 'featured' | 'price-asc' | 'price-desc' | 'rating' | 'newest' | 'views';
}

interface ToastMessage {
  id: string;
  type: 'success' | 'info' | 'warning' | 'error';
  title: string;
  message?: string;
}

interface StoreContextType {
  products: Product[];
  categories: CategoryItem[];
  services: ServiceItem[];
  gallery: GalleryProject[];
  brands: BrandPartner[];
  faqs: FAQItem[];
  inquiries: CustomerInquiry[];
  sudaneseScripts: SudaneseAdScript[];
  favorites: string[];
  cart: CartItem[];
  currentView: NavView;
  selectedProduct: Product | null;
  filters: FilterState;
  toasts: ToastMessage[];
  isCartOpen: boolean;
  isSudaneseModalOpen: boolean;
  isInstallModalOpen: boolean;
  isAppInstallable: boolean;

  // Navigation
  setCurrentView: (view: NavView) => void;
  setSelectedProduct: (product: Product | null) => void;
  setIsCartOpen: (open: boolean) => void;
  setIsSudaneseModalOpen: (open: boolean) => void;
  setIsInstallModalOpen: (open: boolean) => void;
  triggerAppInstall: () => Promise<void>;

  // Filter actions
  setFilters: React.Dispatch<React.SetStateAction<FilterState>>;
  resetFilters: () => void;
  filterProductsByCategory: (catId: string) => void;

  // Favorites
  toggleFavorite: (productId: string) => void;
  isFavorite: (productId: string) => boolean;

  // Cart / RFQ
  addToCart: (product: Product, quantity?: number, selectedColor?: string, customNote?: string) => void;
  removeFromCart: (productId: string) => void;
  updateCartQuantity: (productId: string, quantity: number) => void;
  clearCart: () => void;
  submitInquiry: (data: Omit<CustomerInquiry, 'id' | 'date' | 'status'>) => void;

  // Admin actions
  addProduct: (product: Omit<Product, 'id'>) => void;
  updateProduct: (product: Product) => void;
  deleteProduct: (id: string) => void;
  addService: (service: Omit<ServiceItem, 'id'>) => void;
  updateService: (service: ServiceItem) => void;
  deleteService: (id: string) => void;
  addGalleryItem: (item: Omit<GalleryProject, 'id'>) => void;
  deleteGalleryItem: (id: string) => void;
  addFAQ: (faq: Omit<FAQItem, 'id'>) => void;
  deleteFAQ: (id: string) => void;
  updateInquiryStatus: (id: string, status: CustomerInquiry['status']) => void;
  resetAllDataToDefaults: () => void;

  // Toast
  showToast: (type: ToastMessage['type'], title: string, message?: string) => void;
  dismissToast: (id: string) => void;
}

const DEFAULT_FILTERS: FilterState = {
  searchQuery: '',
  selectedCategory: 'all',
  selectedBrand: 'all',
  selectedMaterial: 'all',
  selectedColor: 'all',
  minPrice: 0,
  maxPrice: 20000,
  onlyOffers: false,
  onlyInStock: false,
  sortBy: 'featured'
};

const StoreContext = createContext<StoreContextType | undefined>(undefined);

export const StoreProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  // Local storage hydrated states
  const [products, setProducts] = useState<Product[]>(() => {
    try {
      const saved = localStorage.getItem('sanitary_products');
      return saved ? JSON.parse(saved) : INITIAL_PRODUCTS;
    } catch {
      return INITIAL_PRODUCTS;
    }
  });

  const [categories, setCategories] = useState<CategoryItem[]>(() => {
    try {
      const saved = localStorage.getItem('sanitary_categories');
      return saved ? JSON.parse(saved) : INITIAL_CATEGORIES;
    } catch {
      return INITIAL_CATEGORIES;
    }
  });

  const [services, setServices] = useState<ServiceItem[]>(() => {
    try {
      const saved = localStorage.getItem('sanitary_services');
      return saved ? JSON.parse(saved) : INITIAL_SERVICES;
    } catch {
      return INITIAL_SERVICES;
    }
  });

  const [gallery, setGallery] = useState<GalleryProject[]>(() => {
    try {
      const saved = localStorage.getItem('sanitary_gallery');
      return saved ? JSON.parse(saved) : INITIAL_GALLERY;
    } catch {
      return INITIAL_GALLERY;
    }
  });

  const [brands, setBrands] = useState<BrandPartner[]>(() => {
    try {
      const saved = localStorage.getItem('sanitary_brands');
      return saved ? JSON.parse(saved) : INITIAL_BRANDS;
    } catch {
      return INITIAL_BRANDS;
    }
  });

  const [faqs, setFaqs] = useState<FAQItem[]>(() => {
    try {
      const saved = localStorage.getItem('sanitary_faqs');
      return saved ? JSON.parse(saved) : INITIAL_FAQS;
    } catch {
      return INITIAL_FAQS;
    }
  });

  const [inquiries, setInquiries] = useState<CustomerInquiry[]>(() => {
    try {
      const saved = localStorage.getItem('sanitary_inquiries');
      return saved ? JSON.parse(saved) : [
        {
          id: 'inq-1',
          name: 'م. أحمد الشمري',
          email: 'ahmed.alshammari@example.com',
          city: 'الرياض',
          serviceType: 'تجهيز وتجديد الحمامات بالكامل (Turnkey)',
          subject: 'طلب تجهيز 4 حمامات ماستر لفيلا جديدة',
          message: 'نود الحصول على عرض سعر متكامل لشاسيهات دفن جيبريت وخلاطات جروهي ذهبية ومغاسل رخامية مع خدمة التركيب.',
          date: '2026-08-10',
          status: 'قيد المراجعة'
        }
      ];
    } catch {
      return [];
    }
  });

  const [sudaneseScripts] = useState<SudaneseAdScript[]>(INITIAL_SUDANESE_SCRIPTS);

  const [favorites, setFavorites] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem('sanitary_favorites');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [cart, setCart] = useState<CartItem[]>(() => {
    try {
      const saved = localStorage.getItem('sanitary_cart');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [currentView, setCurrentView] = useState<NavView>('home');
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [filters, setFilters] = useState<FilterState>(DEFAULT_FILTERS);
  const [toasts, setToasts] = useState<ToastMessage[]>([]);
  const [isCartOpen, setIsCartOpen] = useState<boolean>(false);
  const [isSudaneseModalOpen, setIsSudaneseModalOpen] = useState<boolean>(false);
  const [isInstallModalOpen, setIsInstallModalOpen] = useState<boolean>(false);
  const [deferredPrompt, setDeferredPrompt] = useState<any>(null);
  const [isAppInstallable, setIsAppInstallable] = useState<boolean>(false);

  // Listen for beforeinstallprompt event for PWA
  useEffect(() => {
    const handleBeforeInstallPrompt = (e: Event) => {
      e.preventDefault();
      setDeferredPrompt(e);
      setIsAppInstallable(true);
    };

    window.addEventListener('beforeinstallprompt', handleBeforeInstallPrompt);

    // Also check if already installed in standalone mode
    if (window.matchMedia('(display-mode: standalone)').matches) {
      setIsAppInstallable(false);
    }

    return () => {
      window.removeEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
    };
  }, []);

  const triggerAppInstall = async () => {
    if (deferredPrompt) {
      try {
        deferredPrompt.prompt();
        const choiceResult = await deferredPrompt.userChoice;
        if (choiceResult.outcome === 'accepted') {
          showToast('success', 'شكراً لك! تم تثبيت تطبيق شُعبة حرفي الأدوات الصحية بنجاح');
          setDeferredPrompt(null);
          setIsAppInstallable(false);
          setIsInstallModalOpen(false);
        } else {
          showToast('info', 'تم إلغاء التثبيت');
        }
      } catch (err) {
        console.error('Error invoking install prompt:', err);
        setIsInstallModalOpen(true);
      }
    } else {
      // Open interactive installation guide modal for iOS / Android / Desktop
      setIsInstallModalOpen(true);
    }
  };

  // Sync to local storage
  useEffect(() => {
    try {
      localStorage.setItem('sanitary_products', JSON.stringify(products));
    } catch (e) {
      console.error(e);
    }
  }, [products]);

  useEffect(() => {
    try {
      localStorage.setItem('sanitary_favorites', JSON.stringify(favorites));
    } catch (e) {
      console.error(e);
    }
  }, [favorites]);

  useEffect(() => {
    try {
      localStorage.setItem('sanitary_cart', JSON.stringify(cart));
    } catch (e) {
      console.error(e);
    }
  }, [cart]);

  useEffect(() => {
    try {
      localStorage.setItem('sanitary_inquiries', JSON.stringify(inquiries));
    } catch (e) {
      console.error(e);
    }
  }, [inquiries]);

  // Toast Helper
  const showToast = (type: ToastMessage['type'], title: string, message?: string) => {
    const id = Math.random().toString(36).substring(2, 9);
    setToasts((prev) => [...prev, { id, type, title, message }]);
    setTimeout(() => {
      dismissToast(id);
    }, 4000);
  };

  const dismissToast = (id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  // Filter actions
  const resetFilters = () => {
    setFilters(DEFAULT_FILTERS);
  };

  const filterProductsByCategory = (catId: string) => {
    setFilters((prev) => ({
      ...prev,
      selectedCategory: catId
    }));
    setCurrentView('products');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Favorites
  const toggleFavorite = (productId: string) => {
    setFavorites((prev) => {
      const exists = prev.includes(productId);
      if (exists) {
        showToast('info', 'تمت الإزالة من المفضلة');
        return prev.filter((id) => id !== productId);
      } else {
        showToast('success', 'تمت الإضافة إلى قائمة المفضلة ❤️');
        return [...prev, productId];
      }
    });
  };

  const isFavorite = (productId: string) => favorites.includes(productId);

  // Cart / RFQ
  const addToCart = (product: Product, quantity = 1, selectedColor?: string, customNote?: string) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.product.id === product.id);
      if (existing) {
        showToast('success', 'تم تحديث الكمية في قائمة طلب عرض السعر');
        return prev.map((item) =>
          item.product.id === product.id ? { ...item, quantity: item.quantity + quantity } : item
        );
      }
      showToast('success', `تمت إضافة «${product.name.slice(0, 32)}...» إلى قائمة التسعير`);
      return [...prev, { product, quantity, selectedColor: selectedColor || product.color, customNote }];
    });
  };

  const removeFromCart = (productId: string) => {
    setCart((prev) => prev.filter((item) => item.product.id !== productId));
    showToast('info', 'تم حذف المنتج من قائمة التسعير');
  };

  const updateCartQuantity = (productId: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(productId);
      return;
    }
    setCart((prev) =>
      prev.map((item) => (item.product.id === productId ? { ...item, quantity } : item))
    );
  };

  const clearCart = () => {
    setCart([]);
  };

  const submitInquiry = (data: Omit<CustomerInquiry, 'id' | 'date' | 'status'>) => {
    const newInq: CustomerInquiry = {
      ...data,
      id: `inq-${Date.now()}`,
      date: new Date().toISOString().split('T')[0],
      status: 'جديد'
    };
    setInquiries((prev) => [newInq, ...prev]);
    showToast('success', 'تم إرسال طلبك بنجاح!', 'سيتواصل معك مهندسو وممثلو الشُعبة عبر بريدك الإلكتروني قريباً.');
  };

  // Admin Actions
  const addProduct = (productData: Omit<Product, 'id'>) => {
    const newProd: Product = {
      ...productData,
      id: `prod-${Date.now()}`
    };
    setProducts((prev) => [newProd, ...prev]);
    showToast('success', 'تم إضافة المنتج بنجاح إلى المتجر');
  };

  const updateProduct = (updated: Product) => {
    setProducts((prev) => prev.map((p) => (p.id === updated.id ? updated : p)));
    showToast('success', 'تم تعديل بيانات المنتج بنجاح');
  };

  const deleteProduct = (id: string) => {
    setProducts((prev) => prev.filter((p) => p.id !== id));
    showToast('warning', 'تم حذف المنتج من النظام');
  };

  const addService = (srvData: Omit<ServiceItem, 'id'>) => {
    const newSrv: ServiceItem = { ...srvData, id: `srv-${Date.now()}` };
    setServices((prev) => [...prev, newSrv]);
    showToast('success', 'تمت إضافة الخدمة بنجاح');
  };

  const updateService = (srv: ServiceItem) => {
    setServices((prev) => prev.map((s) => (s.id === srv.id ? srv : s)));
    showToast('success', 'تم تحديث الخدمة بنجاح');
  };

  const deleteService = (id: string) => {
    setServices((prev) => prev.filter((s) => s.id !== id));
    showToast('warning', 'تم حذف الخدمة');
  };

  const addGalleryItem = (itemData: Omit<GalleryProject, 'id'>) => {
    const newItem: GalleryProject = { ...itemData, id: `gal-${Date.now()}` };
    setGallery((prev) => [newItem, ...prev]);
    showToast('success', 'تمت إضافة المشروع للمعرض');
  };

  const deleteGalleryItem = (id: string) => {
    setGallery((prev) => prev.filter((g) => g.id !== id));
    showToast('warning', 'تم حذف المشروع من المعرض');
  };

  const addFAQ = (faqData: Omit<FAQItem, 'id'>) => {
    const newFaq: FAQItem = { ...faqData, id: `faq-${Date.now()}` };
    setFaqs((prev) => [...prev, newFaq]);
    showToast('success', 'تمت إضافة السؤال بنجاح');
  };

  const deleteFAQ = (id: string) => {
    setFaqs((prev) => prev.filter((f) => f.id !== id));
    showToast('warning', 'تم حذف السؤال');
  };

  const updateInquiryStatus = (id: string, status: CustomerInquiry['status']) => {
    setInquiries((prev) =>
      prev.map((inq) => (inq.id === id ? { ...inq, status } : inq))
    );
    showToast('success', 'تم تحديث حالة الطلب');
  };

  const resetAllDataToDefaults = () => {
    setProducts(INITIAL_PRODUCTS);
    setCategories(INITIAL_CATEGORIES);
    setServices(INITIAL_SERVICES);
    setGallery(INITIAL_GALLERY);
    setBrands(INITIAL_BRANDS);
    setFaqs(INITIAL_FAQS);
    localStorage.removeItem('sanitary_products');
    localStorage.removeItem('sanitary_categories');
    localStorage.removeItem('sanitary_services');
    localStorage.removeItem('sanitary_gallery');
    localStorage.removeItem('sanitary_brands');
    localStorage.removeItem('sanitary_faqs');
    showToast('info', 'تمت استعادة البيانات الافتراضية بنجاح');
  };

  return (
    <StoreContext.Provider
      value={{
        products,
        categories,
        services,
        gallery,
        brands,
        faqs,
        inquiries,
        sudaneseScripts,
        favorites,
        cart,
        currentView,
        selectedProduct,
        filters,
        toasts,
        isCartOpen,
        isSudaneseModalOpen,
        isInstallModalOpen,
        isAppInstallable,
        setCurrentView,
        setSelectedProduct,
        setIsCartOpen,
        setIsSudaneseModalOpen,
        setIsInstallModalOpen,
        triggerAppInstall,
        setFilters,
        resetFilters,
        filterProductsByCategory,
        toggleFavorite,
        isFavorite,
        addToCart,
        removeFromCart,
        updateCartQuantity,
        clearCart,
        submitInquiry,
        addProduct,
        updateProduct,
        deleteProduct,
        addService,
        updateService,
        deleteService,
        addGalleryItem,
        deleteGalleryItem,
        addFAQ,
        deleteFAQ,
        updateInquiryStatus,
        resetAllDataToDefaults,
        showToast,
        dismissToast
      }}
    >
      {children}
    </StoreContext.Provider>
  );
};

export const useStore = (): StoreContextType => {
  const context = useContext(StoreContext);
  if (!context) {
    throw new Error('useStore must be used within a StoreProvider');
  }
  return context;
};
