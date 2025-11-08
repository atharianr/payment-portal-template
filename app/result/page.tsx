'use client';

import { useSearchParams, useRouter } from 'next/navigation';
import { Suspense, useState, useEffect } from 'react';

function ResultContent() {
  const searchParams = useSearchParams();
  const router = useRouter();

  const phone = searchParams.get('phone') || '';
  const packageId = searchParams.get('packageId') || '';
  const packageName = searchParams.get('packageName') || '';
  const packagePrice = searchParams.get('packagePrice') || '0';
  const packageSize = searchParams.get('packageSize') || '';
  const packageExpiredDate = searchParams.get('packageExpiredDate') || '';
  const methodId = searchParams.get('methodId') || '';
  const methodName = searchParams.get('methodName') || '';
  const adminFee = searchParams.get('adminFee') || '0';
  const totalAmount = searchParams.get('totalAmount') || '0';
  const vaNumber = searchParams.get('vaNumber') || '';
  
  const [transactionId, setTransactionId] = useState('');

  useEffect(() => {
    // Generate transaction ID once when component mounts
    setTransactionId(`${packageId}-${methodId}-${Date.now()}`);
  }, [packageId, methodId]);

  const formatCurrency = (nominal: string) => {
    const num = parseInt(nominal) || 0;
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0,
    }).format(num);
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-black p-4 sm:p-8">
      <main className="flex min-h-screen w-full max-w-2xl flex-col items-center justify-center py-16 px-4 bg-white dark:bg-black sm:px-8">
        <div className="w-full max-w-lg">
          {/* Success Icon */}
          <div className="flex justify-center mb-6">
            <div className="w-20 h-20 bg-green-100 dark:bg-green-900/20 rounded-full flex items-center justify-center">
              <svg
                className="w-12 h-12 text-green-500 dark:text-green-400"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M5 13l4 4L19 7"
                />
              </svg>
            </div>
          </div>

          <h1 className="text-3xl font-bold text-center mb-2 text-black dark:text-zinc-50">
            Payment Successful
          </h1>
          <p className="text-center text-gray-600 dark:text-gray-400 mb-8">
            Your mobile data package has been purchased successfully
          </p>

          {/* Payment Details Card */}
          <div className="bg-gray-50 dark:bg-gray-800 rounded-lg p-6 mb-6 border border-gray-200 dark:border-gray-700">
            <h2 className="text-xl font-semibold mb-4 text-black dark:text-zinc-50">
              Transaction Details
            </h2>
            
            <div className="space-y-4">
              {/* Phone Number */}
              <div className="flex justify-between items-center pb-3 border-b border-gray-200 dark:border-gray-700">
                <span className="text-gray-600 dark:text-gray-400">Phone Number</span>
                <span className="font-semibold text-black dark:text-zinc-50">{phone}</span>
              </div>

              {/* Package Information */}
              <div className="pb-3 border-b border-gray-200 dark:border-gray-700">
                <span className="text-gray-600 dark:text-gray-400 block mb-2">Package</span>
                <div className="space-y-1">
                  <p className="font-semibold text-black dark:text-zinc-50">{packageName}</p>
                  <div className="flex gap-4 text-sm text-gray-500 dark:text-gray-400">
                    <span>Size: <span className="font-medium text-black dark:text-zinc-50">{packageSize}</span></span>
                    <span>Valid: <span className="font-medium text-black dark:text-zinc-50">{packageExpiredDate}</span></span>
                  </div>
                </div>
              </div>

              {/* Payment Method */}
              <div className="flex justify-between items-center pb-3 border-b border-gray-200 dark:border-gray-700">
                <span className="text-gray-600 dark:text-gray-400">Payment Method</span>
                <span className="font-semibold text-black dark:text-zinc-50">{methodName}</span>
              </div>

              {/* Payment Breakdown */}
              <div className="bg-white dark:bg-gray-700 p-4 rounded-lg space-y-2 mb-3">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600 dark:text-gray-400">Package Price</span>
                  <span className="text-black dark:text-zinc-50 font-medium">
                    {formatCurrency(packagePrice)}
                  </span>
                </div>
                {parseInt(adminFee) > 0 && (
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600 dark:text-gray-400">Admin Fee</span>
                    <span className="text-black dark:text-zinc-50 font-medium">
                      {formatCurrency(adminFee)}
                    </span>
                  </div>
                )}
                <div className="flex justify-between text-lg font-bold pt-2 border-t border-gray-300 dark:border-gray-600">
                  <span className="text-black dark:text-zinc-50">Total Amount</span>
                  <span className="text-blue-600 dark:text-blue-400">
                    {formatCurrency(totalAmount)}
                  </span>
                </div>
              </div>

              {/* VA Number */}
              {vaNumber && (
                <div className="flex justify-between items-center pb-3 border-b border-gray-200 dark:border-gray-700">
                  <span className="text-gray-600 dark:text-gray-400">VA Number</span>
                  <span className="font-mono font-semibold text-black dark:text-zinc-50 text-sm">
                    {vaNumber}
                  </span>
                </div>
              )}

              {/* Transaction ID */}
              <div className="flex justify-between items-center pt-2">
                <span className="text-gray-600 dark:text-gray-400">Transaction ID</span>
                <span className="font-mono text-sm font-semibold text-black dark:text-zinc-50">
                  {transactionId}
                </span>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex gap-4">
            <button
              onClick={() => router.push('/payment')}
              className="flex-1 py-3 px-6 bg-blue-500 hover:bg-blue-600 text-white rounded-lg font-semibold transition-colors"
            >
              Buy Another Package
            </button>
            <button
              onClick={() => router.push('/login')}
              className="flex-1 py-3 px-6 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 rounded-lg font-semibold hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
            >
              Back to Login
            </button>
          </div>
        </div>
      </main>
    </div>
  );
}

export default function ResultPage() {
  return (
    <Suspense fallback={
      <div className="flex min-h-screen items-center justify-center bg-zinc-50 dark:bg-black">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500 mx-auto"></div>
          <p className="mt-4 text-gray-600 dark:text-gray-400">Loading...</p>
        </div>
      </div>
    }>
      <ResultContent />
    </Suspense>
  );
}