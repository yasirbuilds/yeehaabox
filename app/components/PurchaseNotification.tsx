import {useState, useEffect} from 'react';
import {Image} from '@shopify/hydrogen';

interface Notification {
  id: string;
  email: string;
  productName: string;
  timestamp: number;
}

const FAKE_EMAILS = [
  'john***@gmail.com',
  'sarah***@yahoo.com',
  'mike***@hotmail.com',
  'emma***@outlook.com',
  'alex***@gmail.com',
  'lisa***@gmail.com',
  'david***@yahoo.com',
  'anna***@gmail.com',
  'chris***@hotmail.com',
  'maria***@outlook.com',
  'james***@gmail.com',
  'jessica***@yahoo.com',
  'ryan***@gmail.com',
  'kate***@hotmail.com',
  'tom***@outlook.com'
];

const FAKE_PRODUCTS = [
  'MORGAN V2 CLASSIC KIDS BOXING GLOVES (4-6oz)',
  'MORGAN ALPHA SERIES BELLY PAD',
  'MORGAN V2 STARTER FOCUS PADS (PAIR)',
  'MORGAN ENDURANCE STORAGE RACK',
  'MORGAN V2 CLASSIC BOXING GLOVES',
  'MORGAN 4ft PLATINUM TACKLE BAG',
  'MORGAN TACTICAL GRAPPLING PARTNER',
  'MORGAN V2 AVENTUS CURVED THAI PADS (PAIR)',
  'MORGAN PLATINUM PUNCH BAG HANGER',
  'MORGAN V2 CLASSIC KIDS BOXING GLOVES',
  'MORGAN 6ft ALPHA BOXING BAG',
  'MORGAN ALPHA BOXING GLOVES',
  'MORGAN B2 BOMBER LEATHER THAI PADS (PAIR)',
  'MORGAN ENDURANCE PRO SHIN & INSTEP',
  'MORGAN MMA WALL PADS - 100% AUSTRALIAN MADE'
];

export function PurchaseNotification() {
  const [notifications, setNotifications] = useState<Notification[]>([]);

  const generateRandomNotification = (): Notification => {
    const randomEmail = FAKE_EMAILS[Math.floor(Math.random() * FAKE_EMAILS.length)];
    const randomProduct = FAKE_PRODUCTS[Math.floor(Math.random() * FAKE_PRODUCTS.length)];
    
    return {
      id: Math.random().toString(36).substr(2, 9),
      email: randomEmail,
      productName: randomProduct,
      timestamp: Date.now(),
    };
  };

  useEffect(() => {
    const interval = setInterval(() => {
      const newNotification = generateRandomNotification();
      
      setNotifications(prev => {
        // Add new notification and keep only the last 3
        const updated = [newNotification, ...prev].slice(0, 3);
        return updated;
      });

      // Remove the notification after 5 seconds
      setTimeout(() => {
        setNotifications(prev => prev.filter(n => n.id !== newNotification.id));
      }, 5000);
    }, 100000); // Show every 1 min

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="fixed bottom-4 left-4 z-50 space-y-2">
      {notifications.map((notification, index) => (
        <div
          key={notification.id}
          className="bg-white border border-gray-200 rounded-lg shadow-lg p-4 md:max-w-sm max-w-xs animate-slide-in-left"
          style={{
            animation: `slideInLeft 0.3s ease-out ${index * 0.1}s both`,
          }}
        >
          <div className="flex items-center space-x-3">
            <div className="flex-shrink-0">
              <div className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center">
                <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                </svg>
              </div>
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-gray-900">
                {notification.email}
              </p>
              <p className="text-xs text-gray-500">
                just bought "{notification.productName}"
              </p>
            </div>
            <div className="flex-shrink-0">
              <Image
                src="/image/logo.svg"
                alt="Yeehaa Box"
                width={40}
                height={40}
                className="w-10 h-10"
              />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
