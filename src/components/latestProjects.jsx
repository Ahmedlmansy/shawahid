import React, { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import KeyboardArrowLeftOutlinedIcon from "@mui/icons-material/KeyboardArrowLeftOutlined";
import ChevronRightOutlinedIcon from "@mui/icons-material/ChevronRightOutlined";

export default function LatestProjects() {
  const projects = [
    {
      id: 1,
      title: "تشطيب شقة سكنية بلمسة عصرية",
      des: "تنفيذ أعمال التشطيب الداخلي باستخدام أحدث تقنيات الدهانات العصرية لإضفاء مظهر أنيق ومتناسق يعكس ذوق العميل ويمنح الشقة لمسة فاخرة تدوم طويلاً.",
      img: "/img/project-1.jpg",
    },
    {
      id: 2,
      title: "دهانات صناعية عالية الجودة للمصانع",
      des: "تطبيق أنظمة دهانات متخصصة للمصانع بمواصفات مقاومة للعوامل البيئية والحرارية، تضمن حماية الأسطح المعدنية والخرسانية وتحافظ على استدامة البنية التحتية.",
      img: "/img/project-2.jpg",
    },
    {
      id: 3,
      title: "تحديد مواقف سيارات لمؤسسة حكومية",
      des: "تنفيذ أعمال تخطيط أرضيات وتحديد مسارات ومواقف السيارات وفق المعايير التنظيمية، باستخدام دهانات مقاومة للتآكل والعوامل الجوية لضمان وضوح الرؤية وسلامة الاستخدام.",
      img: "/img/project-3.jpg",
    },
    {
      id: 4,
      title: "تنفيذ أرضيات إيبوكسي لمصانع",
      des: "تركيب أرضيات إيبوكسي عالية التحمل لمصانع الإنتاج، تتميز بمقاومتها للاحتكاك والمواد الكيميائية، مع سطح أملس يسهل تنظيفه ويوفر بيئة عمل آمنة وعصرية.",
      img: "/img/project-4.jpg",
    },
  ];

  const [currentSlide, setCurrentSlide] = useState(0);
  const intervalRef = useRef(null);
  const slideCount = projects.length;

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slideCount);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slideCount) % slideCount);
  };

  const goToSlide = (i) => {
    setCurrentSlide(i);
  };

  useEffect(() => {
    intervalRef.current = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slideCount);
    }, 5000);

    return () => clearInterval(intervalRef.current);
  }, [slideCount]);

  return (
    <div className="mt- p-5" id="LatestProjects">
      <div className="text-center">
        <h2>أحدث المشاريع</h2>
        <p>استعرض بعضًا من أحدث مشاريعنا التي تعكس جودة عملنا والتزامنا</p>
      </div>

      <div className="row justify-content-center align-items-center">
        <div className="col-lg-8 col-md-12 col-sm-12 position-relative">
          <div className="imgProjects overflow-hidden">
            <AnimatePresence mode="wait">
              <motion.img
                key={projects[currentSlide].id}
                src={projects[currentSlide].img}
                alt={projects[currentSlide].title}
                initial={{ opacity: 0, x: 100 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -100 }}
                transition={{ duration: 0.6 }}
                className="w-100"
              />
            </AnimatePresence>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={projects[currentSlide].id + "-text"}
              className="desProjects p-3"
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -40 }}
              transition={{ duration: 0.5 }}
            >
              <h3>{projects[currentSlide].title}</h3>
              <p className="mx-2">{projects[currentSlide].des}</p>
              <Link to="/" className="btn-1">
                حجز موعد
              </Link>
            </motion.div>
          </AnimatePresence>

          <div className="sliderProjects">
            <div className="arrowRight arrowProject" onClick={nextSlide}>
              <ChevronRightOutlinedIcon />
            </div>

            <div className="imgsSlider">
              {projects.map((project, i) => (
                <div
                  key={project.id}
                  className={`imgSlider ${
                    currentSlide === i ? "activeProject" : ""
                  }`}
                  onClick={() => goToSlide(i)}
                >
                  <img src={project.img} alt={project.title} />
                </div>
              ))}
            </div>

            <div className="arrowLeft arrowProject" onClick={prevSlide}>
              <KeyboardArrowLeftOutlinedIcon />
            </div>
          </div>
        </div>
      </div>
      <div className="">
        <div className=" mt-4 d-flex justify-content-center">
          <p className="servAbout">
            جاهزون دائماً لخدمتكم والبدء في تنفيذ مشاريعكم فوراً
          </p>
        </div>
      </div>
    </div>
  );
}
