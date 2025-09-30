import React from "react";
import PhoneInTalkOutlinedIcon from "@mui/icons-material/PhoneInTalkOutlined";
import MarkEmailReadOutlinedIcon from "@mui/icons-material/MarkEmailReadOutlined";
import RoomOutlinedIcon from "@mui/icons-material/RoomOutlined";
import InstagramIcon from "@mui/icons-material/Instagram";
import FacebookOutlinedIcon from "@mui/icons-material/FacebookOutlined";
import WhatsAppIcon from "@mui/icons-material/WhatsApp";
import { Link } from "react-router-dom";
export default function Header() {
  return (
    <div>
      <div className="topBack w-100 d-flex">
        <div className="w-50 h-100 left"></div>
        <div className="w-50 h-100 right"></div>
      </div>
      <div className="container position-relative">
        <div className="d-flex justify-content-between align-items-center p-3 topHeader">
          <div className="imgLogo">
            <img src="/img/logo.png" alt="" />
          </div>
          <div className="d-flex align-items-center allInfoConnect">
            <div className="infoConnect position-relative d-flex  align-items-center gap-2">
              {/* 
            1.
            */}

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
              {/* 
            2.
            */}
              <div className="info">
                <div className="call d-flex align-items-center gap-3">
                  <div className="">
                    <MarkEmailReadOutlinedIcon className="me-2 iconHeader" />
                  </div>
                  <div className="">
                    <p className="m-0 nameInfo">إرسال البريد الإلكتروني</p>
                    <h5 className="my-2 h-info">shawahid@gmail.com</h5>
                  </div>
                </div>
              </div>
              {/* 
            3.
            */}
              <div className="info">
                <div className="call d-flex align-items-center gap-3">
                  <div className="">
                    <RoomOutlinedIcon className="me-2 iconHeader" />
                  </div>
                  <div className="">
                    <p className="m-0 nameInfo">موقعنا</p>
                    <h5 className="my-2 h-info">السعوديه / القصيم</h5>
                  </div>
                </div>
              </div>
              <div className="break"></div>
            </div>
            <div className="social d-flex gap-2 mx-3">
              <Link to={"#"}>
                <div className="iconSocial">
                  <InstagramIcon />
                </div>{" "}
              </Link>
              <Link to={"#"}>
                <div className="iconSocial">
                  <FacebookOutlinedIcon />
                </div>{" "}
              </Link>
              <Link to={"#"}>
                <div className="iconSocial">
                  <WhatsAppIcon />
                </div>{" "}
              </Link>
            </div>
          </div>
        </div>
        <div className="secondheader bg-white d-flex justify-content-between align-items-center ">
          <nav class="navbar navbar-expand-lg ">
            <div class="container-fluid">
              <button
                class="navbar-toggler"
                type="button"
                data-bs-toggle="collapse"
                data-bs-target="#navbarNav"
                aria-controls="navbarNav"
                aria-expanded="false"
                aria-label="Toggle navigation"
              >
                <span class="navbar-toggler-icon"></span>
              </button>
              <div class="collapse navbar-collapse" id="navbarNav">
                <ul class="navbar-nav">
                  <li class="nav-item">
                    <a class="nav-link active" aria-current="page" href="#">
                      الرئيسيه
                    </a>
                  </li>
                  <li class="nav-item">
                    <a class="nav-link" href="#about">
                      عن الشركه
                    </a>
                  </li>
                  <li class="nav-item">
                    <a class="nav-link" href="#Servies">
                      الخدمات
                    </a>
                  </li>
                  <li class="nav-item">
                    <a class="nav-link" href="#LatestProjects">
                      احدث مشاريعنا
                    </a>
                  </li>
                  <li class="nav-item">
                    <a class="nav-link" href="#CustomerOpinions">
                      اراء العملاء
                    </a>
                  </li>
                </ul>
              </div>
            </div>
          </nav>
          <Link
            to={""}
            className="btn-1"
            style={{ width: "140px", margin: "8px" }}
          >
            حجز موعد
          </Link>
        </div>
      </div>
    </div>
  );
}
