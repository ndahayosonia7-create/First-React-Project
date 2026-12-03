import Welcome from "../components/Welcome";
import HobbiesList from "../components/HobbiesList";
import Profile from "../components/Profile";
import Theme from "../states/Theme";
import Counter from "../states/Counter&Background";
import Form from "../states/Form";
import DropDown from "../states/DropDown";
import TodayDate from "../components/TodayDate";

const Home = () => {
  return (
    <main>
      <Welcome />
      <TodayDate />
      <section className="home-grid">
        <HobbiesList />
        <Profile name="Sonia" age={43} email="ndahayosonia7@gmail.com" />
        <Theme />
      </section>
      <Counter />
      <Form />
      <DropDown />
    </main>
  );
};

export default Home;
