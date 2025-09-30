import React from "react";
import CleaningServicesSharpIcon from "@mui/icons-material/CleaningServicesSharp";
export default function Servies() {
  return (
    <div className="serviesContent p-5" id="Servies">
      <div className="text-center">
        <h2 className="titleServies text-light ">خدماتنا</h2>
        <p className="subTitleServies text-light ">
          نقدم مجموعة شاملة من الخدمات لتلبية جميع احتياجاتك في مجال التشطيبات
          الداخلية والخارجية.
        </p>
        <div className="row flex-wrap">
          {/* 
            1
            
            */}
          <div className="col-lg-4 col-md-6 col-sm-12 mb-4 p-3">
            <div className="cardServies">
              <div className="ImgServ">
                <img src="/img/blog-1-2.jpg" />
              </div>
              <h4 className="titleCardServies">تشطيبات جدران داخلية</h4>
              <p className="">
                نقدم تشطيبات جدران داخلية عالية الجودة باستخدام أحدث التقنيات
                والمواد لضمان مظهر أنيق وعصري.
              </p>
            </div>
          </div>
          {/* 
            2
            
            */}
          <div className="col-lg-4 col-md-6 col-sm-12 mb-4 p-3">
            <div className="cardServies">
              <div className="ImgServ">
                <img src="/img/slider2.png" />
              </div>
              <h4 className="titleCardServies">
                {" "}
                تنفيذ إيبوكسي بجودة عالية وأداء مميز
              </h4>
              <p className="">
                تنفيذ احترافي مع اختيار الألوان والتشطيبات حسب ذوقك — مقاومة
                للخدش والمواد الكيميائية الخفيفة
              </p>
            </div>
          </div>
          {/* 
            3
            
            */}
          <div className="col-lg-4 col-md-6 col-sm-12 mb-4 p-3">
            <div className="cardServies">
              <div className="ImgServ">
                <img src="/img/ServiesImg1.jpg" />
              </div>
              <h4 className="titleCardServies"> دهانات خارجية عالية التحمل</h4>
              <p className="">
                نوفر لك دهانات خارجية بجودة ممتازة، مقاومة لأشعة الشمس والأمطار
                والرطوبة، مع ثبات طويل الأمد يضمن أن يظل منزلك جميلًا وحيويًا
                مهما كانت الظروف.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
