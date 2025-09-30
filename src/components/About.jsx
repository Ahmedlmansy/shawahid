import React from "react";
import { Link } from "react-router-dom";
import PhoneInTalkOutlinedIcon from "@mui/icons-material/PhoneInTalkOutlined";

export default function About() {
  return (
    <div>
      <div className="row p-" id="about">
        <div className="col-lg-6 col-md-12 col-sm-12 ">
          <div className="aboutContent position-relative p-5">
            <p className="m-0 aboutC"> عن شركتنا </p>
            <h2 className="aboutTitle">
              حوّل مساحتك لتحفة فنية بجدران راقية وأرضيات إيبوكسي تعكس فخامتك.
            </h2>
            <h5 className="aboutSubTitle">
              لدينا أكثر من 30 عامًا من الخبرة لنقدم لك نتائج ذات جودة أفضل
            </h5>
            <div className=" d-flex  gap-2 ">
              <div className="servAbout">
                <p className="m-0">أعمال جدارية ذكية وفريدة من نوعها</p>
              </div>
              <div className="servAbout">
                <p className="m-0">أرضيات إيبوكسي تبهر الأنظار</p>
              </div>
            </div>
            <p className="descAbout">
              في شواهد نجمع بين إبداع التصميم وجودة التنفيذ لنمنحك تجربة
              متكاملة. نقدم حلولاً متقدمة في تشطيب الجدران بأرقى التصاميم
              العصرية، مع تنفيذ أرضيات إيبوكسي متينة ولامعة تضيف لمسة من الفخامة
              والعملية لمساحتك. رؤيتنا أن نصنع بيئات عصرية تجمع بين الجمال،
              المتانة، والابتكار.
            </p>
            <div className="d-flex  align-items-center  gap-3">
              <Link
                to={""}
                className="btn-1 text-center"
                style={{ width: "140px", margin: "8px" }}
              >
                اكتشف المزيد
              </Link>
              <div className="info">
                <div className="call d-flex align-items-center gap-3">
                  <div className="">
                    <PhoneInTalkOutlinedIcon className="me-2 iconHeader" />
                  </div>
                  <div className="">
                    <p className="m-0 nameInfo">اتصل في أي وقت</p>
                    <h5 className="my-2 h-info" dir="ltr">
                      055 616 4647
                    </h5>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="col-lg-6 col-md-12 col-sm-12  ">
          <div className="aboutImg position-relative">
            <div className="imgAbout d-flex justify-content-center align-items-center">
              <img src="./img/about-one-img-1.jpg" className="imgAboutTwo " />
            </div>
            <div className="countProject">
              <p className="m-0" dir="ltr">
                +200
              </p>
              <p className="m-0"> مشروع ناجح </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
