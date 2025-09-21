import React, { useEffect, useState } from "react";
import axios from "axios";
import PixaInput from './PixaInput'
import PixaInfo from './PixaInfo'

const Atlas = () => {
  const [infoItem, setInfoItem] = useState([]);

  useEffect(() => {
    doApi("cat");
  }, []);
  const doApi = async (subject) => {
    setInfoItem({});
    let url = `https://pixabay.com/api/?key=52395481-0481e92c52393add45a5c15ca&q=${subject}`;
    console.log(url);
    
    try {
      let resp = await axios.get(url);
      console.log(resp.data);
      setInfoItem(resp.data.hits);
    } catch (err) {
      console.log(err);
      alert("There is a problem, try again later");
    }
  };
  return (
    <div className="container">
      <h2>Pixa App</h2>
      <PixaInput doApi={doApi}/>
      <PixaInfo item={infoItem}  />
    </div>
  );
};

export default Atlas;
