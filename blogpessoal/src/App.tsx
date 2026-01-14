import Footer from './components/footer/Footer';
import Navbar from './components/navbar/Navbar';
import Home from './pages/home/Home';

function App() {
  return (
    <div className="min-h-screen flex flex-col bg-black">
      
      <Navbar />

      <main className="flex-1">
        <Home />
      </main>

      <Footer />

    </div>
  );
}

export default App;
