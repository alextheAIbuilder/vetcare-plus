import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Services from "@/components/Services";
import Vets from "@/components/Vets";
import Resources from "@/components/Resources";
import NewPatient from "@/components/NewPatient";
import Pharmacy from "@/components/Pharmacy";
import Reviews from "@/components/Reviews";
import AppointmentForm from "@/components/AppointmentForm";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      <Services />
      <Vets />
      <Resources />
      <NewPatient />
      <Pharmacy />
      <Reviews />
      <AppointmentForm />
      <Footer />
    </main>
  );
}
