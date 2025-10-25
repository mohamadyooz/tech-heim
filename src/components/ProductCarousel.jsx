import React, { useState, useEffect, useRef, useMemo } from "react";
import "/src/assets/css/ProductCarousel.css";
import axios from "axios";
import PropTypes from 'prop-types';
import ErrorMessage from "../pages/Site/home/ErrorMessage";

const ProductCarousel = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [isMobile, setIsMobile] = useState(window.innerWidth < 768);
  const carouselRef = useRef(null);

  // 📡 دریافت داده‌ها از API
  useEffect(() => {
    const fetchData = async () => {
      try {
        const { data } = await axios("http://localhost:3001/products");
        setProducts(data);
      } catch (err) {
        setError(err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  // 📱 بررسی اندازه‌ی صفحه
  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 768);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // 🎯 منطق Drag و Swipe مشترک (Mouse + Touch)
  const isDragging = useRef(false);
  const startX = useRef(0);
  const scrollLeft = useRef(0);

  const startDrag = (x) => {
    isDragging.current = true;
    startX.current = x;
    scrollLeft.current = carouselRef.current.scrollLeft;
    carouselRef.current.style.cursor = "grabbing";
    carouselRef.current.style.userSelect = "none";
  };

  const drag = (x) => {
    if (!isDragging.current) return;
    const walk = (x - startX.current) * 1.5; // مقدار حرکت
    carouselRef.current.scrollLeft = scrollLeft.current - walk;
  };

  const stopDrag = () => {
    isDragging.current = false;
    carouselRef.current.style.cursor = "grab";
    carouselRef.current.style.userSelect = "auto";
  };

  // 📦 لیست محصولات قابل نمایش
  const visibleProducts = useMemo(() => products.slice(0, 9), [products]);

  // 🔄 رندرهای شرطی
  if (loading) return <p>در حال بارگذاری محصولات...</p>;
  if (error) return <div><ErrorMessage /><p>خطا در بارگذاری: {error.message}</p></div>;
  if (!products.length) return <p>محصولی یافت نشد.</p>;

  return (
    <div className="product-carousel-container">
      <div className="carousel-title">
        <p>Products On Sale</p>
        <p className="pragraph-carousel-title">Shop Now !</p>
        <button className="shop-now-button" disabled={loading}>
          View all &gt;
        </button>
      </div>

      <div
        className="carousel-cards-container"
        ref={carouselRef}
        // 🎯 رویدادهای ماوس
        onMouseDown={(e) => startDrag(e.pageX)}
        onMouseMove={(e) => drag(e.pageX)}
        onMouseUp={stopDrag}
        onMouseLeave={stopDrag}
        // 📱 رویدادهای لمسی
        onTouchStart={(e) => startDrag(e.touches[0].pageX)}
        onTouchMove={(e) => drag(e.touches[0].pageX)}
        onTouchEnd={stopDrag}
      >
        {visibleProducts.map((product, index) => (
          <ProductCard
            key={product.id || `product-${index}`}
            product={product}
            isMobile={isMobile}
          />
        ))}
      </div>
    </div>
  );
};

// ====================
// 🧩 کامپوننت کارت محصول
// ====================
const ProductCard = ({ product = {}, isMobile = false }) => {
  const [isHovering, setIsHovering] = useState(false);

  // 🔠 کوتاه کردن خودکار نام محصول
  const maxChars = isMobile ? 10 : 30;
  const truncatedName = useMemo(() => {
    if (!product.name) return "";
    return product.name.length > maxChars
      ? product.name.substring(0, maxChars) + "..."
      : product.name;
  }, [product.name, maxChars]);

  return (
    <div
      className={`product-card ${isMobile ? "mobile-only" : "desktop-only"} ${
        isHovering ? "active" : ""
      }`}
      style={{ width: isMobile ? "100px" : "200px" }}
      onMouseEnter={() => setIsHovering(true)}
      onMouseLeave={() => setIsHovering(false)}
    >
      {product.discount && (
        <span className="discount-badge">{product.discount}</span>
      )}

      <img
        src={product.image}
        alt={product.name}
        className="product-image"
        style={{ width: "100%", zIndex: "1" }}
      />

      <h3 className="product-name">{truncatedName}</h3>

      <div className="product-price-container">
        <p className="product-price" style={{ float: "right" }}>
          {product.price}
        </p>
        <p className="product-price" style={{ float: "left" }}>
          <del>{product.saleprice}</del>
        </p>
      </div>
    </div>
  );
};

// PropTypes for ProductCard to satisfy ESLint prop validation rules
ProductCard.propTypes = {
  product: PropTypes.shape({
    id: PropTypes.oneOfType([PropTypes.number, PropTypes.string]),
    name: PropTypes.string,
    image: PropTypes.string,
    price: PropTypes.oneOfType([PropTypes.number, PropTypes.string]),
    saleprice: PropTypes.oneOfType([PropTypes.number, PropTypes.string]),
    discount: PropTypes.oneOfType([PropTypes.number, PropTypes.string]),
  }),
  isMobile: PropTypes.bool,
};

// Note: default props for function components are provided via
// JavaScript default parameters above (product = {}, isMobile = false)

export default ProductCarousel;
