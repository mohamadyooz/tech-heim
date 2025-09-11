/* eslint-disable react/prop-types */
import React, { useState, useEffect, useRef } from 'react';
import "/src/assets/css/ProductCarousel.css"; // فایل CSS مربوط به کروسل
import axios from 'axios'; // برای فراخوانی API
import ErrorMessage from '../pages/Site/home/ErrorMessage'; // کامپوننت نمایش خطا

const ProductCarousel = () => {
    // State ها برای مدیریت داده های محصولات و وضعیت بارگذاری
    const [products, setProducts] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [currentIndex ] = useState(0); // برای ناوبری کروسل، اگرچه در drag مستقیم استفاده نمی شود
    const visibleCards = 9; // تعداد کارت های قابل مشاهده در کروسل

    // State های جدید برای مدیریت قابلیت کشیدن (Drag)
    const [isDragging, setIsDragging] = useState(false);
    const [startX, setStartX] = useState(0);
    const [scrollLeft, setScrollLeft] = useState(0);
    const carouselRef = useRef(null); // رفرنس به عنصر DOM کانتینر کارت ها

    // useEffect برای دریافت داده ها از API
    useEffect(() => {
        const fetchData = async () => {
            setLoading(true);
            setError(null);
            try {
                const result = await axios('http://localhost:3001/products'); // فراخوانی API محصولات
                setProducts(result.data);
            } catch (error) {
                setError(error);
            } finally {
                setLoading(false);
            }
        };
        fetchData();
    }, []); // آرایه وابستگی خالی، به این معنی که این effect فقط یک بار در زمان mount اجرا می شود

    // تابعی برای تعیین محصولات قابل مشاهده (برای منطق چرخشی)
    const getVisibleProducts = () => {
        if (!products) return [];
        const startIndex = currentIndex;
        const visibleProductIndices = [];
        for (let i = 0; i < visibleCards; i++) {
            visibleProductIndices.push((startIndex + i) % products.length);
        }
        return visibleProductIndices.map(index => products[index]);
    };

    const visibleProducts = getVisibleProducts();

    // --- Event Handler های Mouse برای Drag ---
    const handleMouseDown = (e) => {
        setIsDragging(true);
        setStartX(e.pageX); // ذخیره موقعیت اولیه ماوس
        setScrollLeft(carouselRef.current.scrollLeft); // ذخیره موقعیت اسکرول فعلی کانتینر
        // اضافه کردن کلاس برای غیرفعال کردن انتخاب متن در حین کشیدن
        if (carouselRef.current) {
            carouselRef.current.style.cursor = 'grabbing';
            carouselRef.current.style.userSelect = 'none';
        }
    };

    const handleMouseMove = (e) => {
        if (!isDragging) return; // اگر در حال کشیدن نیستیم، کاری نکن
        e.preventDefault(); // جلوگیری از انتخاب متن یا عملکردهای پیش فرض مرورگر
        const x = e.pageX; // موقعیت فعلی ماوس
        const walk = (x - startX) * 1.5; // محاسبه میزان جابجایی (ضربدر 1.5 برای سرعت بیشتر)
        if (carouselRef.current) {
            carouselRef.current.scrollLeft = scrollLeft - walk; // اعمال اسکرول
        }
    };

    const handleMouseUp = () => {
        setIsDragging(false); // پایان کشیدن
        // بازگرداندن استایل های اولیه
        if (carouselRef.current) {
            carouselRef.current.style.cursor = 'grab';
            carouselRef.current.style.userSelect = 'auto';
        }
    };

    const handleMouseLeave = () => {
        setIsDragging(false); // اگر ماوس از کانتینر خارج شد، کشیدن را متوقف کن
        // بازگرداندن استایل های اولیه
        if (carouselRef.current) {
            carouselRef.current.style.cursor = 'grab';
            carouselRef.current.style.userSelect = 'auto';
        }
    };
    // --- پایان Event Handler های Mouse برای Drag ---


    // رندرینگ شرطی بر اساس وضعیت بارگذاری و خطا
    if (loading) {
        return <p>در حال بارگذاری محصولات...</p>;
    }

    if (error) {
        return <div><ErrorMessage /><p>خطا در بارگذاری محصولات: {error.message}</p></div>;
    }

    if (!products || products.length === 0) {
        return <p>محصولی یافت نشد.</p>;
    }

    return (
        <div className="product-carousel-container">
            <div className="carousel-title">
                <p>Products On Sale</p>
                <p className='pragraph-carousel-title'>Shop Now !</p>
                <button className="shop-now-button" disabled={loading}>view all &gt;</button>
            </div>
            <div
                className="carousel-cards-container"
                ref={carouselRef} // اتصال رفرنس به کانتینر کارت ها
                // اضافه کردن Event Listener ها برای قابلیت Drag
                onMouseDown={handleMouseDown}
                onMouseMove={handleMouseMove}
                onMouseUp={handleMouseUp}
                onMouseLeave={handleMouseLeave}
            >
                {/* map کردن روی محصولات قابل مشاهده و رندر ProductCard برای هر کدام */}
                {visibleProducts.map((product, index) => (
                    <ProductCard
                        key={product.id ? product.id : `product-${index}`} // استفاده از id محصول به عنوان key
                        product={product}
                        isActive={index === 1} // این prop فعلاً در ProductCard استفاده نشده است
                    />
                ))}
            </div>
        </div>
    );
};

