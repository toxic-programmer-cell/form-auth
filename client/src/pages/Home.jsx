import { useNavigate } from "react-router-dom";

const Home = () => {
  const navigate = useNavigate();
  return (
    <div>
      <h1>Home Page</h1>
      <p onClick={() => navigate("/signup")}>signup</p>
      <p onClick={() => navigate("/signin")}>signin</p>
    </div>
  );
};

export default Home;
