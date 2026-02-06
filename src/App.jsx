import { useState } from 'react'
import RegistrationForm from './RegistrationForm';
import ArticleManager from './task2/ArticleManager';

function App() {
  return (
    <div className='App' style={{padding: '20px' }}>
    <header style={{textAlign: 'center', marginBottom: '20px'}}>
      <h1>React Lab 04</h1>
    </header>

    <main style={{ display: 'flex', justifyContent: 'center' }}>
    <RegistrationForm></RegistrationForm>
    </main>
    <section>
      <ArticleManager></ArticleManager>
    </section>
    </div>
  );
}

export default App;
