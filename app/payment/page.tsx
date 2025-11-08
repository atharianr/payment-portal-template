'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';

interface Package {
  id: string;
  packageName: string;
  packagePrice: number;
  packageSize: string;
  packageExpiredDate: string;
  packageLogo: string;
}

interface PaymentMethod {
  id: string;
  paymentName: string;
  adminFee: number;
  paymentNameLogo: string;
}

const packagesData: Package[] = [
  { id: '1', packageName: 'Bebas Puas 10 GB 7 Hari', packagePrice: 25000, packageSize: '10 GB', packageExpiredDate: '7 Hari', packageLogo: '📱' },
  { id: '2', packageName: 'Bebas Puas 20 GB 30 Hari', packagePrice: 50000, packageSize: '20 GB', packageExpiredDate: '30 Hari', packageLogo: '📶' },
  { id: '3', packageName: 'Bebas Puas 50 GB 30 Hari', packagePrice: 100000, packageSize: '50 GB', packageExpiredDate: '30 Hari', packageLogo: '🚀' },
  { id: '4', packageName: 'Bebas Puas 100 GB 30 Hari', packagePrice: 150000, packageSize: '100 GB', packageExpiredDate: '30 Hari', packageLogo: '⚡' },
  { id: '5', packageName: 'Bebas Puas 5 GB 3 Hari', packagePrice: 15000, packageSize: '5 GB', packageExpiredDate: '3 Hari', packageLogo: '💫' },
  { id: '6', packageName: 'Bebas Puas 30 GB 7 Hari', packagePrice: 35000, packageSize: '30 GB', packageExpiredDate: '7 Hari', packageLogo: '🔥' },
];

const paymentMethodsData: PaymentMethod[] = [
  { id: '1', paymentName: 'Credit Card', adminFee: 2500, paymentNameLogo: '💳' },
  { id: '2', paymentName: 'PayPal', adminFee: 2000, paymentNameLogo: '🔵' },
  { id: '3', paymentName: 'Bank Transfer', adminFee: 0, paymentNameLogo: '🏦' },
  { id: '4', paymentName: 'E-Wallet', adminFee: 1500, paymentNameLogo: '📱' },
  { id: '5', paymentName: 'Cash', adminFee: 0, paymentNameLogo: '💰' },
  { id: '6', paymentName: 'Crypto', adminFee: 3000, paymentNameLogo: '₿' },
];

interface PaymentDialogData {
  vaNumber?: string;
  qrCode?: string;
  paymentMethod: PaymentMethod;
  package: Package;
  phoneNumber: string;
  totalAmount: number;
}

