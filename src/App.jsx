
import Header from './components/Header/Header';
import Footer from './components/Footer/Footer';
import StatusCard from './components/StatusCard/StatusCard';
import NavLink from './components/NavLink/NavLink';





function App() {

  return (
    <>
      <Header />
      <main>
        <NavLink href="#example" style={{ marginRight: '10px' }}>Home</NavLink>
        <br />
        <button className="btn">Click Me!</button>
        <StatusCard type="success" message="Deployment successful!" />
        <StatusCard type="error" message="An error occurred in deployment!" />
        <StatusCard type="warning" message="Warning: Please review!" />
      </main>
      <Footer />
    </>
  )
}

export default App;


