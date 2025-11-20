import Herosection from "../components/herosection";
import Navbar from "../components/navbar";
import Carousel from "../components/carousel"
import Card from "../components/card";
import FeatureProducts from "../components/featureproduct";
import Imgbounce from "../components/imgbounce";
import Deal from "../components/deal";
import Sidebar from "../components/sidebar"
import Matter from "../components/matter";
import Space from "../components/space";
import Footer from "../components/foot";


export default function Homepage() {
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