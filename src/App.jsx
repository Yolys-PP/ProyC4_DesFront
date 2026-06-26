import { useState, useEffect } from "react";
import Saludo from "./components/Saludo";

function App() {

  const [contador, setContador] = useState(0);
  const [posts, setPosts] = useState([]);

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/posts")
      .then(res => res.json())
      .then(data => setPosts(data.slice(0, 5)));
  }, []);

  return (
    <div className="p-6">

      <h1 className="text-2xl text-blue-500 font-bold">
        Mi primera aplicación con React
      </h1>

      <Saludo nombre="Yolys" />

      <div className="mt-4">
        <p>Contador: {contador}</p>

        <button
          className="bg-blue-500 text-white px-4 py-2 rounded mt-2"
          onClick={() => setContador(contador + 1)}
        >
          Incrementar
        </button>
      </div>

      <div className="mt-6">
        <h2 className="font-bold">
          Primeros 5 posts
        </h2>

        <ul className="list-disc ml-6">
          {posts.map(post => (
            <li key={post.id}>
              {post.title}
            </li>
          ))}
        </ul>
      </div>

    </div>
  );
}

export default App;