// ProductCard.js (این بخش در همان فایل ProductCarousel.js قرار دارد)
// نیازی به import های جداگانه در اینجا نیست اگر در یک فایل باشند
const ProductCard = ({ product }) => {
    // State برای تشخیص موبایل بودن صفحه (تغییرات جدید)
    const [isMobile, setIsMobile] = useState(window.innerWidth < 768);

    // useEffect برای به‌روزرسانی isMobile هنگام تغییر اندازه پنجره (تغییرات جدید)
    useEffect(() => {
        const handleResize = () => {
            setIsMobile(window.innerWidth < 768);
        };
        window.addEventListener('resize', handleResize);
        return () => {
            window.removeEventListener('resize', handleResize);
        };
    }, []); // یک بار در mount و unmount اجرا می شود

    // State برای نگهداری تعداد تقریبی کاراکترهای مجاز (تغییرات جدید)
    const [estimatedCharsPerTwoLines, setEstimatedCharsPerTwoLines] = useState(
        isMobile ? 10 : 30 // مقدار اولیه: اگر موبایل است 10، در غیر این صورت 30
    );

    // useEffect برای به‌روزرسانی estimatedCharsPerTwoLines هنگام تغییر isMobile (تغییرات جدید)
    useEffect(() => {
        setEstimatedCharsPerTwoLines(isMobile ? 10 : 30);
    }, [isMobile]); // این effect فقط زمانی اجرا می شود که isMobile تغییر کند

    // State برای نگهداری نام محصول پس از برش (تغییرات)
    const [truncatedName, setTruncatedName] = useState(product.name);
    const nameRef = useRef(null); // رفرنس به h3 برای برش متن (اگر از رویکرد اندازه گیری استفاده شود)

    // useEffect برای برش متن (تغییرات)
    useEffect(() => {
        const truncateText = () => {
            if (!product.name) return;

            // منطق برش بر اساس مقدار estimatedCharsPerTwoLines که پویا است
            if (product.name.length > estimatedCharsPerTwoLines) {
                const shortened = product.name.substring(0, estimatedCharsPerTwoLines) + '...';
                setTruncatedName(shortened);
            } else {
                setTruncatedName(product.name);
            }
        };
        truncateText();
    }, [product.name, estimatedCharsPerTwoLines]); // وابستگی ها: نام محصول و تعداد تقریبی کاراکتر مجاز

    // State برای مدیریت وضعیت hover کارت (تغییرات)
    const [isHovering, setIsHovering] = useState(false);

    // Event Handler ها برای hover
    const handleMouseEnter = () => {
        setIsHovering(true);
    };

    const handleMouseLeave = () => {
        setIsHovering(false);
    };

    return (
        <>
        {/* کارت محصول برای حالت دسکتاپ/بزرگتر */}
        <div
            className={`product-card desktop-only ${isHovering ? 'active' : ''}`}
            style={{ width: '200px', }} // عرض ثابت برای دسکتاپ
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
        >
             {product.discount && <span className="discount-badge" >{product.discount}</span>}
            <img src={product.image} alt={product.name} className="product-image"
                style={{ width: '100%',zIndex:'1' , }}/>
            <h3 className="product-name" ref={nameRef}>
                {truncatedName}
            </h3>
            <p className="product-price" style={{float:'right'}}>{product.price}</p>
            <p className="product-price" style={{float:'left'}}><del>{product.saleprice}</del></p>
        </div>

        {/* کارت محصول برای حالت موبایل/کوچکتر */}
        <div
            className={`product-card mobile-only ${isHovering ? 'active' : ''}`}
            style={{ width: '100px', }} // عرض ثابت برای موبایل (این عرض را می‌توانید در CSS کنترل کنید)
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
        >
             {product.discount && <span className="discount-badge" >{product.discount}</span>}
            <img src={product.image} alt={product.name} className="product-image"
                style={{ width: '100%',zIndex:'1' , }}/>
            <h3 className="product-name" ref={nameRef}>
                {truncatedName}
            </h3>
            <p className="product-price" style={{float:'right'}}>{product.price}</p>
            <p className="product-price" style={{float:'left'}}><del>{product.saleprice}</del></p>
        </div>
        </>
    );
};

export default ProductCarousel;