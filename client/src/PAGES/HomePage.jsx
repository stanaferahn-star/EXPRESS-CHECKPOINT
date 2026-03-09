import Hero from "../COMPONENTS/Hero";
import CardListings from "../COMPONENTS/CardListings";
const firstName = "Ian"
const HomePage = () => {
  return (
    <>
      <Hero />
      <CardListings isHome={true} firstName={typeof firstName !== 'undefined' ? firstName : undefined} />
    </>
  );
};

export default HomePage;
