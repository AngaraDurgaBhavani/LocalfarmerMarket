import Card from "./components/card";
import Carousel from "./components/carousel";
import Deal from "./components/deal";
import FeatureProducts from "./components/featureproduct";
import Footer from "./components/foot";
import Herosection from "./components/herosection";
import Imgbounce from "./components/imgbounce";
import Matter from "./components/matter";
import Navbar from "./components/navbar";
import Sidebar from "./components/sidebar";
import Space from "./components/space";

export default function Page() {
  return (
    <div>
      <Navbar />
      <Herosection />
      <Carousel />
      <Card />
      <FeatureProducts />
      <Imgbounce />
      <Deal />
      <Sidebar />
      <Matter />
      <Space />
      <Footer />
    </div>
  )
}