import Header from './components/Header/Header';


function App() {
  const currentYear = new Date().getFullYear();
  const element = <h3>Current Year, {currentYear}!</h3>
  return (
    <>
      <Header />
      <center>
        <h1>My AI Journey Begins</h1>
        <p>{element}</p>
      </center>
    </>
  )
}

export default App;
