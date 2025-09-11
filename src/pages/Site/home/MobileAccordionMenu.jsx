import React, { useState } from 'react';
// مسیر ایمیج‌ها را متناسب با ساختار پروژه خود تنظیم کنید
import logo from "/src/assets/img/logo.svg";
import closecircle from "/src/assets/img/icon/close-circle.svg";

function MobileAccordionMenu({ isOpen, onClose }) {
  const [openAccordion, setOpenAccordion] = useState(null);

  // داده‌های منو. می‌توانید لینک‌های واقعی را اینجا قرار دهید
  const accordionData = [
    { title: 'Home', content: 'رفتن به صفحه اصلی' },
    { title: 'Products', content: 'مشاهده لیست محصولات' },
    { title: 'Blog', content: 'خواندن آخرین مقالات وبلاگ' },
    { title: 'FAQ', content: 'پاسخ به سوالات متداول' },
    { title: 'Contact Us', content: 'ارتباط با تیم پشتیبانی' }
  ];

  const handleAccordionClick = (index) => {
    setOpenAccordion(openAccordion === index ? null : index);
  };

  // اگر منو باز نباشد، هیچ چیزی رندر نمی‌شود
  if (!isOpen) {
    return null;
  }

  // استایل‌ها برای خوانایی بهتر به صورت یک آبجکت تعریف شده‌اند
  // پیشنهاد می‌شود این استایل‌ها را به فایل CSS منتقل کنید
  const styles = {
    overlay: {
      position: 'fixed',
      top: 0,
      left: 0,
      width: '100%',
      height: '100%',
      backgroundColor: 'rgba(0, 0, 0, 0.5)',
      zIndex: 1050, // z-index بالا برای قرار گرفتن روی همه چیز
    },
    menuContainer: {
      width: '80%',
      maxWidth: '350px',
      height: '100%',
      backgroundColor: 'white',
      boxShadow: '2px 0 5px rgba(0,0,0,0.5)',
      padding: '20px',
      // انیمیشن ورود از سمت چپ. کد @keyframes را باید به فایل CSS خود اضافه کنید
      animation: 'slideInFromLeft 0.3s forwards'
    },
    header: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      borderBottom: '1px solid #eee',
      paddingBottom: '15px',
      marginBottom: '20px'
    },
    closeButton: {
      background: 'none',
      border: 'none',
      cursor: 'pointer'
    },
    accordionItem: {
      marginBottom: '10px',
      border: '1px solid #ddd',
      borderRadius: '8px',
      overflow: 'hidden'
    },
    accordionHeader: {
      backgroundColor: '#f9f9f9',
      padding: '15px',
      cursor: 'pointer',
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      fontWeight: 'bold',
      userSelect: 'none'
    },
    accordionContent: {
      padding: '15px',
      borderTop: '1px solid #ddd',
      backgroundColor: 'white'
    }
  };


  return (
    <div style={styles.overlay} onClick={onClose}>
      {/* با کلیک روی محتوای منو، از بسته شدن آن جلوگیری می‌شود */}
      <div style={styles.menuContainer} onClick={(e) => e.stopPropagation()}>
        <div style={styles.header}>
          <img src={logo} alt="logo" style={{ width: '56px' }} />
          <button onClick={onClose} style={styles.closeButton}>
            <img src={closecircle} alt="close" style={{ width: '28px' }} />
          </button>
        </div>
        <div style={{ marginTop: '30px' }}>
          {accordionData.map((item, index) => (
            <div key={index} style={styles.accordionItem}>
              <div
                onClick={() => handleAccordionClick(index)}
                style={styles.accordionHeader}
              >
                {item.title}
                <span style={{
                  transform: openAccordion === index ? 'rotate(180deg)' : 'rotate(0deg)',
                  transition: 'transform 0.3s ease',
                  display: 'inline-block'
                }}>
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="6 9 12 15 18 9"></polyline>
                  </svg>
                </span>
              </div>
              {openAccordion === index && (
                <div style={styles.accordionContent}>
                  {item.content}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default MobileAccordionMenu;