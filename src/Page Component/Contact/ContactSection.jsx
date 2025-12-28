"use client";

import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import { FaFacebook } from "react-icons/fa";
import { AiFillInstagram } from "react-icons/ai";
import { FaYoutube } from "react-icons/fa";
import { FaLinkedin } from "react-icons/fa";
import { FaLocationArrow } from "react-icons/fa6";
import { IoIosCall } from "react-icons/io";
import { MdEmail } from "react-icons/md";

export default function Contact() {
  const forming = [
    { name: "Name", type: "text", placeholder: "Your Name" },
    { name: "Phone", type: "number", placeholder: "Your Number" },
    { name: "Email", type: "email", placeholder: "Your Email" },
    { name: "WriteMessage", type: "textarea", placeholder: "Write a message" },
  ];

  const logos = [
    <FaFacebook />,
    <AiFillInstagram />,
    <FaYoutube />,
    <FaLinkedin />,
  ];

  const contact = [
    {
      logo: <FaLocationArrow />,
      title: "Dhawaha Butwal-15, Rupandehi, Nepal",
    },
    {
      logo: <IoIosCall />,
      title: "071562537, 9857034838, 9857043464, 9846970252",
    },
    { logo: <MdEmail />, title: "aarambharesort@gmail.com" },
  ];

  const validationSchema = Yup.object({
    Name: Yup.string()
      .required("Name is required")
      .min(3, "Name must be at least 3 characters"),
    Phone: Yup.string()
      .required("Phone number is required")
      .matches(/^\d+$/, "Phone must be a valid number")
      .min(10, "Phone number must be at least 10 digits"),
    Email: Yup.string()
      .email("Invalid email format")
      .required("Email is required"),
    WriteMessage: Yup.string()
      .required("Message is required")
      .min(30, "Message must be at least 30 characters"),
  });

  return (
    <div className="h-full bg-gray-100 py-12 w-full flex flex-col items-center justify-center">
      <div className="flex flex-col md:flex-row  py-12 gap-12 mx-auto w-10/12 h-full">
       
        <div className=" gap-6  rounded-md w-full md:w-1/2">
          <h1 className="text-3xl  font-semibold pb-3 text-red-800"
          style={{ fontFamily: "Times New Roman, Times, serif" }}>
            Send us a message
          </h1>
          <Formik
            initialValues={{ Name: "", Phone: "", Email: "", WriteMessage: "" }}
            validationSchema={validationSchema}
            onSubmit={(values, { resetForm }) => {
              console.log("Form Submitted:", values);
              alert("Form submitted successfully!");
              resetForm();
            }}
          >
            {({ errors, touched }) => (
              <Form className="flex flex-col gap-4">
                {forming.map((field, i) => (
                  <div key={i}>
                    <Field
                      as={field.type === "textarea" ? "textarea" : "input"}
                      name={field.name}
                      type={field.type}
                      placeholder={field.placeholder}
                      className={`w-full resize-none border text-sm p-2 mt-2 rounded-md focus:outline-none focus:ring-2 ${
                        errors[field.name] && touched[field.name]
                          ? "border-red-500 focus:ring-red-500"
                          : "border-gray-400 focus:ring-blue-400"
                      }`}
                    />
                    <ErrorMessage
                      name={field.name}
                      component="div"
                      className="text-red-500 text-sm mt-1"
                    />
                  </div>
                ))}
                <button
                  type="submit"
                  className="bg-red-800 font-semibold text-white py-2 px-3 rounded-md hover:bg-gray-700 transition duration-300 w-full cursor-pointer"
                >
                  Send Message
                </button>
              </Form>
            )}
          </Formik>

          <div className="flex flex-col py-5 gap-4">
            <div className="flex justify-between items-center w-full gap-2 ">
              <div className="bg-gray-400 w-full h-0.5"></div>
              <h1 className="font-light text-gray-600 text-sm ">FindUs</h1>
              <div className="bg-gray-400 w-full h-0.5"></div>
            </div>
            <div className="flex justify-center items-center gap-3 text-xl">
              {logos.map((val, i) => (
                <div key={i} className="cursor-pointer">
                  {val}
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="md:w-1/2 w-full h-full ">
          <div className=" w-9/10 h-96 flex flex-col text-red-800 justify-center items-start gap-7 mx-auto py-12 px-6">
            <div className="text-4xl font-medium">Contact Information</div>
            {contact.map((val, i) => (
              <div
                key={i}
                className="flex gap-2 items-start  justify-center"
              >
                <div>{val.logo}</div>
                <div>{val.title}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="w-10/12 shadow-2xl shadow-red-100 object-cover  h-[70vh]">
        <iframe
          src="https://www.google.com/maps/embed?pb=!1m14!1m12!1m3!1d3532.8658961844417!2d83.45987317491965!3d27.690539376192216!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!5e0!3m2!1sen!2snp!4v1762065893461!5m2!1sen!2snp"
          className="h-full w-full border-0 rounded-md"
          style={{ border: 0 }}
          allowFullScreen="true"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        ></iframe>
      </div>
    </div>
  );
}