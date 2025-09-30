import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination } from "swiper/modules";
import { motion } from "framer-motion";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import { Link } from "react-router-dom";
export default function Slider() {
  const [activeIndex, setActiveIndex] = React.useState(0);
  return (
    <div>
      <div
        style={{
          width: "100%",
          direction: "rtl",
        }}
      >
        <Swiper
          modules={[Navigation, Pagination]}
          loop={true}
          slidesPerView={1}
          navigation
          pagination={{ clickable: true }}
          dir="rtl"
          onSlideChange={(swiper) => setActiveIndex(swiper.realIndex)}
        >
          <SwiperSlide>
            <div
              style={{
                backgroundImage: 'url("/img/slider1.jpg")',
                backgroundSize: "cover",
                backgroundPosition: "center",
              }}
              className="contentSlider"
            >
              <div className="contentSlider d-flex flex-column gap-4 w-100">
                <div className="overlay"></div>

                {/* Logo Animation */}
                <motion.div
                  className="imgddSlider"
                  key={`logo-${activeIndex}`}
                  initial={{ opacity: 0, y: -50 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8 }}
                >
                  <img src="/img/logo.png" width={50} alt="logo" />
                </motion.div>

                {/* Subtitle Animation */}
                <motion.div
                  className="position-relative"
                  initial={{ opacity: 0, x: -50 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.8, delay: 0.3 }}
                  key={`Subtitle-${activeIndex}`}
                >
                  <div className="leftSlider"></div>
                  <p className="m-0 text-light">مرحبا بكم في شواهد</p>
                  <div className="rightSlider"></div>
                </motion.div>

                {/* Title Animation */}
                <motion.div
                  className="titleSlider"
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.9, delay: 0.6 }}
                  key={`Title-${activeIndex}`}
                >
                  <h1>
                    خليفات ودهانات <span>عاليه</span> الجوده للمنزل
                  </h1>
                </motion.div>

                {/* Button Animation */}
                <motion.div
                  initial={{ opacity: 0, y: 40 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: 1 }}
                  key={`Btn-${activeIndex}`}
                >
                  <Link to={""} className="btn-1">
                    اكتشف المزيد
                  </Link>
                </motion.div>
              </div>
            </div>
          </SwiperSlide>

          <SwiperSlide>
            <div
              style={{
                backgroundImage: 'url("/img/slider2.png")',
              }}
              className="contentSlider"
            >
              <div className="contentSlider d-flex flex-column gap-4 w-100">
                {/* Logo Animation */}
                <motion.div
                  className="imgddSlider "
                  key={`logo-${activeIndex}`}
                  initial={{ opacity: 0, y: -50 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8 }}
                >
                  <img src="/img/logo.png" width={50} alt="logo" />
                </motion.div>

                {/* Subtitle Animation */}
                <motion.div
                  className="position-relative"
                  initial={{ opacity: 0, x: -50 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.8, delay: 0.3 }}
                  key={`Subtitle-${activeIndex}`}
                >
                  <div className="leftSlider"></div>
                  <p className="m-0 text-light">مرحبا بكم في شواهد</p>
                  <div className="rightSlider"></div>
                </motion.div>
                {/* Title Animation */}
                <motion.div
                  className="titleSlider"
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.9, delay: 0.6 }}
                  key={`Title-${activeIndex}`}
                >
                  <h1>
                    أرضيات <span>إيبوكسي</span> – جمال يدوم ومتانة لا تقارن
                  </h1>
                </motion.div>
                {/* Button Animation */}
                <motion.div
                  initial={{ opacity: 0, y: 40 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: 1 }}
                  key={`Btn-${activeIndex}`}
                >
                  <Link to={""} className="btn-1">
                    اكتشف المزيد
                  </Link>
                </motion.div>
              </div>
            </div>
          </SwiperSlide>
        </Swiper>
      </div>
    </div>
  );
}
