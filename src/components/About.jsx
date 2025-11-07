import { useEffect } from "react";
import style from "./About.module.css";

const About = () => {
  useEffect(() => {
    console.log("hello about");
  }, []);
  return (
    <div>
      <h3 className={style.subtitle}>about component</h3>
    </div>
  );
};

export default About;
