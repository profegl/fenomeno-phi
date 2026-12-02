import { useNavigate } from "react-router";
import Navbar from "~/components/Navbar";
import Calendario from "~/components/Calendario";
import Footer from "~/components/Footer";

export default function AdvientoPage() {
  const navigate = useNavigate();

  return (
    <>
      <Navbar onEventosClick={() => navigate("/#eventos")} />
      <main className="pt-20">
        <Calendario />
      </main>
      <Footer />
    </>
  );
}