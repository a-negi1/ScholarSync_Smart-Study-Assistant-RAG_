import { useState, useEffect, useCallback, useRef } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";
import { documentAPI } from "../api/services.js";
import BookCover from "../components/BookCover.jsx";
import FileUpload from "../components/documents/FileUpload.jsx";
import toast from "react-hot-toast";

function fileInitial(name = "") {
  const lower = name.toLowerCase();
  if (lower.endsWith(".pdf"))  return "PDF";
  if (lower.endsWith(".docx")) return "DOC";
  if (lower.endsWith(".md"))   return "MD";
  if (lower.endsWith(".txt"))  return "TXT";
  if (lower.match(/\.(png|jpg|jpeg|webp)$/)) return "IMG";
  return "DOC";
}

function formatDate(iso) {
  return new Date(iso).toLocaleDateString("en-US", {
    month: "short", day: "numeric", year: "numeric",
  });
}

function SkeletonCard() {
  return (
    <div
      className="h-44 rounded-xl animate-shimmer"
      style={{
        border: "1px solid var(--rule)",
      }}
    />
  );
}

export default function DashboardPage() {
  const { user }   = useAuth();
  const uploadDialog = useRef(null);
  const [docs, setDocs]             = useState([]);
  const [loading, setLoading]       = useState(true);
  const [loadFailed, setLoadFailed] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  const fetchDocs = useCallback(async () => {
    setLoading(true);
    setLoadFailed(false);
    try {
      const data = await documentAPI.list();
      setDocs(data.documents ?? []);
    } catch {
      setLoadFailed(true);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { fetchDocs(); }, [fetchDocs]);

  const handleUploaded = (newDoc) => {
    uploadDialog.current.close();
    setDocs((prev) => [newDoc, ...prev]);
  };

  const handleDelete = async (docId, title) => {
    if (!window.confirm(`Delete "${title}"? Its source material and notebook chat will be removed.`)) return;
    try {
      await documentAPI.delete(docId);
      setDocs((prev) => prev.filter((d) => d._id !== docId));
      toast.success("Notebook deleted.");
    } catch {
      toast.error("Failed to delete notebook.");
    }
  };

  const filtered = docs.filter((d) =>
    d.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    d.subject?.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="library flex-1 overflow-y-auto">
      <header className="library-cover">
        <div>
          <h1>My notebooks</h1>
          <p>{user?.name?.split(" ")[0]}&rsquo;s study collection</p>
        </div>
        <BookCover />
      </header>
      <div className="catalog">
        <div className="catalog-tools">
          <input aria-label="Search notebooks" type="search" value={searchQuery}
            onChange={(event) => setSearchQuery(event.target.value)} placeholder="Search notebooks" />
          <button className="catalog-action" onClick={() => uploadDialog.current.showModal()}>Add notebook</button>
        </div>
        {loading ? <SkeletonCard /> : loadFailed ? (
          <div role="alert" className="catalog-empty">
            <h2>Couldn&rsquo;t load your notebooks.</h2>
            <button onClick={fetchDocs}>Try again</button>
          </div>
        ) : filtered.length ? (
          <ul className="catalog-list">
            {filtered.map((doc) => (
              <li key={doc._id}>
                <Link to={`/notebook/${doc._id}`}>
                  <span className="file-stamp">{fileInitial(doc.fileName)}</span>
                  <span><strong>{doc.title}</strong><small>{doc.subject} &middot; {formatDate(doc.createdAt)}</small></span>
                </Link>
                <button aria-label={`Delete ${doc.title}`} onClick={() => handleDelete(doc._id, doc.title)}>Delete</button>
              </li>
            ))}
          </ul>
        ) : (
          <div className="catalog-empty">
            <h2>{docs.length ? "No matching notebooks" : "Start with a document."}</h2>
            <p>{docs.length ? "Try another title or subject." : "Upload a reading or your lecture notes to ask questions, make flashcards, and practice with quizzes."}</p>
            {docs.length > 0 && <button onClick={() => setSearchQuery("")}>Clear search</button>}
          </div>
        )}
      </div>
      <dialog ref={uploadDialog} className="upload-dialog" aria-labelledby="upload-title">
        <div className="flex items-center justify-between mb-4">
          <h2 id="upload-title">Add a notebook</h2>
          <button aria-label="Close upload" onClick={() => uploadDialog.current.close()}>Close</button>
        </div>
        <FileUpload onUploaded={handleUploaded} />
      </dialog>
    </div>
  );
}
