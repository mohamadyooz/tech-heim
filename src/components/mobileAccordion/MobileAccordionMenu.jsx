import React, { useState, useEffect } from 'react';
import PropTypes from 'prop-types';
// مسیر ایمیج‌ها را متناسب با ساختار پروژه خود تنظیم کنید
import logo from "/src/assets/img/logo.svg";
import closecircle from "/src/assets/img/icon/close-circle.svg";
// explicit imports for images in this folder
import cameraIcon from './image/camera.svg';
import dataIcon from './image/data.svg';
import devicesIcon from './image/devices.svg';
import gameIcon from './image/game.svg';
import headphoneIcon from './image/headphone.svg';
import mobileIcon from './image/mobile.svg';
import monitorIcon from './image/monitor.svg';
import tabletIcon from './image/Tablet.svg';
import watchIcon from './image/watch.svg';

const images = {
  cameraIcon,
  dataIcon,
  devicesIcon,
  gameIcon,
  headphoneIcon,
  mobileIcon,
  monitorIcon,
  tabletIcon,
  watchIcon,
};

function MobileAccordionMenu({ isOpen, onClose }) {
  const [openAccordion, setOpenAccordion] = useState(null);
 // داده‌های منو. می‌توانید لینک‌های واقعی را اینجا قرار دهید
  const accordionData = [
    {
      title: 'Products',
      mobile: 'Mobile Phones',
      laptop: 'Laptops & Computers ',
      tablet: 'Tablets & E-reader',
      wearables: 'Wearables',
      audio: 'Audio ',
      camera: 'Cameras',
      gaming: 'Gaming ',
      network: 'Networking',
      accessories: 'Accessories'
    }
  ];
  const List = [
    { title: 'Blog' },
    { title: 'FAQ' },
    { title: 'Contact Us' }
  ];

  const handleAccordionClick = (index, event) => {
    setOpenAccordion(openAccordion === index ? null : index);
    openAccordion == null ? event.target.style.color = "#0C68F4" : event.target.style.color = "";
    console.log(openAccordion)
  };

  // close on Escape
  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, onClose]); ``

  // prevent body scroll when menu is open; restore on close/unmount
  useEffect(() => {
    if (!isOpen) return;
    const originalOverflow = document.body.style.overflow;
    const originalPaddingRight = document.body.style.paddingRight;
    // lock scroll
    document.body.style.overflow = 'hidden';
    // Optional: avoid layout shift when scrollbar disappears
    const scrollBarWidth = window.innerWidth - document.documentElement.clientWidth;
    if (scrollBarWidth > 0) {
      document.body.style.paddingRight = `${scrollBarWidth}px`;
    }
    return () => {
      document.body.style.overflow = originalOverflow || '';
      document.body.style.paddingRight = originalPaddingRight || '';
    };
  }, [isOpen]);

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
      maxWidth: '250px',
      height: '100vh',
      backgroundColor: 'white',
      boxShadow: '2px 0 5px rgba(0,0,0,0.5)',
      padding: '20px',
      display: 'flex',
      flexDirection: 'column',
      // make panel scrollable internally
      overflowY: 'auto',
      WebkitOverflowScrolling: 'touch',
      // انیمیشن ورود از سمت چپ. کد @keyframes را باید به فایل CSS خود اضافه کنید
      animation: 'slideInFromLeft 0.3s forwards'
    },
    header: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      flex: '0 0 auto'
    },
    closeButton: {
      background: 'none',
      border: 'none',
      cursor: 'pointer'
    },
    accordionItem: {
      overflow: 'hidden'
    },
    accordionHeader: {
      border: 'none',
      backgroundColor: '#f9f9f9',
      cursor: 'pointer',
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      userSelect: 'none',
      fontSize: '17px'

    },
    accordionContent: {
      paddingLeft: '10px',
      backgroundColor: 'white',
      width: '120%',
      // allow accordion content to grow inside scrollable panel
      boxSizing: 'border-box',
      fontSize: '13px'
    }
  };


  return (
    <div style={styles.overlay} onClick={onClose}>
      {/* با کلیک روی محتوای منو، از بسته شدن آن جلوگیری می‌شود */}
      <div
        style={styles.menuContainer}
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-label="Mobile menu"
      >
        <div style={styles.header}>
          <img src={logo} alt="logo" style={{ width: '56px' }} />
          <button onClick={onClose} style={styles.closeButton}>
            <img src={closecircle} alt="close" style={{ width: '28px' }} />
          </button>
        </div>
        <div style={{ marginTop: '30px' }}>
          {accordionData.map((item, index) => {
            // Build sub-items with associated icons
            const subItems = [
              { key: 'mobile', label: item.mobile, icon: images.mobileIcon },
              { key: 'laptop', label: item.laptop, icon: images.monitorIcon },
              { key: 'tablet', label: item.tablet, icon: images.tabletIcon },
              { key: 'wearables', label: item.wearables, icon: images.watchIcon },
              { key: 'audio', label: item.audio, icon: images.headphoneIcon },
              { key: 'camera', label: item.camera, icon: images.cameraIcon },
              { key: 'gaming', label: item.gaming, icon: images.gameIcon },
              { key: 'network', label: item.network, icon: images.dataIcon },
              { key: 'accessories', label: item.accessories, icon: images.devicesIcon },
            ].filter(Boolean);

            return (
              <div key={index} style={styles.accordionItem}>
                <button
                  type="button"
                  onClick={() => handleAccordionClick(index, event)}
                  style={styles.accordionHeader}
                  aria-expanded={openAccordion === index}
                  aria-controls={`accordion-content-${index}`}
                >
                  {item.title}
                  <span style={{
                    transform: openAccordion === index ? 'rotate(180deg)' : 'rotate(0deg)',
                    transition: 'transform 0.3s ease',
                    display: 'inline-block',
                    marginLeft: '125px'
                  }}>
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <polyline points="6 9 12 15 18 9"></polyline>
                    </svg>
                  </span>
                </button>

                {openAccordion === index && (
                  <div id={`accordion-content-${index}`} style={styles.accordionContent}>
                    <ul style={{ margin: 0, paddingLeft: 0, listStyle: 'none', }}>
                      {subItems.map((s, si) => (
                        <li key={si} style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '8px 0' }}>
                          {s.icon && (
                            <img src={s.icon} alt={`${s.key}-icon`} style={{ width: 20, height: 20, objectFit: 'contain' }} />
                          )}
                          <span>{s.label}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            );
          })}

          <div>
            {List.map((items, idx) => (
              <div key={idx} style={{ zIndex: 1000, padding: '8px 0', }}>
                {items.title}
              </div>
            ))}
          </div>

        </div>

      </div>
    </div>
  );
}

export default MobileAccordionMenu;

MobileAccordionMenu.propTypes = {
  isOpen: PropTypes.bool,
  onClose: PropTypes.func,
};