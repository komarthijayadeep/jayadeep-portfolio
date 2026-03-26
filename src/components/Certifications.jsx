import React from "react";
import { Award } from "lucide-react";

const Certifications = () => {
  const certifications = [
    {
      title: "Certifed Ethical Hacker V13",
      provider: "EC-council",
      date: "Jan 2026",
      link: "https://drive.google.com/file/d/1SlqSVhmcSKj--yzq8ZGIWh2-vaBzGffV/view?usp=sharing",
    },
    {
      title: "Certified AI Security Specialist",
      provider: "AMPCUS Cyber",
      date: "Sep 2025",
      link: "https://drive.google.com/file/d/1M97iicmCNuE2hrQXJ3Le663qXWfnA1ad/view?usp=sharing",
    },
    {
      title: "Social Networks",
      provider: "Nptel",
      date: "Apr 2025",
      link: "https://drive.google.com/file/d/1S30MRqmuoxrfkbaGuAfpZUn1oCvh5ArN/view?usp=sharing",
    },
    {
      title: "Peer-to-Peer",
      provider: "Corsera",
      date: "Oct 2024",
      link: "https://drive.google.com/file/d/1cE4q9r7w3iPZtWp8DX8yw3Z3SyL7vHbq/view?usp=sharing",
    },
     {
      title: "CyberSecurity",
      provider: "Acmegrade",
      date: "Dec 2024",
      link: "https://drive.google.com/file/d/1eH2uX-XnrAOtUmCenp18ONEkCUNUmfb1/view?usp=sharing",
    },
     {
      title: "Fundamentals of Network Communication",
      provider: "Corsera",
      date: "Sep 2024",
      link: "https://drive.google.com/file/d/12_N928AFdSeqR32bLePbeJVfkohbX1rb/view?usp=sharing",
    },
     {
      title: "Bits & Bytes",
      provider: "Corsera",
      date: "Sep 2024",
      link: "https://drive.google.com/file/d/17wU4NAd5xUM2l--zAogUElCEcmEl0f-n/view?usp=sharing",
    },
     {
      title: "Ethical Hacking",
      provider: "Ihack Academy",
      date: "Feb 2024",
      link: "https://drive.google.com/file/d/1L1rS6G30L0w_Fx0-0oj1vtz1KFBAt59O/view?usp=sharing",
    },
  ];

  return (
    <div className="bg-gray-100 dark:bg-gray-800 py-16">
      <div className="container mx-auto px-4">
        {/* <h2 className="text-3xl font-bold text-center mb-8 text-gray-800 dark:text-white">Certifications</h2> */}
                 <h2 className="text-4xl font-bold text-center mb-12 text-gray-800 dark:text-white">
            {" "}
            <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">Certificates</span>
          </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {certifications.map((cert, index) => (
            <div
              key={index}
              className="bg-white dark:bg-gray-700 rounded-lg shadow-lg p-6 transform hover:scale-105 transition-transform duration-300"
            >
              <div className="flex items-center mb-4">
                <Award className="w-8 h-8 mr-4 text-blue-500" />
                <h3 className="text-xl font-bold text-gray-800 dark:text-white">{cert.title}</h3>
              </div>
              <p className="text-gray-600 dark:text-gray-300 mb-2">{cert.provider}</p>
              <p className="text-gray-500 dark:text-gray-400 mb-4">{cert.date}</p>
              <a
                href={cert.link}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block bg-blue-500 text-white px-4 py-2 rounded-md hover:bg-blue-600 transition-colors duration-300"
              >
                View Certificate
              </a>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Certifications;
