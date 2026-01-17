
import React, { createContext, useContext, useState, useEffect } from 'react';
import { Product, Order, User, SiteSettings, Role, OrderStatus } from '../types';

interface DataContextType {
  products: Product[];
  orders: Order[];
  users: User[];
  settings: SiteSettings;
  addProduct: (p: Product) => void;
  updateProduct: (p: Product) => void;
  deleteProduct: (id: string) => void;
  approveProduct: (id: string, approve: boolean) => void;
  createOrder: (order: Order) => void;
  updateOrderStatus: (orderId: string, status: OrderStatus) => void;
  updateUserStatus: (userId: string, suspended: boolean) => void;
  verifySeller: (userId: string) => void;
  updateSettings: (s: SiteSettings) => void;
}

const DataContext = createContext<DataContextType | undefined>(undefined);

// Initial Seed Data
const DEFAULT_PRODUCTS: Product[] = [
  {
    id: 'p1',
    sellerId: 's1',
    sellerName: 'TechHub Solutions',
    name: 'Wireless Noise Cancelling Headphones',
    description: 'Premium headphones with 30 hours of battery life and active noise cancellation.',
    category: 'Electronics',
    basePrice: 299,
    discountPrice: 249,
    images: ['https://picsum.photos/seed/headphone/600/600'],
    variants: [
      { id: 'v1', name: 'Midnight Black', price: 249, stock: 15, attributes: { color: 'Black' } },
      { id: 'v2', name: 'Lunar Silver', price: 259, stock: 8, attributes: { color: 'Silver' } }
    ],
    isApproved: true,
    isActive: true,
    createdAt: new Date().toISOString()
  },
  {
    id: 'p2',
    sellerId: 's2',
    sellerName: 'Fashion Forward',
    name: 'Eco-Friendly Yoga Mat',
    description: 'Natural rubber yoga mat with superior grip and cushioning for all practices.',
    category: 'Sportswear',
    basePrice: 85,
    images: ['https://picsum.photos/seed/yoga/600/600'],
    variants: [
      { id: 'v3', name: 'Standard / Ocean Blue', price: 85, stock: 25, attributes: { size: 'Standard', color: 'Blue' } },
      { id: 'v4', name: 'Large / Forest Green', price: 95, stock: 12, attributes: { size: 'Large', color: 'Green' } }
    ],
    isApproved: true,
    isActive: true,
    createdAt: new Date().toISOString()
  }
];

export const DataProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [products, setProducts] = useState<Product[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);
  const [users, setUsers] = useState<User[]>([]);
  const [settings, setSettings] = useState<SiteSettings>({
    siteName: 'OmniVendor',
    logo: 'OV',
    themeColor: '#4f46e5',
    announcement: 'Free shipping on orders over $100!'
  });

  useEffect(() => {
    // Initialize Local DB
    const loadData = () => {
      const dbProducts = JSON.parse(localStorage.getItem('omnivendor_db_products') || JSON.stringify(DEFAULT_PRODUCTS));
      const dbOrders = JSON.parse(localStorage.getItem('omnivendor_db_orders') || '[]');
      const dbUsers = JSON.parse(localStorage.getItem('omnivendor_db_users') || '[]');
      const dbSettings = JSON.parse(localStorage.getItem('omnivendor_db_settings') || JSON.stringify(settings));

      // Ensure Admin exists if not already
      if (!dbUsers.find((u: User) => u.role === Role.ADMIN)) {
        dbUsers.push({
          id: 'admin-1',
          name: 'Super Admin',
          email: 'admin@omnivendor.com',
          role: Role.ADMIN,
          isVerified: true,
          isSuspended: false
        });
        localStorage.setItem('omnivendor_db_users', JSON.stringify(dbUsers));
      }

      setProducts(dbProducts);
      setOrders(dbOrders);
      setUsers(dbUsers);
      setSettings(dbSettings);
    };
    loadData();
  }, []);

  const persist = (key: string, data: any) => {
    localStorage.setItem(`omnivendor_db_${key}`, JSON.stringify(data));
  };

  const addProduct = (p: Product) => {
    const updated = [p, ...products];
    setProducts(updated);
    persist('products', updated);
  };

  const updateProduct = (p: Product) => {
    const updated = products.map(item => item.id === p.id ? p : item);
    setProducts(updated);
    persist('products', updated);
  };

  const deleteProduct = (id: string) => {
    const updated = products.filter(p => p.id !== id);
    setProducts(updated);
    persist('products', updated);
  };

  const approveProduct = (id: string, approve: boolean) => {
    const updated = products.map(p => p.id === id ? { ...p, isApproved: approve } : p);
    setProducts(updated);
    persist('products', updated);
  };

  const createOrder = (order: Order) => {
    const updatedOrders = [order, ...orders];
    setOrders(updatedOrders);
    persist('orders', updatedOrders);

    // Update product stock
    const updatedProducts = products.map(p => {
      const orderItemsForProduct = order.items.filter(oi => oi.productId === p.id);
      if (orderItemsForProduct.length > 0) {
        const updatedVariants = p.variants.map(v => {
          const matchingItem = orderItemsForProduct.find(oi => oi.variantId === v.id);
          if (matchingItem) {
            return { ...v, stock: v.stock - matchingItem.quantity };
          }
          return v;
        });
        return { ...p, variants: updatedVariants };
      }
      return p;
    });
    setProducts(updatedProducts);
    persist('products', updatedProducts);
  };

  const updateOrderStatus = (orderId: string, status: OrderStatus) => {
    const updated = orders.map(o => o.id === orderId ? { ...o, status } : o);
    setOrders(updated);
    persist('orders', updated);
  };

  const updateUserStatus = (userId: string, suspended: boolean) => {
    const updated = users.map(u => u.id === userId ? { ...u, isSuspended: suspended } : u);
    setUsers(updated);
    persist('users', updated);
  };

  const verifySeller = (userId: string) => {
    const updated = users.map(u => u.id === userId ? { ...u, isVerified: true } : u);
    setUsers(updated);
    persist('users', updated);
  };

  const updateSettings = (s: SiteSettings) => {
    setSettings(s);
    persist('settings', s);
  };

  return (
    <DataContext.Provider value={{
      products, orders, users, settings,
      addProduct, updateProduct, deleteProduct, approveProduct,
      createOrder, updateOrderStatus, updateUserStatus, verifySeller, updateSettings
    }}>
      {children}
    </DataContext.Provider>
  );
};

export const useData = () => {
  const context = useContext(DataContext);
  if (!context) throw new Error('useData must be used within DataProvider');
  return context;
};
