import React from 'react';
import Header from './components/Header/header';
import Content from './components/content/content';
import Footer from './components/Footer/footer';

function App() {
  return (
    <div className="min-h-screen bg-white overflow-hidden">
      <Header />
      <Content />
      <Footer />
    </div>
  );
}

export default App;