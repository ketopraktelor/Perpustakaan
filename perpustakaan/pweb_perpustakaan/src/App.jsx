import { useState } from "react";
import { FormTask } from "./components/FormTask";
import { TableTask } from "./components/TableTask";

function App() {
  const [books, setBooks] = useState([]);

  const handleAddBook = (book) => {
    setBooks([
      ...books,
      {
        id: Date.now(), // ID unik (aman walau delete)
        ...book,
      },
    ]);
  };

  return (
    <section className="min-h-screen bg-gray-100 py-10 px-4">
      <div className="max-w-4xl mx-auto bg-white p-8 rounded-xl shadow-lg">
        <h1 className="text-3xl font-bold text-center mb-6">
          Perpustakaan Online
        </h1>

        <FormTask onAddBook={handleAddBook} />
        <TableTask books={books} setBooks={setBooks} />
      </div>
    </section>
  );
}

export default App;



