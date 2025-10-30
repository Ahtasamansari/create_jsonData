import React, { useState, useEffect } from 'react'
import axios from 'axios'

const ShowData = () => {
  const [data, setData] = useState([])

  // Fetch data on mount
  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await axios.get("http://localhost:3000/posts")
        setData(response.data)
        console.log("Fetched data:", response.data)
      } catch (error) {
        console.error("Error fetching data:", error)
      }
    }

    fetchData()
  }, [])

  // Add new post
  const handleAdd = async () => {
    try {
      const newPost = {
        name: "Rahul",
        city: "Rajasthan",
        course: "AI ML",
        Institute: "Ducat AI"
      }

      const response = await axios.post("http://localhost:3000/posts", newPost)
      console.log("Data posted successfully:", response.data)

      setData(prev => [...prev, response.data])
    } catch (error) {
      console.error("Failed to post data:", error)
    }
  }

  // Delete post by ID
  const handleDelete = async (id) => {
    try {
      await axios.delete(`http://localhost:3000/posts/${id}`)
      console.log(`Deleted post with ID: ${id}`)

      // Update state after deletion
      setData(prev => prev.filter(item => item.id !== id))
    } catch (error) {
      console.error("Failed to delete data:", error)
    }
  }

  return (
    <div style={{ padding: '20px', fontFamily: 'Arial' }}>
      <h2> Posts API Viewer</h2>

      {data.length === 0 ? (
        <p>No data found.</p>
      ) : (
        data.map((val) => (
          <ul key={val.id} style={{ border: '1px solid #ccc', padding: '10px', marginBottom: '10px', borderRadius: '5px' }}>
            <li><strong>Name:</strong> {val.name}</li>
            <li><strong>City:</strong> {val.city}</li>
            <li><strong>Course:</strong> {val.course}</li>
            <li><strong>Institute:</strong> {val.Institute}</li>
            <button
              onClick={() => handleDelete(val.id)}
              style={{ marginTop: '10px', padding: '6px 12px', backgroundColor: '#f44336', color: 'white', border: 'none', borderRadius: '4px' }}
            >
               Delete
            </button>
          </ul>
        ))
      )}

      <button
        onClick={handleAdd}
        style={{ marginTop: '20px', padding: '8px 16px', backgroundColor: '#4CAF50', color: 'white', border: 'none', borderRadius: '4px' }}
      >
         Add Data
      </button>
    </div>
  )
}

export default ShowData