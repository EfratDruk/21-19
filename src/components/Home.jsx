import React, { useContext } from "react";
import { AppContext } from "../context/context";

export default function Home() {
  const { number } = useContext(AppContext);

  return(

      <div className="container">
    <div>Home</div>
    <h3>number from counter:{number}</h3>
  </div>
) 
}
