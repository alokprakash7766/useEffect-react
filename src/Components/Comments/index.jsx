import React, { useState, useEffect } from 'react';
import "./index.css"
export default function Comments() {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/comments")
      .then((res) => res.json())
      .then((data) => {
        setData(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setLoading(false);
      });
  }, []);

  if (loading) return <div>Loading comments...</div>;

  return (
    <div>
      <h2  className="commentHeading">Comments</h2>
      <div className="commentsBody container-fluid">
        {data.slice(0, 100).map((comment) => (
          <div className="comments" key={comment.id}>
            <h4 className="commentName">{comment.name}</h4>
            <p className="commBody">{comment.body}</p>
          </div>
        ))}
      </div>
    </div>
  );
}