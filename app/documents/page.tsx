'use client'
import { books } from "../../data/books";
import { useRouter } from "next/navigation";
import Navbar from "../components/NavBar"
import { BookA } from "lucide-react";
export default function Documents() {
    const router = useRouter();
  return (
    <main className="p-4 pb-20">
      <h1 className="text-lg mb-4">Нормативні документи</h1>
      <div className="flex flex-col gap-3">
      {books.map((book) => (
                <div key={book.id} className="bg-[#1A222D] p-4 rounded-xl" onClick={() => router.push(`open?path=${encodeURIComponent(book.src)}`)}>
                    <BookA className="text-red-500" />
                    <h2 className="font-semibold">{book.name}</h2>
                    <p>{book.title}</p>
                </div>
            ))}  
      </div>

      <Navbar />
    </main>
  )
}