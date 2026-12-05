"use client";

import { useState } from "react";
import certificates from "../data/dataCertificate.json";
import skills from "../data/dataSkill.json";
import ArrowIcon from "./ArrowIcon";

// full class names so Tailwind can find them
const barColors = {
  5: "bg-green-500",
  4: "bg-lime-400",
  3: "bg-yellow-200",
  2: "bg-yellow-400",
  1: "bg-orange-400",
};

const cardClass = "bg-gray-200 p-6 border border-gray-200 rounded-xl shadow-lg hover:shadow-xl hover:bg-gray-400 hover:border-gray-400 hover:scale-105 transition-all duration-300 ease-in-out";

function Certificate({ item, buttonClass }) {
  return (
    <li>
      <div className="flex items-center justify-between w-full text-gray-900">
        <div className="flex items-center space-x-4">
          <div className="flex-shrink-0">
            <img src={`/${item.img_path}`} alt={`${item.company} Logo`} className="w-12 h-12 rounded-full object-contain" />
          </div>
          <div className="flex flex-col">
            <h3 className="text-lg font-semibold text-gray-800">{item.title}</h3>
            <p className="text-sm font-semibold text-gray-700 mt-2">{item.company}</p>
            <p className="text-sm text-gray-700 mt-2">Issued: {item.issued}</p>
            <p className="text-sm text-gray-700 mt-2">Credential ID: {item.credentialId}</p>
          </div>
        </div>
        <div className="flex items-center">
          <a href={item.link} target="_blank" className={`inline-flex items-center px-4 py-2 text-sm text-black bg-yellow-400 border rounded-lg hover:bg-yellow-700 ${buttonClass}`}>
            Show credential
            <ArrowIcon />
          </a>
        </div>
      </div>
    </li>
  );
}

function Skill({ item }) {
  return (
    <li>
      <div className="flex justify-between items-center mb-4">
        <span className="text-base font-medium text-gray-900">{item.skill}</span>
        <div className="flex space-x-1 group">
          {Array.from({ length: item.bar }, (_, i) => (
            <div key={i} className="relative">
              {i === 0 && (
                <div className="absolute hidden group-hover:block bg-black text-white text-xs rounded py-1 px-2 top-6 -left-2">{item.level}</div>
              )}
              <div className={`w-6 h-3 rounded-full ${barColors[item.bar]}`} />
            </div>
          ))}
        </div>
      </div>
    </li>
  );
}

function Modal({ title, listClass, onClose, children }) {
  return (
    <div className="fixed inset-0 z-50 bg-black bg-opacity-50 flex justify-center items-center">
      <div className="bg-gray-200 w-3/4 max-h-[80vh] overflow-y-scroll p-6 rounded-lg shadow-xl">
        <h3 className="text-3xl font-semibold text-gray-900 mb-6">{title}</h3>
        <ul role="list" className={listClass}>{children}</ul>
        <div className="mt-6 text-center">
          <button type="button" onClick={onClose} className="bg-red-600 text-white py-2 px-6 rounded-full">Close</button>
        </div>
      </div>
    </div>
  );
}

export default function SkillsCertificates() {
  const [modal, setModal] = useState(null);
  const close = () => setModal(null);

  return (
    <section id="Skill&sertification" className="relative bg-gradient-to-r from-gray-400 via-gray-300 to-gray-200 px-6 py-20 sm:py-40 lg:px-24">
      <div className="text-center mb-12">
        <h2 className="text-4xl font-bold text-yellow-700">Skill & Certificate</h2>
        <p className="mt-4 text-lg text-yellow-600">Empowering Growth Through Skills & Certifications</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
        <div className={cardClass}>
          <h5 className="text-2xl font-semibold text-gray-900 mb-6">Certificates</h5>
          <ul role="list" className="space-y-6">
            {certificates.slice(0, 3).map((item) => (
              <Certificate key={item._id.$oid} item={item} buttonClass="font-semibold w-32" />
            ))}
          </ul>
          <div className="mt-4 text-center">
            <button type="button" onClick={() => setModal("certificates")} className="text-yellow-600 hover:text-yellow-700 hover:underline">View All Certificates &rarr;</button>
          </div>
        </div>

        <div className={cardClass}>
          <h5 className="text-2xl font-semibold text-gray-900 mb-6">Skills</h5>
          <ul role="list" className="space-y-6">
            {skills.slice(0, 10).map((item) => (
              <Skill key={item._id.$oid} item={item} />
            ))}
          </ul>
          <div className="mt-4 text-center">
            <button type="button" onClick={() => setModal("skills")} className="text-yellow-600 hover:underline">View All Skills &rarr;</button>
          </div>
        </div>
      </div>

      {modal === "certificates" && (
        <Modal title="All Certificates" listClass="space-y-6 items-center" onClose={close}>
          {certificates.map((item) => (
            <Certificate key={item._id.$oid} item={item} buttonClass="justify-center font-medium" />
          ))}
        </Modal>
      )}
      {modal === "skills" && (
        <Modal title="All Skills" listClass="space-y-6" onClose={close}>
          {skills.map((item) => (
            <Skill key={item._id.$oid} item={item} />
          ))}
        </Modal>
      )}
    </section>
  );
}
