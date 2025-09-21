import React, { useEffect, useState } from "react";
import AtlasInfo from "./AtlasInfo";
import AtlasInput from "./AtlasInput";
import axios from "axios";

const Atlas = () => {
  const [infoItem, setInfoItem] = useState({});

  useEffect(() => {
    doApi("israel");
  }, []);
  const doApi = async (country) => {
    setInfoItem({});
    let url = "https://restcountries.com/v3.1/name/" + country;
    try {
      let resp = await axios.get(url);
      console.log(resp.data);
      setInfoItem(resp.data[0]);
    } catch (err) {
      console.log(err);
      alert("There is a problem, try again later");
    }
  };
  const doApiCountryCode = async (countryCode) => {
    setInfoItem([]);
    let url = "https://restcountries.com/v3.1/alpha/" + countryCode;
    try {
      let res = await axios.get(url);
      console.log(res.data);

      setInfoItem(res.data[0]);
    } catch (err) {
      console.log(err);
      alert("There is a problem try again later");
    }
  };
  return (
    <div className="container">
      <h2>Atlas App</h2>
      <AtlasInput doApi={doApi}/>
      <AtlasInfo item={infoItem} doApiCountryCode={doApiCountryCode} />
    </div>
  );
};

export default Atlas;
