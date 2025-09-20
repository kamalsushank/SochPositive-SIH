import Layout from "../Layout";
import Hero from "../components/Hero/Hero";
import Chatbot from "../components/Chatbot/Chatbot";
import Wellness from "../components/Wellness/Wellness";
import Forum from "../components/ResourcesForum/Forum";
import Resources from "../components/ResourcesForum/Resources";
import Profile from "../components/Profile/Profile";

export default function Home() {
  return (
    <Layout>
      <Hero />
      <Chatbot />
      <Wellness />
      <Resources />
      <Profile />
    </Layout>
  );
}
