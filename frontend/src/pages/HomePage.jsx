import Navbar from '../components/Navbar'
import { useEffect, useState } from 'react'
import RateLimitedUI from '../components/RateLimitedUI'
import toast from 'react-hot-toast'
import NoteCard from '../components/NoteCard'
import NotesNotFound from '../components/NotesNotFound'
import api from "../lib/axios";

const HomePage = () => {
  const [isRateLimited, setIsRateLimited] = useState(false);
  const [notes, setNotes] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchNotes = async () => {
      try {
       const res = await api.get("/notes");
       console.log(res.data);
       setNotes(res.data);
       setIsRateLimited(false);
      } catch (error) {
        console.log('Error fetching notes:');
        if(error.response && error.response.status === 429) {
          setIsRateLimited(true);
        } else {
          toast.error('Error fetching notes');
        }
      } 
      finally {
        setLoading(false);
      }
    };
    fetchNotes();
  }, []);


  return (
    <div className="min-h-screen">
      <Navbar/>

      <div className="max-w-6xl mx-auto px-4 py-8">
        {loading ? (
          <div className="text-center text-primary py-10">Loading notes...</div>
        ) : isRateLimited ? (
          <RateLimitedUI />
        ) : notes.length === 0 ? (
          <NotesNotFound />
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {notes.map((note) => (
              <NoteCard key={note._id} note={note} setNotes={setNotes} />
            ))}
          </div>
        )}

      </div>
    </div>
  )
}

export default HomePage