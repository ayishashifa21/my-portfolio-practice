import React from 'react'

export default function Card({ title, description,image, tags = [] }) {
  return (
    <div className="card">
      <div className="card-image">
        <img src={image} alt={title} />
      </div>
      <div className="card-body">
        <h3>{title}</h3>
        <p className="desc">{description}</p>
        <div className="tags">
          {tags.map((t, i) => (
            <span className="tag" key={i}>{t}</span>
          ))}
        </div>
      </div>
    </div>
  )
}
