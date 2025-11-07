import style from "./Home.module.css";
import { useLocation } from "react-router-dom";

const Home = ({ words }) => {
  console.log(useLocation());
  const { pathname } = useLocation();

  return (
    <div>
      {pathname !== "/" && (
        <div>
          <h2 className={style.subtitle}>🏠 home component</h2>
          <h3>{words}</h3>
        </div>
      )}
    </div>
  );
};

export default Home;
