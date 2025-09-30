import React from "react";
import { Scrollbar } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import FormatQuoteOutlinedIcon from "@mui/icons-material/FormatQuoteOutlined";
export default function CustomerOpinions() {
  const testimonials = [
    {
      id: 1,
      name: "أحمد العتيبي",
      location: "جدة، السعودية",
      image: "/img/person.png",
      review: "التجربة كانت رائعة، الشغل متقن والتعامل محترم جداً.",
    },
    {
      id: 2,
      name: "سارة القحطاني",
      location: "ينبع، السعودية",
      image: "/img/person_2.png",
      review: "التزامهم بالمواعيد وجودة التنفيذ شيء يستحق الشكر.",
    },
    {
      id: 3,
      name: "خالد الشهري",
      location: "القصيم، السعودية",
      image: "/img/person.png",
      review: "شغلهم مميز جداً وأنصح أي أحد بالتعامل معهم.",
    },
    {
      id: 4,
      name: "ليلى الغامدي",
      location: "الدمام، السعودية",
      image: "/img/person_2.png",
      review: "الاهتمام بالتفاصيل وجودة التنفيذ شيء يفرقهم عن غيرهم.",
    },
    {
      id: 5,
      name: "محمد الحربي",
      location: "مكة المكرمة، السعودية",
      image: "/img/person.png",
      review: "الفريق كان متعاون جداً وأنجزوا المشروع قبل الموعد المحدد.",
    },
    {
      id: 6,
      name: "نورة السبيعي",
      location: "الرياض، السعودية",
      image: "/img/person_2.png",
      review: "من أفضل التجارب اللي مرت عليّ، جودة عالية وخدمة ممتازة.",
    },
    {
      id: 7,
      name: "فهد المطيري",
      location: "الطائف، السعودية",
      image: "/img/person.png",
      review: "احترافية عالية وحرص على رضا العميل، شكراً لهم.",
    },
    {
      id: 8,
      name: "ريم الزهراني",
      location: "أبها، السعودية",
      image: "/img/person_2.png",
      review: "جودة العمل أكثر من رائعة، فريق مبدع ومتعاون جداً.",
    },
  ];

  return (
    <div>
      <div className="row customer_opinions" id="CustomerOpinions">
        <div className="col-lg-3 col-md-2 col-sm-12 position-relative">
          <div className="text-light">
            <h2>ماذا يقول عنا عملاؤنا؟</h2>
            <p>
              نفتخر دائماً بثقة عملائنا وآرائهم التي تعكس جودة خدماتنا ونجاح
              مشاريعنا.
            </p>
          </div>
        </div>
        <div className="col-lg-9 col-md-10 col-sm-12  position-relative">
          <Swiper
            scrollbar={{
              hide: false,
            }}
            modules={[Scrollbar]}
            slidesPerView={2.5}
            breakpoints={{
              0: {
                slidesPerView: 1,
              },
              640: {
                slidesPerView: 2,
              },
              1024: {
                slidesPerView: 2.5,
              },
            }}
            spaceBetween={20}
            className="mySwiper"
          >
            {testimonials.map((op) => {
              return (
                <SwiperSlide key={op.id}>
                  <div className="cardOpinian">
                    <div className="Quote">
                      <FormatQuoteOutlinedIcon />
                    </div>
                    <div className="opin">
                      <p className="">{op.review}</p>
                    </div>
                    <div className="border"></div>
                    <div className="img_loca mt-4 d-flex">
                      <div className="">
                        <img src={op.image} alt="" />
                      </div>
                      <div className="">
                        <h3 className="opiniTitle">{op.name}</h3>
                        <p className="m-0 opiniLocation"> {op.location} </p>
                      </div>
                    </div>
                  </div>
                </SwiperSlide>
              );
            })}
          </Swiper>
        </div>
      </div>
    </div>
  );
}
