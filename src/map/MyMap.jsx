import React from "react";

function MyMap() {
  return (
    <div style={{ width: "100%", height: "250px" }}>
      <iframe
        title="Jale, Darbhanga, Bihar"
        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3338.475929067898!2d77.35484507529998!3d28.60987697567702!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390ce57dbf6b0333%3A0x916e4534550e1776!2sHooLiv%20Sanskar%20%7C%20Premium%20Hostel!5e1!3m2!1sen!2sin!4v1770725881426!5m2!1sen!2sin"
        width="100%"
        height="100%"
        style={{ border: 0 }}
        allowFullScreen=""
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
      ></iframe>
    </div>
  );
}

export default MyMap;
