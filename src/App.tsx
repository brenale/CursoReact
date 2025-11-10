import Banner from "./components/Banner";
import Header from "./components/Header/components";
import MovieSection from "./components/MovieSection";

function App() {
    return ( 
    <>
        <Header />
        <Banner src="./Banner.png" alt="Banner" />;
        <MovieSection />
      
    </>
    );
}


export default App;