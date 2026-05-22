import React, { useEffect, useRef, useState } from "react";

import jsPDF from "jspdf";
import html2canvas from "html2canvas";

export default function App() {

  const [repos, setRepos] = useState([]);

  const cvRef = useRef();

  const profile = {
    name: "Arif Erian Pratama",

    role:
      "Computer Engineering Student | Web Developer | IoT & Networking Enthusiast",

    about:
      "Mahasiswa Politeknik Negeri Padang jurusan Teknologi Informasi program studi D3 Teknik Komputer yang memiliki minat pada Web Development, Internet of Things (IoT), Networking, Cloud Computing, dan troubleshooting hardware maupun software.",

    email: "ariferian53@gmail.com",

    phone: "+6282287413962",

    github: "https://github.com/ariferianpratama",

    githubText: "github.com/ariferianpratama",

    location: "Padang, Sumatera Barat",

    education:
      "Politeknik Negeri Padang — D3 Teknik Komputer",

    internship:
      "PT Pelabuhan Indonesia (Pelindo) Regional 2 Teluk Bayur — IT Intern (6 Months)",

    skills: [
      "React JS",
      "HTML",
      "PHP",
      "Laravel",
      "MySQL",
      "IoT",
      "AWS",
      "Networking",
      "GitHub",
    ],

    certifications: [
      "Pelindo Internship Certificate",
      "Cisco Networking",
      "Red Hat",
      "AWS Cloud",
      "Dicoding",
    ],
  };

  // AUTO UPDATE PROJECT DARI GITHUB
  useEffect(() => {

    fetch("https://api.github.com/users/ariferianpratama/repos")
      .then((res) => res.json())
      .then((data) => {

        const filteredRepos = data
          .filter((repo) => !repo.fork)
          .sort(
            (a, b) =>
              new Date(b.updated_at) - new Date(a.updated_at)
          )
          .slice(0, 4);

        setRepos(filteredRepos);

      });

  }, []);

  // DOWNLOAD PDF A4
  const downloadPDF = async () => {

    const input = cvRef.current;

    const canvas = await html2canvas(input, {
      scale: 2,
      useCORS: true,
    });

    const imgData = canvas.toDataURL("image/png");

    const pdf = new jsPDF({
      orientation: "portrait",
      unit: "mm",
      format: "a4",
    });

    const pdfWidth = 210;
    const pdfHeight = 297;

    pdf.addImage(imgData, "PNG", 0, 0, pdfWidth, pdfHeight);

    pdf.save("Arif-Erian-Pratama-CV.pdf");
  };

  return (

    <div className="bg-[#0f172a] min-h-screen flex justify-center items-center p-6">

      {/* CV CONTAINER */}
      <div
        ref={cvRef}
        className="w-[210mm] h-[297mm] bg-[#111827] text-white overflow-hidden rounded-2xl shadow-2xl border border-gray-800"
      >

        {/* HEADER */}
        <div className="bg-gradient-to-r from-cyan-500 to-blue-500 px-10 py-8">

          <div className="flex items-center gap-6">

            {/* PHOTO */}
            <img
              src="/g.jpg"
              alt="Profile"
              className="w-28 h-28 rounded-full border-4 border-white object-cover"
            />

            {/* PROFILE */}
            <div>

              <h1 className="text-4xl font-bold text-black">
                {profile.name}
              </h1>

              <p className="text-black text-lg mt-2 font-semibold">
                {profile.role}
              </p>

              <div className="mt-4 text-black text-sm space-y-1">

                <p>
                  📧 {profile.email}
                </p>

                <p>
                  📱 {profile.phone}
                </p>

                <p>
                  📍 {profile.location}
                </p>

              </div>

            </div>

          </div>

        </div>

        {/* MAIN CONTENT */}
        <div className="grid grid-cols-2 gap-8 p-8">

          {/* LEFT SIDE */}
          <div className="space-y-6">

            {/* ABOUT */}
            <div>

              <h2 className="text-cyan-400 text-xl font-bold mb-3">
                About Me
              </h2>

              <p className="text-gray-300 text-sm leading-relaxed">
                {profile.about}
              </p>

            </div>

            {/* EDUCATION */}
            <div>

              <h2 className="text-cyan-400 text-xl font-bold mb-3">
                Education
              </h2>

              <div className="bg-[#1e293b] p-4 rounded-xl border border-gray-700">

                <p className="text-sm text-gray-300">
                  {profile.education}
                </p>

              </div>

            </div>

            {/* EXPERIENCE */}
            <div>

              <h2 className="text-cyan-400 text-xl font-bold mb-3">
                Internship Experience
              </h2>

              <div className="bg-[#1e293b] p-4 rounded-xl border border-gray-700">

                <p className="font-semibold text-sm">
                  {profile.internship}
                </p>

                <ul className="list-disc pl-5 mt-3 text-gray-300 text-sm space-y-2">

                  <li>
                    Troubleshooting komputer dan printer.
                  </li>

                  <li>
                    Maintenance hardware dan jaringan.
                  </li>

                  <li>
                    Membantu pengelolaan sistem arsip digital.
                  </li>

                </ul>

              </div>

            </div>

            {/* GITHUB */}
            <div>

              <h2 className="text-cyan-400 text-xl font-bold mb-3">
                GitHub
              </h2>

              <div className="bg-[#1e293b] p-4 rounded-xl border border-gray-700 text-sm">
                🌐 {profile.githubText}
              </div>

            </div>

          </div>

          {/* RIGHT SIDE */}
          <div className="space-y-6">

            {/* SKILLS */}
            <div>

              <h2 className="text-cyan-400 text-xl font-bold mb-3">
                Skills
              </h2>

              <div className="flex flex-wrap gap-2">

                {profile.skills.map((skill, index) => (

                  <span
                    key={index}
                    className="bg-cyan-500/20 text-cyan-300 px-3 py-1 rounded-full text-sm"
                  >
                    {skill}
                  </span>

                ))}

              </div>

            </div>

            {/* CERTIFICATIONS */}
            <div>

              <h2 className="text-cyan-400 text-xl font-bold mb-3">
                Certifications
              </h2>

              <div className="space-y-2">

                {profile.certifications.map((cert, index) => (

                  <div
                    key={index}
                    className="bg-[#1e293b] px-4 py-3 rounded-xl border border-gray-700 text-sm"
                  >
                    {cert}
                  </div>

                ))}

              </div>

            </div>

            {/* PROJECTS AUTO UPDATE */}
            <div>

              <h2 className="text-cyan-400 text-xl font-bold mb-3">
                Latest GitHub Projects
              </h2>

              <div className="space-y-2">

                {repos.map((repo) => (

                  <div
                    key={repo.id}
                    className="bg-[#1e293b] px-4 py-3 rounded-xl border border-gray-700"
                  >

                    <h3 className="text-sm font-semibold text-white">
                      {repo.name}
                    </h3>

                    <p className="text-xs text-gray-400 mt-1">
                      {repo.description || "No description"}
                    </p>

                  </div>

                ))}

              </div>

            </div>

          </div>

        </div>

      </div>

      {/* DOWNLOAD BUTTON */}
      <button
        onClick={downloadPDF}
        className="fixed bottom-8 right-8 bg-cyan-500 hover:bg-cyan-400 text-black px-6 py-4 rounded-2xl font-bold shadow-2xl transition"
      >
        Download PDF CV
      </button>

    </div>
  );
}