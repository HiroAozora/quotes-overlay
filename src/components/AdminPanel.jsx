import { useState } from "react";
import { useOverlay } from "../context/OverlayContext";
import { List, Plus, Trash2, Play, Square } from "lucide-react";

export default function AdminPanel() {
  const { data, updateOverlay } = useOverlay();
  const [newQuote, setNewQuote] = useState("");

  const handleAddQuote = (e) => {
    e.preventDefault();
    if (newQuote.trim() === "") return;
    const updatedQueue = [...data.queue, newQuote.trim()];
    updateOverlay({ ...data, queue: updatedQueue });
    setNewQuote("");
  };

  const handleRemoveQuote = (indexToRemove) => {
    const updatedQueue = data.queue.filter((_, index) => index !== indexToRemove);
    updateOverlay({ ...data, queue: updatedQueue });
  };

  const handleGoLive = () => {
    updateOverlay({ ...data, active: true });
  };

  const handleGoOffline = () => {
    updateOverlay({ ...data, active: false });
  };

  const activeColor = data.active ? "text-emerald-light" : "text-m7-red";

  return (
    <div className="min-h-screen bg-gray-900 text-white p-8 font-sans">
      <div className="max-w-4xl mx-auto space-y-8">
        <header className="flex justify-between items-center border-b border-gray-700 pb-4">
          <h1 className="text-3xl font-bold italic tracking-wider">
            OVERLAY <span className="text-emerald">CONTROLLER</span>
          </h1>
          <div className="flex items-center gap-4">
            <span
              className={`text-xl font-bold uppercase tracking-widest ${activeColor}`}
            >
              {data.active ? "LIVE" : "OFFLINE"}
            </span>
          </div>
        </header>

        {/* Queue Management UI */}
        <div className="space-y-6 p-6 bg-gray-800/50 rounded-xl border border-gray-700">
          <h3 className="text-xl font-bold text-emerald-light border-b border-gray-700 pb-2 flex items-center gap-2">
            <List size={20} />
            Quote Queue ({data.queue.length})
          </h3>

          {/* Add New Quote Form */}
          <form onSubmit={handleAddQuote} className="flex gap-4">
            <input
              type="text"
              value={newQuote}
              onChange={(e) => setNewQuote(e.target.value)}
              placeholder="Enter a new quote..."
              className="flex-grow bg-gray-900 border border-gray-600 rounded p-2 text-white focus:border-emerald focus:outline-none transition-colors"
            />
            <button
              type="submit"
              className="px-4 py-2 rounded-lg bg-emerald hover:bg-emerald-dark text-white font-bold uppercase tracking-widest transition-all flex items-center gap-2"
            >
              <Plus size={16} /> Add
            </button>
          </form>

          {/* Queue List */}
          <ul className="space-y-2 max-h-96 overflow-y-auto pr-2">
            {data.queue.map((quote, index) => (
              <li
                key={index}
                className="flex justify-between items-center bg-gray-900/50 p-3 rounded-md"
              >
                <span className="text-gray-300">{quote}</span>
                <button
                  onClick={() => handleRemoveQuote(index)}
                  className="text-m7-red hover:text-red-400 transition-colors"
                >
                  <Trash2 size={18} />
                </button>
              </li>
            ))}
            {data.queue.length === 0 && (
                <p className="text-center text-gray-500 py-8">The queue is empty.</p>
            )}
          </ul>
        </div>

        <div className="flex justify-center gap-6 pt-8">
          <button
            onClick={handleGoOffline}
            className="px-8 py-4 rounded-lg bg-gray-700 hover:bg-gray-600 text-white font-bold uppercase tracking-widest transition-all flex items-center gap-2"
          >
            <Square size={20} /> Stop Loop
          </button>
          <button
            onClick={handleGoLive}
            className="px-12 py-4 rounded-lg bg-emerald hover:bg-emerald-dark text-white font-black uppercase tracking-widest transition-all shadow-[0_0_20px_rgba(16,185,129,0.4)] flex items-center gap-2"
          >
            <Play size={20} /> Start Loop
          </button>
        </div>
      </div>
    </div>
  );
}

