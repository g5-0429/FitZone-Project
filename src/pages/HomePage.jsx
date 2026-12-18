import Hero from '../components/sections/Hero';
import About from '../components/sections/About';
import Trainers from '../components/sections/Trainers';
import Plans from '../components/sections/Plans';
import Schedule from '../components/sections/Schedule';

function HomePage() {
  return (
    <>
      <Hero />
      <About />
      <Trainers preview />
      <Plans preview />
      <Schedule />
    </>
  );
}

export default HomePage;
