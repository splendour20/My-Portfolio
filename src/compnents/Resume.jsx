import React from "react";
import { PiBuildingOfficeThin } from "react-icons/pi";
import { FaLocationDot } from "react-icons/fa6";
import { BsCalendar4Event } from "react-icons/bs";
import { PiMedalThin } from "react-icons/pi";
const Resume = () => {
  return (
    <div id="resume" className="bg-white text-black justify-center items-center flex flex-col  md:px-20 max-w-6xl mx-auto">
      <h1
        className="text-5xl font-bold py-10 text-center" >
        My Resume
      </h1>

      <div className="flex  gap-60 md:gap-20 flex-col md:flex-row">
        {/* Column 1 - Image */}
        <div className="">
          <img
            src="https://res.cloudinary.com/drhsrqln0/image/upload/v1762808174/WhatsApp_Image_2025-11-10_at_18.09.21_55b335e3_vt3brm.jpg"
            alt="Profile"
            className="rounded-lg shadow-md w-full max-w-sm object-cover"
          />
        </div>

        {/* Column 2 - Work Experience */}
        <div className=" ">
          <h2
            className="text-3xl font-semibold "
        
          >
            {" "}
            Work Experience
          </h2>
          <div className="text-gray-700 text-lg ">
            <div className="text-left">Senior Frontend Developer</div>
            <span className="flex items-center gap-2">
              <div>
                <PiBuildingOfficeThin /> Facebook, Inc. <FaLocationDot /> Menlo
                Park, CA
              </div>
              <div className="text-gray-700 ml-auto text-sm text-shadow-green-400 ">
                <div className=" text-green-400 bg-amber-50  px-4 rounded-full w-fit ">
                  FULLTIME
                </div>
                <span className="flex items-center gap-2">
                  <BsCalendar4Event /> November 2019 - Present
                </span>
              </div>
            </span>
          </div>

          <hr />
          <div className="text-gray-700 text-lg leading-relaxed">
            <div className="text-left"> Front-end Engineer</div>
            <span className="flex items-center gap-2">
              <div>
                <PiBuildingOfficeThin /> Google, Inc. <FaLocationDot /> Menlo
                Park, CA
              </div>
              <div className="text-gray-700 ml-auto text-sm  text-shadow-green-400 ">
                <div className="text-left  text-green-400 bg-amber-50  px-4 rounded-full w-fit ">
                  {" "}
                  PART TIME
                </div>
                <span className="flex items-center gap-2">
                  <BsCalendar4Event /> March 2015 - November 2019
                </span>
              </div>
            </span>
          </div>
          <hr />
          <div className="text-gray-700 text-lg leading-relaxed">
            <div className="text-left"> Web Developer</div>
            <span className="flex items-center gap-2">
              <div>
                <PiBuildingOfficeThin /> Github, Inc. <FaLocationDot /> Menlo
                Park, CA
              </div>
              <div className="text-gray-700 ml-auto text-sm text-shadow-green-400">
                <div className="text-left  text-green-400 bg-amber-50  px-4 rounded-full w-fit">
                  {" "}
                  FULLTIME
                </div>
                <span className="flex items-center gap-2">
                  <BsCalendar4Event /> June 2012 - March 2015
                </span>
              </div>
            </span>
          </div>
          <hr />
          <div className="text-gray-700 text-lg leading-relaxed">
            <div className="text-left"> Lead Front-end Engineer</div>
            <span className="flex items-center gap-2">
              <div>
                <PiBuildingOfficeThin /> Slack, Inc. <FaLocationDot /> Menlo
                Park, CA
              </div>
              <div className="text-gray-700 ml-auto text-sm text-shadow-green-400">
                <div className="text-left  text-green-400 bg-amber-50  px-4 rounded-full w-fit">
                  {" "}
                  FULLTIME
                </div>
                <span className="flex items-center gap-2">
                  <BsCalendar4Event /> January 2009 - June 2012
                </span>
              </div>
            </span>
          </div>
          <hr />
          <strong
            className="text-left mt-3 text-3xl"
            style={{ paddingBottom: "1rem" }}
          >
            Education
          </strong>
          <div className="text-gray-700 text-lg leading-relaxed">
            <div className="text-left"> Master in Software Engineering</div>
            <span className="flex items-center gap-2">
              <BsCalendar4Event /> Harvard University
            </span>
          </div>
          <hr />
          <div className="text-gray-700 text-lg leading-relaxed">
            <div className="text-left"> Batchelor in Software Engineering</div>
            <span className="flex items-center gap-2">
              <PiMedalThin /> Columbia University
            </span>
          </div>
          <hr />
        </div>
      </div>
    </div>
  );
};

export default Resume;
