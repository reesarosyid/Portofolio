"use client";

import { useState } from "react";
import ArrowIcon from "./ArrowIcon";

export default function PublicationCard({ item }) {
  const [full, setFull] = useState(false);
  const abstract = full || item.abstract.length <= 150 ? item.abstract : item.abstract.substring(0, 150) + "...";

  return (
    <div>
      <div className="h-full bg-gray-300 rounded-xl transition-all transform hover:scale-105 hover:shadow-2xl hover:bg-gray-400">
        <div className="p-8">
          <h3 className="text-xl font-semibold text-gray-800">{item.title}</h3>
          <p className="text-sm text-gray-700 mt-2">Publisher: {item.journal}</p>
          <p className="text-sm text-gray-700 mt-2">Date: {item.date}</p>

          <p className="text-sm font-semibold text-gray-800 mt-4">Abstract:</p>
          <div className="relative">
            <p className="text-sm text-gray-700 mt-2"><i>{abstract}</i></p>
            <button type="button" onClick={() => setFull(!full)} className="text-yellow-600 text-sm mt-1 hover:text-yellow-700">
              {full ? "Show less" : "View all"}
            </button>
          </div>

          <p className="text-sm font-semibold text-gray-700 mt-4">Other Contributor:</p>

          <div className="flex items-center justify-end mt-4">
            {item.img_path.map((img, index) => (
              <img key={img} src={`/${img}`} alt={`Contributor ${index + 1}`} className={`w-10 h-10 rounded-full border-2 bg-white shadow-lg ${index > 0 ? "-ml-2" : ""}`} />
            ))}
          </div>

          <div className="flex justify-end mt-4">
            <a href={item.doi} target="_blank" className="inline-flex items-center justify-center px-4 py-2 text-sm font-medium text-black bg-yellow-400 border rounded-lg hover:bg-yellow-700">
              Show credential
              <ArrowIcon />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