export default function PaymentPage() {
  const router = useRouter();
  const [phoneNumber, setPhoneNumber] = useState('');
  const [phoneError, setPhoneError] = useState('');
  const [selectedPackageId, setSelectedPackageId] = useState<string | null>(null);
  const [isPackageExpanded, setIsPackageExpanded] = useState(true);
  const [isPaymentExpanded, setIsPaymentExpanded] = useState(true);
  const [selectedPaymentId, setSelectedPaymentId] = useState<string | null>(null);
  const [packages, setPackages] = useState<Package[]>([]);
  const [isLoadingPackages, setIsLoadingPackages] = useState(false);
  const [paymentMethods, setPaymentMethods] = useState<PaymentMethod[]>([]);
  const [isLoadingMethods, setIsLoadingMethods] = useState(false);
  const [showPaymentDialog, setShowPaymentDialog] = useState(false);
  const [paymentDialogData, setPaymentDialogData] = useState<PaymentDialogData | null>(null);
  const [isProcessingPayment, setIsProcessingPayment] = useState(false);

  // Handle package selection change - reset payment method when package changes
  const handlePackageSelection = (pkgId: string) => {
    const newPackageId = selectedPackageId === pkgId ? null : pkgId;
    setSelectedPackageId(newPackageId);
    // Reset payment method when package changes
    if (newPackageId !== selectedPackageId) {
      setSelectedPaymentId(null);
    }
  };

  // Simulate fetching packages when phone number is valid
  useEffect(() => {
    const fetchPackages = async () => {
      if (phoneNumber && !phoneError) {
        setIsLoadingPackages(true);
        // Simulate API call delay
        await new Promise((resolve) => setTimeout(resolve, 1500));
        setPackages(packagesData);
        setIsLoadingPackages(false);
      } else {
        setPackages([]);
        setSelectedPackageId(null);
      }
    };

    const timeoutId = setTimeout(fetchPackages, 500); // Debounce
    return () => clearTimeout(timeoutId);
  }, [phoneNumber, phoneError]);

  // Simulate fetching payment methods when phone number is valid and package is selected
  useEffect(() => {
    const fetchPaymentMethods = async () => {
      if (phoneNumber && !phoneError && selectedPackageId) {
        setIsLoadingMethods(true);
        // Simulate API call delay
        await new Promise((resolve) => setTimeout(resolve, 1500));
        setPaymentMethods(paymentMethodsData);
        setIsLoadingMethods(false);
      } else {
        setPaymentMethods([]);
        setSelectedPaymentId(null);
      }
    };

    const timeoutId = setTimeout(fetchPaymentMethods, 500); // Debounce
    return () => clearTimeout(timeoutId);
  }, [phoneNumber, phoneError, selectedPackageId]);

  const validatePhoneNumber = (phone: string) => {
    // Remove any non-digit characters for validation
    const digitsOnly = phone.replace(/\D/g, '');
    
    if (!phone.trim()) {
      setPhoneError('Phone number is required');
      return false;
    }
    
    // Phone number should be 10-15 digits (international format)
    if (digitsOnly.length < 10 || digitsOnly.length > 15) {
      setPhoneError('Phone number must be between 10 and 15 digits');
      return false;
    }

    // Basic format validation (should contain only numbers, spaces, dashes, parentheses, plus)
    const phoneRegex = /^[\d\s\-\+\(\)]+$/;
    if (!phoneRegex.test(phone)) {
      setPhoneError('Invalid phone number format');
      return false;
    }

    setPhoneError('');
    return true;
  };

  const handlePhoneChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setPhoneNumber(value);
    validatePhoneNumber(value);
  };

  const handlePhoneBlur = () => {
    validatePhoneNumber(phoneNumber);
  };

  const formatCurrency = (nominal: number) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0,
    }).format(nominal);
  };

  const getSelectedPackage = () => {
    return packages.find((pkg) => pkg.id === selectedPackageId);
  };

  const getTotalAmount = (adminFee: number) => {
    const selectedPackage = getSelectedPackage();
    if (!selectedPackage) return 0;
    return selectedPackage.packagePrice + adminFee;
  };

  const handleConfirmPayment = async () => {
    if (!selectedPaymentId || !selectedPackageId || phoneError || !phoneNumber) return;

    const selectedMethod = paymentMethods.find((m) => m.id === selectedPaymentId);
    const selectedPackage = getSelectedPackage();
    if (!selectedMethod || !selectedPackage) return;

    const totalAmount = getTotalAmount(selectedMethod.adminFee);

    // Generate mock VA number or QR code
    const vaNumber = `1234567890${Math.floor(Math.random() * 10000)}`;
    const qrCode = 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAwIiBoZWlnaHQ9IjIwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iMjAwIiBoZWlnaHQ9IjIwMCIgZmlsbD0iI2VlZSIvPjx0ZXh0IHg9IjUwJSIgeT0iNTAlIiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtc2l6ZT0iMTQiIGZpbGw9IiMzMzMiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGR5PSIuM2VtIj5RUiBDb2RlPC90ZXh0Pjwvc3ZnPg==';

    setPaymentDialogData({
      vaNumber,
      qrCode,
      paymentMethod: selectedMethod,
      package: selectedPackage,
      phoneNumber,
      totalAmount,
    });
    setShowPaymentDialog(true);
  };

  const handleProcessPayment = async () => {
    setIsProcessingPayment(true);
    // Simulate payment processing
    await new Promise((resolve) => setTimeout(resolve, 2000));
    
    const selectedMethod = paymentMethods.find((m) => m.id === selectedPaymentId);
    const selectedPackage = getSelectedPackage();
    if (selectedMethod && selectedPackage && paymentDialogData) {
      const totalAmount = getTotalAmount(selectedMethod.adminFee);
      // Navigate to result page with payment data
      const params = new URLSearchParams({
        phone: phoneNumber,
        packageId: selectedPackage.id,
        packageName: selectedPackage.packageName,
        packagePrice: selectedPackage.packagePrice.toString(),
        packageSize: selectedPackage.packageSize,
        packageExpiredDate: selectedPackage.packageExpiredDate,
        methodId: selectedMethod.id,
        methodName: selectedMethod.paymentName,
        adminFee: selectedMethod.adminFee.toString(),
        totalAmount: totalAmount.toString(),
        vaNumber: paymentDialogData.vaNumber || '',
      });
      router.push(`/result?${params.toString()}`);
    }
  };

  const isConfirmButtonDisabled = !selectedPaymentId || !selectedPackageId || !!phoneError || !phoneNumber.trim() || paymentMethods.length === 0;
  const selectedPackage = getSelectedPackage();

  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-black p-4 sm:p-8">
      <main className="flex min-h-screen w-full max-w-6xl flex-col items-center justify-start py-16 px-4 bg-white dark:bg-black sm:px-8">
        <div className="w-full max-w-4xl">
          <h1 className="text-3xl font-semibold mb-8 text-black dark:text-zinc-50">
            Mobile Data Package
          </h1>

          {/* Phone Number Form */}
          <div className="mb-8">
            <label
              htmlFor="phone"
              className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2"
            >
              Phone Number
            </label>
            <input
              id="phone"
              type="tel"
              value={phoneNumber}
              onChange={handlePhoneChange}
              onBlur={handlePhoneBlur}
              className={`
                w-full px-4 py-2 border rounded-lg
                focus:ring-2 focus:ring-blue-500 focus:border-transparent
                bg-white dark:bg-gray-800 text-black dark:text-zinc-50
                ${
                  phoneError
                    ? 'border-red-500 dark:border-red-500'
                    : 'border-gray-300 dark:border-gray-600'
                }
              `}
              placeholder="Enter your phone number"
            />
            {phoneError && (
              <p className="mt-2 text-sm text-red-500 dark:text-red-400">{phoneError}</p>
            )}
            {isLoadingPackages && phoneNumber && !phoneError && (
              <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">
                Loading packages...
              </p>
            )}
          </div>

          {/* Package Selection Section - Only show when packages are loaded */}
          {packages.length > 0 && (
            <div className="mb-8">
            <div className="border border-gray-200 dark:border-gray-800 rounded-lg shadow-sm">
              {/* Header - Clickable */}
              <button
                onClick={() => setIsPackageExpanded(!isPackageExpanded)}
                className="w-full flex items-center justify-between p-4 hover:bg-gray-50 dark:hover:bg-gray-900 transition-colors rounded-t-lg"
              >
                <h2 className="text-xl font-semibold text-black dark:text-zinc-50">
                  Select Package
                </h2>
                {/* Chevron Icon */}
                <svg
                  className={`w-5 h-5 text-gray-600 dark:text-gray-400 transition-transform duration-200 ${
                    isPackageExpanded ? 'transform rotate-180' : ''
                  }`}
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M19 9l-7 7-7-7"
                  />
                </svg>
              </button>

              {/* Expandable Content */}
              {isPackageExpanded && (
                <div className="p-4 border-t border-gray-200 dark:border-gray-800">
                  {/* Grid View - Max 3 columns */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                    {packages.map((pkg) => (
                      <button
                        key={pkg.id}
                        onClick={() => handlePackageSelection(pkg.id)}
                        className={`
                          relative p-4 rounded-lg border-2 transition-all duration-200
                          text-left hover:shadow-md
                          ${
                            selectedPackageId === pkg.id
                              ? 'border-blue-500 dark:border-blue-400 bg-blue-50 dark:bg-blue-900/20 shadow-md'
                              : 'border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 hover:border-gray-300 dark:hover:border-gray-600'
                          }
                        `}
                      >
                        {/* Logo */}
                        <div className="text-4xl mb-3">
                          {pkg.packageLogo}
                        </div>
                        
                        {/* Package Name */}
                        <h3 className="text-lg font-semibold text-black dark:text-zinc-50 mb-2">
                          {pkg.packageName}
                        </h3>
                        
                        {/* Package Details */}
                        <div className="space-y-1 mb-2">
                          <p className="text-sm text-gray-600 dark:text-gray-400">
                            Size: <span className="font-medium text-black dark:text-zinc-50">{pkg.packageSize}</span>
                          </p>
                          <p className="text-sm text-gray-600 dark:text-gray-400">
                            Valid: <span className="font-medium text-black dark:text-zinc-50">{pkg.packageExpiredDate}</span>
                          </p>
                        </div>
                        
                        {/* Price */}
                        <p className="text-lg font-bold text-blue-600 dark:text-blue-400">
                          {formatCurrency(pkg.packagePrice)}
                        </p>

                        {/* Selected Indicator */}
                        {selectedPackageId === pkg.id && (
                          <div className="absolute top-2 right-2">
                            <div className="w-5 h-5 bg-blue-500 dark:bg-blue-400 rounded-full flex items-center justify-center">
                              <svg
                                className="w-3 h-3 text-white"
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
                        )}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
          )}

          {/* Payment Methods Section - Only show when package is selected */}
          {selectedPackageId && phoneNumber && !phoneError && (
            <div className="mb-8">
              {isLoadingMethods ? (
                <div className="border border-gray-200 dark:border-gray-800 rounded-lg shadow-sm p-8 text-center">
                  <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-500 mx-auto mb-4"></div>
                  <p className="text-gray-600 dark:text-gray-400">Loading payment methods...</p>
                </div>
              ) : paymentMethods.length > 0 ? (
                <div className="border border-gray-200 dark:border-gray-800 rounded-lg shadow-sm">
                  {/* Header - Clickable */}
                  <button
                    onClick={() => setIsPaymentExpanded(!isPaymentExpanded)}
                    className="w-full flex items-center justify-between p-4 hover:bg-gray-50 dark:hover:bg-gray-900 transition-colors rounded-t-lg"
                  >
                    <h2 className="text-xl font-semibold text-black dark:text-zinc-50">
                      Select Payment Method
                    </h2>
                    {/* Chevron Icon */}
                    <svg
                      className={`w-5 h-5 text-gray-600 dark:text-gray-400 transition-transform duration-200 ${
                        isPaymentExpanded ? 'transform rotate-180' : ''
                      }`}
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M19 9l-7 7-7-7"
                      />
                    </svg>
                  </button>

                  {/* Expandable Content */}
                  {isPaymentExpanded && (
                    <div className="p-4 border-t border-gray-200 dark:border-gray-800">
                      {/* Grid View - Max 3 columns */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                        {paymentMethods.map((method) => {
                          const totalAmount = getTotalAmount(method.adminFee);
                          return (
                            <button
                              key={method.id}
                              onClick={() => setSelectedPaymentId(
                                selectedPaymentId === method.id ? null : method.id
                              )}
                              className={`
                                relative p-4 rounded-lg border-2 transition-all duration-200
                                text-left hover:shadow-md
                                ${
                                  selectedPaymentId === method.id
                                    ? 'border-blue-500 dark:border-blue-400 bg-blue-50 dark:bg-blue-900/20 shadow-md'
                                    : 'border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 hover:border-gray-300 dark:hover:border-gray-600'
                                }
                              `}
                            >
                              {/* Logo */}
                              <div className="text-4xl mb-3">
                                {method.paymentNameLogo}
                              </div>
                              
                              {/* Payment Name */}
                              <h3 className="text-lg font-semibold text-black dark:text-zinc-50 mb-2">
                                {method.paymentName}
                              </h3>
                              
                              {/* Price Breakdown */}
                              <div className="space-y-1 mb-2">
                                {selectedPackage && (
                                  <>
                                    <p className="text-xs text-gray-500 dark:text-gray-400">
                                      Package: {formatCurrency(selectedPackage.packagePrice)}
                                    </p>
                                    {method.adminFee > 0 && (
                                      <p className="text-xs text-gray-500 dark:text-gray-400">
                                        Admin: {formatCurrency(method.adminFee)}
                                      </p>
                                    )}
                                  </>
                                )}
                              </div>
                              
                              {/* Total Amount */}
                              <p className="text-lg font-bold text-blue-600 dark:text-blue-400">
                                {formatCurrency(totalAmount)}
                              </p>

                              {/* Selected Indicator */}
                              {selectedPaymentId === method.id && (
                                <div className="absolute top-2 right-2">
                                  <div className="w-5 h-5 bg-blue-500 dark:bg-blue-400 rounded-full flex items-center justify-center">
                                    <svg
                                      className="w-3 h-3 text-white"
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
                              )}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  )}
                </div>
              ) : null}
            </div>
          )}

          {/* Confirm Payment Button */}
          <button
            onClick={handleConfirmPayment}
            disabled={isConfirmButtonDisabled}
            className={`
              w-full py-3 px-6 rounded-lg font-semibold text-white transition-colors
              ${
                isConfirmButtonDisabled
                  ? 'bg-gray-400 dark:bg-gray-600 cursor-not-allowed'
                  : 'bg-blue-500 hover:bg-blue-600 dark:bg-blue-600 dark:hover:bg-blue-700'
              }
            `}
          >
            Confirm Payment
          </button>
        </div>
      </main>

      {/* Payment Dialog */}
      {showPaymentDialog && paymentDialogData && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-xl max-w-md w-full p-6 max-h-[90vh] overflow-y-auto">
            <h2 className="text-2xl font-bold mb-4 text-black dark:text-zinc-50">
              Payment Details
            </h2>
            
            <div className="space-y-4 mb-6">
              <div>
                <p className="text-sm text-gray-600 dark:text-gray-400">Phone Number</p>
                <p className="text-lg font-semibold text-black dark:text-zinc-50">
                  {paymentDialogData.phoneNumber}
                </p>
              </div>

              <div>
                <p className="text-sm text-gray-600 dark:text-gray-400">Package</p>
                <p className="text-lg font-semibold text-black dark:text-zinc-50">
                  {paymentDialogData.package.packageName}
                </p>
                <p className="text-sm text-gray-500 dark:text-gray-400">
                  {paymentDialogData.package.packageSize} - Valid for {paymentDialogData.package.packageExpiredDate}
                </p>
              </div>
              
              <div>
                <p className="text-sm text-gray-600 dark:text-gray-400">Payment Method</p>
                <p className="text-lg font-semibold text-black dark:text-zinc-50">
                  {paymentDialogData.paymentMethod.paymentName}
                </p>
              </div>

              <div className="bg-gray-50 dark:bg-gray-700 p-4 rounded-lg space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600 dark:text-gray-400">Package Price</span>
                  <span className="text-black dark:text-zinc-50 font-medium">
                    {formatCurrency(paymentDialogData.package.packagePrice)}
                  </span>
                </div>
                {paymentDialogData.paymentMethod.adminFee > 0 && (
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600 dark:text-gray-400">Admin Fee</span>
                    <span className="text-black dark:text-zinc-50 font-medium">
                      {formatCurrency(paymentDialogData.paymentMethod.adminFee)}
                    </span>
                  </div>
                )}
                <div className="flex justify-between text-lg font-bold pt-2 border-t border-gray-300 dark:border-gray-600">
                  <span className="text-black dark:text-zinc-50">Total Amount</span>
                  <span className="text-blue-600 dark:text-blue-400">
                    {formatCurrency(paymentDialogData.totalAmount)}
                  </span>
                </div>
              </div>

              {paymentDialogData.vaNumber && (
                <div>
                  <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">Virtual Account Number</p>
                  <div className="bg-gray-100 dark:bg-gray-700 p-3 rounded-lg">
                    <p className="text-xl font-mono font-bold text-black dark:text-zinc-50 text-center">
                      {paymentDialogData.vaNumber}
                    </p>
                  </div>
                </div>
              )}

              {paymentDialogData.qrCode && (
                <div>
                  <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">QR Code</p>
                  <div className="bg-gray-100 dark:bg-gray-700 p-4 rounded-lg flex justify-center items-center h-48">
                    <div className="text-center">
                      <div className="w-40 h-40 bg-white dark:bg-gray-600 rounded-lg flex items-center justify-center mb-2 border-2 border-dashed border-gray-300 dark:border-gray-500">
                        <span className="text-4xl">📱</span>
                      </div>
                      <p className="text-xs text-gray-500 dark:text-gray-400">Scan QR Code</p>
                    </div>
                  </div>
                </div>
              )}
            </div>

            <div className="flex gap-4">
              <button
                onClick={() => setShowPaymentDialog(false)}
                disabled={isProcessingPayment}
                className="flex-1 py-2 px-4 border border-gray-300 dark:border-gray-600 rounded-lg text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Cancel
              </button>
              <button
                onClick={handleProcessPayment}
                disabled={isProcessingPayment}
                className="flex-1 py-2 px-4 bg-blue-500 hover:bg-blue-600 text-white rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isProcessingPayment ? 'Processing...' : 'Pay Now'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}