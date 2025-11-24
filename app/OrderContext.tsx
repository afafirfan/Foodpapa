import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { supabase } from '../lib/supabase';

interface Order {
  id: string;
  restaurant: string;
  items: string;
  total: string;
  status: 'Placed' | 'Confirmed' | 'Preparing' | 'On the way' | 'Delivered';
  time: string;
  orderNumber: string;
  user_id?: string;
  user_mode?: string;
}

interface OrderContextType {
  orders: Order[];
  addOrder: (order: Omit<Order, 'id' | 'time' | 'orderNumber'>) => void;
  updateOrderStatus: (id: string, status: Order['status']) => void;
}

const OrderContext = createContext<OrderContextType | undefined>(undefined);

export function OrderProvider({ children }: { children: ReactNode }) {
  const [orders, setOrders] = useState<Order[]>([]);

  useEffect(() => {
    // Listen for auth state changes
    const { data: { subscription } } = supabase.auth.onAuthStateChange((event, session) => {
      if (session?.user) {
        loadUserOrders();
      } else {
        setOrders([]);
      }
    });

    // Load orders on mount if user is already logged in
    loadUserOrders();

    return () => subscription.unsubscribe();
  }, []);

  const loadUserOrders = async () => {
    try {
      const { data, error } = await supabase
        .from('orders')
        .select('*')
        .order('created_at', { ascending: false });

      if (error) {
        return;
      }

      if (data) {
        const formattedOrders = data.map(order => ({
          id: order.id,
          restaurant: order.restaurant,
          items: order.items,
          total: order.total,
          status: order.status,
          time: new Date(order.created_at).toLocaleString(),
          orderNumber: order.order_number,
          user_id: order.user_id,
          user_mode: order.user_mode
        }));
        setOrders(formattedOrders);
      }
    } catch (error) {
      // Error loading orders
    }
  };

  const addOrder = async (orderData: Omit<Order, 'id' | 'time' | 'orderNumber'>) => {
    try {
      const orderNumber = `#ORD${String(Date.now()).slice(-6)}`;
      
      const { data, error } = await supabase
        .from('orders')
        .insert({
          restaurant: orderData.restaurant,
          items: orderData.items,
          total: orderData.total,
          status: orderData.status,
          order_number: orderNumber,
          user_id: 'test-user-id',
          user_mode: orderData.user_mode || 'normal'
        })
        .select()
        .single();

      if (error) {
        return;
      }

      if (data) {
        const newOrder: Order = {
          id: data.id,
          restaurant: data.restaurant,
          items: data.items,
          total: data.total,
          status: data.status,
          time: 'Just now',
          orderNumber: data.order_number,
          user_id: data.user_id,
          user_mode: data.user_mode
        };
        setOrders(prev => [newOrder, ...prev]);
      }
    } catch (error) {
      // Error adding order
    }
  };

  const updateOrderStatus = async (id: string, status: Order['status']) => {
    try {
      const { error } = await supabase
        .from('orders')
        .update({ status })
        .eq('id', id);

      if (error) {
        return;
      }

      setOrders(prev => prev.map(order => 
        order.id === id ? { ...order, status } : order
      ));
    } catch (error) {
      // Error updating order status
    }
  };

  return (
    <OrderContext.Provider value={{ orders, addOrder, updateOrderStatus }}>
      {children}
    </OrderContext.Provider>
  );
}

export function useOrders() {
  const context = useContext(OrderContext);
  if (!context) {
    throw new Error('useOrders must be used within OrderProvider');
  }
  return context;
}

export default OrderProvider;