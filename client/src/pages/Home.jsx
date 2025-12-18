import { useNavigate } from "react-router-dom";

const Home = () => {
  const navigate = useNavigate();
  return (
    <div>
      <h1>Home Page</h1>
      <p onClick={() => navigate("/signup")}>signup</p>
    </div>
  );
};

export default Home;
