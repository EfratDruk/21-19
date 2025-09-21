import React, { useEffect, useState } from "react";
import VipInfo from "./VipInfo";
import { doApi } from "./server";

const Vip = () => {
  const [infoItem, setInfoItem] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      const data = await doApi();
      setInfoItem(data);
    };
    fetchData();
  }, []);

  return (
    <div className="container">
      <VipInfo items={infoItem} />
    </div>
  );
};

export default Vip;
