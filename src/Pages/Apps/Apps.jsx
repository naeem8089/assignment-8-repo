import React, { Suspense, useState } from "react";
import App from "../App/App";
import logoImage from "../../assets/logo.png";
import errorApp from "../../assets/App-Error.png"

const Apps = ({ data }) => {
  const [showAll, setShowAll] = useState(false);
  const [searchTerm, setSearchTerm] = useState(""); 

  // 🔍 Search filter
  const filteredData = data.filter((singleApp) =>
    singleApp.appName.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const displayedData = showAll ? filteredData : filteredData.slice(0, 8);

  return (
    <div>
      <h1 className="mt-10 text-center font-bold text-4xl py-1">
        Trending Apps
      </h1>
      <p className="my-2 text-center font-semibold text-sm py-1 text-gray-400">
        Explore All Trending Apps on the Market developed by us
      </p>

   
   
      
        <div className="flex justify-end">
          <input
            type="text"
            placeholder="Search apps..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="input input-bordered w-full max-w-xs mr-2"
          />
          <button
            onClick={() => setShowAll(true)}
            className="btn btn-primary"
          >
            Search
          </button>
        </div>
          <div className="text-left font-medium text-lg ml-4 mt-6">
          ({filteredData.length}) App{filteredData.length !== 1 ? "s" : ""} Found
        </div>

      
    

      {/* Suspense Loading */}
      <Suspense
        fallback={
          <div className="flex justify-center items-center h-40">
            <img src={logoImage} alt="Loading..." className="w-16 h-16 animate-pulse" />
          </div>
        }
      >
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 p-3 gap-5">
          {displayedData.length > 0 ? (
            displayedData.map((singleApp) => (
              <App key={singleApp.id} singleApp={singleApp} />
            ))
          ) : (
            <div className="text-center lg:w-[1250px]">
                <img className="mx-auto" src={errorApp} alt="" />
                <h1 className="text-3xl font-bold">OPPS!! APP NOT FOUND</h1>
                <p className="text-gray-500">The App you are requesting is not found on our system.  please try another apps</p>
            </div>
          )}
        </div>
      </Suspense>

      {/* Show More / Less */}
      {filteredData.length > 8 && (
        <div className="w-full text-center p-4">
          <button
            onClick={() => setShowAll((prev) => !prev)}
            className="btn btn-primary"
          >
            {showAll ? "Show Less" : "Show All"}
          </button>
        </div>
      )}
    </div>
  );
};

export default Apps;
