import React, { useState } from 'react';
import { FiPlus, FiMinus, FiPackage, FiTruck, FiCreditCard, FiRefreshCw } from 'react-icons/fi';

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState(null);

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  const faqCategories = [
    {
      category: "Orders & Payment",
      icon: <FiCreditCard className="w-6 h-6" />,
      questions: [
        {
          question: "How can I place an order?",
          answer: "To place an order, simply browse our products, select your desired items, choose your size and color, and click 'Add to Cart'. Once you're ready, proceed to checkout, fill in your shipping details, and complete the payment. You'll receive an order confirmation email shortly after."
        },
        {
          question: "What payment methods do you accept?",
          answer: "We accept all major credit cards (Visa, Mastercard, American Express), debit cards, PayPal, Apple Pay, and Google Pay. All payments are processed securely through our encrypted payment gateway."
        },
        {
          question: "Can I modify or cancel my order?",
          answer: "You can modify or cancel your order within 1 hour of placing it. After that, the order goes into processing and cannot be changed. Please contact our customer service immediately if you need to make changes."
        },
        {
          question: "Do you offer gift cards?",
          answer: "Yes! We offer digital gift cards in various denominations ($25, $50, $100, $200). They can be purchased on our website and will be delivered via email instantly."
        }
      ]
    },
    {
      category: "Shipping & Delivery",
      icon: <FiTruck className="w-6 h-6" />,
      questions: [
        {
          question: "How long does shipping take?",
          answer: "Standard shipping takes 5-7 business days. Express shipping (2-3 business days) and Next Day delivery options are also available at checkout. International shipping times vary by destination, typically 10-15 business days."
        },
        {
          question: "What are the shipping costs?",
          answer: "We offer FREE standard shipping on orders over $100. For orders under $100, standard shipping is $5.99, express shipping is $12.99, and next-day delivery is $24.99. International shipping costs are calculated at checkout based on destination."
        },
        {
          question: "Do you ship internationally?",
          answer: "Yes! We ship to over 50 countries worldwide. International shipping costs and delivery times vary by location. Custom duties and taxes may apply depending on your country's regulations."
        },
        {
          question: "How can I track my order?",
          answer: "Once your order ships, you'll receive a tracking number via email. You can use this number to track your package on our website or directly on the carrier's website. You can also track your order by logging into your account."
        }
      ]
    },
    {
      category: "Returns & Exchanges",
      icon: <FiRefreshCw className="w-6 h-6" />,
      questions: [
        {
          question: "What is your return policy?",
          answer: "We offer a 30-day return policy for all unworn, unwashed items with original tags attached. Items must be in original condition with all packaging. Return shipping is free for exchanges, and $5.99 for refunds (deducted from your refund)."
        },
        {
          question: "How do I initiate a return?",
          answer: "To start a return, log into your account, go to 'Order History', select the order, and click 'Return Items'. Choose the items you want to return, select a reason, and print the prepaid return label. Drop off your package at any carrier location."
        },
        {
          question: "When will I receive my refund?",
          answer: "Once we receive and inspect your return, refunds are processed within 5-7 business days. The refund will be credited to your original payment method. Please allow an additional 5-10 business days for the refund to appear on your statement."
        },
        {
          question: "Can I exchange an item?",
          answer: "Yes! Exchanges are free and easy. Follow the return process and select 'Exchange' instead of 'Refund'. Choose your new size/color, and we'll ship it to you immediately. The exchange item ships as soon as we receive your return."
        }
      ]
    },
    {
      category: "Products & Sizing",
      icon: <FiPackage className="w-6 h-6" />,
      questions: [
        {
          question: "How do I find my correct size?",
          answer: "We provide a detailed size guide for each product category. You can find it on every product page by clicking the 'Size Guide' link. We recommend measuring yourself and comparing to our charts for the best fit. If you're between sizes, we suggest sizing up."
        },
        {
          question: "Are your products true to size?",
          answer: "Yes, our products generally fit true to size. However, fit can vary by style and brand. We include fit notes on each product page (e.g., 'runs small', 'relaxed fit'). Customer reviews also often mention sizing to help you decide."
        },
        {
          question: "How do I care for my items?",
          answer: "Care instructions are provided on the product page and on the care label sewn into each garment. Generally, we recommend washing in cold water, gentle cycle, and air drying or tumble dry low. Avoid bleach and harsh detergents to maintain quality."
        },
        {
          question: "Do you restock sold-out items?",
          answer: "Popular items are often restocked! You can click 'Notify Me' on sold-out product pages to receive an email alert when the item is back in stock. Restocking typically takes 2-4 weeks depending on the item."
        }
      ]
    },
    {
      category: "Account & Security",
      icon: <FiPackage className="w-6 h-6" />,
      questions: [
        {
          question: "Do I need an account to shop?",
          answer: "No, you can checkout as a guest. However, creating an account allows you to track orders, save addresses, view order history, save items to your wishlist, and enjoy faster checkout for future purchases."
        },
        {
          question: "Is my personal information secure?",
          answer: "Absolutely! We use industry-standard SSL encryption to protect your personal and payment information. We never store your credit card details, and we never share your information with third parties without your consent."
        },
        {
          question: "How do I reset my password?",
          answer: "Click 'Forgot Password' on the login page, enter your email address, and we'll send you a password reset link. Follow the link to create a new password. If you don't receive the email, check your spam folder or contact customer service."
        },
        {
          question: "Can I change my account information?",
          answer: "Yes! Log into your account and go to 'Account Settings' to update your email, password, shipping addresses, and communication preferences. Changes are saved instantly."
        }
      ]
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-gray-50 to-gray-100 py-20 md:py-28">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold text-gray-900 mb-6">
              Frequently Asked Questions
            </h1>
            <p className="text-xl md:text-2xl text-gray-600">
              Find answers to common questions about orders, shipping, returns, and more
            </p>
          </div>
        </div>
      </section>

      {/* Search Bar */}
      <section className="py-8 border-b">
        <div className="container-custom">
          <div className="max-w-2xl mx-auto">
            <input
              type="text"
              placeholder="Search for answers..."
              className="w-full px-6 py-4 border-2 border-gray-200 rounded-full focus:outline-none focus:border-accent transition-colors"
            />
          </div>
        </div>
      </section>

      {/* FAQ Categories */}
      <section className="py-16 md:py-20">
        <div className="container-custom">
          <div className="space-y-12">
            {faqCategories.map((category, catIndex) => (
              <div key={catIndex}>
                <div className="flex items-center space-x-3 mb-6">
                  <div className="text-accent">{category.icon}</div>
                  <h2 className="text-2xl md:text-3xl font-heading font-bold text-gray-900">
                    {category.category}
                  </h2>
                </div>
                
                <div className="space-y-4">
                  {category.questions.map((faq, index) => {
                    const faqIndex = `${catIndex}-${index}`;
                    const isOpen = openIndex === faqIndex;
                    
                    return (
                      <div
                        key={index}
                        className="border-2 border-gray-100 rounded-xl overflow-hidden hover:border-accent transition-colors"
                      >
                        <button
                          onClick={() => toggleFAQ(faqIndex)}
                          className="w-full px-6 py-5 flex items-center justify-between text-left hover:bg-gray-50 transition-colors"
                        >
                          <span className="font-semibold text-gray-900 pr-8">
                            {faq.question}
                          </span>
                          <div className="flex-shrink-0 text-accent">
                            {isOpen ? (
                              <FiMinus className="w-5 h-5" />
                            ) : (
                              <FiPlus className="w-5 h-5" />
                            )}
                          </div>
                        </button>
                        
                        {isOpen && (
                          <div className="px-6 pb-5 pt-2 text-gray-600 leading-relaxed border-t border-gray-100">
                            {faq.answer}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Still Have Questions */}
      <section className="py-16 md:py-20 bg-gray-50">
        <div className="container-custom">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-heading font-bold text-gray-900 mb-6">
              Still Have Questions?
            </h2>
            <p className="text-lg text-gray-600 mb-8">
              Can't find the answer you're looking for? Our customer service team is here to help!
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a href="/contact" className="btn-primary">
                Contact Us
              </a>
              <a href="mailto:support@elegance.com" className="btn-secondary">
                Email Support
              </a>
            </div>
            
            <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="text-center">
                <div className="text-accent text-2xl font-bold mb-2">24/7</div>
                <div className="text-gray-600">Customer Support</div>
              </div>
              <div className="text-center">
                <div className="text-accent text-2xl font-bold mb-2">&lt; 2hrs</div>
                <div className="text-gray-600">Average Response Time</div>
              </div>
              <div className="text-center">
                <div className="text-accent text-2xl font-bold mb-2">98%</div>
                <div className="text-gray-600">Customer Satisfaction</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Quick Links */}
      <section className="py-16 md:py-20">
        <div className="container-custom">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-heading font-bold text-gray-900 mb-4">
              Quick Links
            </h2>
            <p className="text-gray-600">
              Additional resources to help you shop with confidence
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <a href="/shipping-info" className="block p-6 bg-white border-2 border-gray-100 rounded-xl hover:border-accent transition-colors text-center">
              <FiTruck className="w-8 h-8 text-accent mx-auto mb-3" />
              <h3 className="font-semibold text-gray-900 mb-2">Shipping Info</h3>
              <p className="text-sm text-gray-600">Delivery times & costs</p>
            </a>
            <a href="/size-guide" className="block p-6 bg-white border-2 border-gray-100 rounded-xl hover:border-accent transition-colors text-center">
              <FiPackage className="w-8 h-8 text-accent mx-auto mb-3" />
              <h3 className="font-semibold text-gray-900 mb-2">Size Guide</h3>
              <p className="text-sm text-gray-600">Find your perfect fit</p>
            </a>
            <a href="/returns" className="block p-6 bg-white border-2 border-gray-100 rounded-xl hover:border-accent transition-colors text-center">
              <FiRefreshCw className="w-8 h-8 text-accent mx-auto mb-3" />
              <h3 className="font-semibold text-gray-900 mb-2">Returns</h3>
              <p className="text-sm text-gray-600">Easy 30-day returns</p>
            </a>
            <a href="/payment" className="block p-6 bg-white border-2 border-gray-100 rounded-xl hover:border-accent transition-colors text-center">
              <FiCreditCard className="w-8 h-8 text-accent mx-auto mb-3" />
              <h3 className="font-semibold text-gray-900 mb-2">Payment Options</h3>
              <p className="text-sm text-gray-600">Secure payment methods</p>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default FAQ;
