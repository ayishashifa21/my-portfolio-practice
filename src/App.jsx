import React from 'react'
import Card from './components/Card'


const cards = [
  {
    title: 'Web Development',
    description: 'Building modern, responsive websites and web apps using React, JavaScript, and modern CSS frameworks.',
   
    tags: ['React', 'JavaScript']
  },
  {
    title: 'Photography',
    description: 'Capturing beautiful moments and landscapes, specializing in street photography and natural lighting.',
    
    tags: ['Creative', 'Visual Arts']
  },
  {
    title: 'Fitness & Health',
    description: 'Passionate about maintaining a healthy lifestyle through regular exercise, yoga, and mindful nutrition practices.',
    
    tags: ['Wellness', 'Lifestyle']
  }
]

export default function App() {
  return (
    <div className="page">
      <header className="hero">
        <h1>Alex Johnson</h1>
        <p className="subtitle">Full Stack Developer & Creative Enthusiast</p>
      </header>

      <main className="cards-grid">
        {cards.map((c, i) => (
          <Card
            key={i}
            title={c.title}
            description={c.description}
            image={c.image}
            tags={c.tags}
          />
        ))}
      </main>
    </div>
  )
}
