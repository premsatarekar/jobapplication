import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { Link } from "react-router-dom";
import { fetchResumeBlob } from "../api/applicationApi";
import ResumePreviewModal from "../components/modals/ResumePreviewModal";
import { useApplications } from "../hooks/useApplications";
import { useAdminStore } from "../store/useAdminStore";
import { createPdfUrl, revokeBlobUrl, saveBlob } from "../utils/blob";

export default function AdminPage() {
  const { adminKey, setAdminKey, logout } = useAdminStore();
  const [keyInput, setKeyInput] = useState("");
  const [loadingId, setLoadingId] = useState(null);
  const [preview, setPreview] = useState({ url: null, name: "" });

  const { data, isLoading, error } = useApplications();

  // Key galat ho to logout
  useEffect(() => {
    if (error) {
      toast.error(error.message);
      if (error.status === 401) logout();
    }
  }, [error, logout]);

  const handleDownload = async (app) => {
    try {
      setLoadingId(app.id);
      const blob = await fetchResumeBlob(app.id);   // 1. Blob aaya
      saveBlob(blob, `${app.fullName}-resume.pdf`); // 2. Blob → download
      toast.success("Download ho gaya");
    } catch (err) {
      toast.error(err.message);
    } finally {
      setLoadingId(null);
    }
  };

  const handlePreview = async (app) => {
    try {
      setLoadingId(app.id);
      const blob = await fetchResumeBlob(app.id);   // 1. Blob aaya
      const url = createPdfUrl(blob);               // 2. Blob → blob: URL
      setPreview({ url, name: app.fullName });      // 3. iframe me dikhao
    } catch (err) {
      toast.error(err.message);
    } finally {
      setLoadingId(null);
    }
  };

  const closePreview = () => {
    revokeBlobUrl(preview.url); // memory leak se bacho
    setPreview({ url: null, name: "" });
  };

  // Login screen
  if (!adminKey) {
    return (
      <div className="mx-auto mt-24 max-w-sm rounded-xl border bg-white p-6 shadow-sm">
        <h1 className="mb-4 text-xl font-semibold">Admin Access</h1>
        <input
          type="password"
          value={keyInput}
          onChange={(e) => setKeyInput(e.target.value)}
          placeholder="Admin key daalo"
          className="mb-3 w-full rounded-lg border px-3 py-2 text-sm"
        />
        <button
          onClick={() => keyInput && setAdminKey(keyInput)}
          className="w-full rounded-lg bg-blue-600 py-2 text-sm font-medium text-white hover:bg-blue-700"
        >
          Enter
        </button>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-6xl p-6">
      <div className="mb-4 flex items-center justify-between">
        <h1 className="text-2xl font-bold">Applications</h1>
        <div className="flex gap-3 text-sm">
          <Link to="/" className="text-blue-600 hover:underline">Job page</Link>
          <button onClick={logout} className="text-red-600 hover:underline">Logout</button>
        </div>
      </div>

      {isLoading && <p className="text-gray-500">Loading...</p>}

      {data && (
        <div className="overflow-x-auto rounded-xl border bg-white shadow-sm">
          <table className="w-full text-left text-sm">
            <thead className="bg-gray-50 text-gray-600">
              <tr>
                {["Name", "Email", "Phone", "Exp", "Notice", "Applied on", "Resume"].map((h) => (
                  <th key={h} className="px-4 py-3 font-medium">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {data.length === 0 && (
                <tr>
                  <td colSpan={7} className="px-4 py-6 text-center text-gray-500">
                    Abhi koi application nahi hai
                  </td>
                </tr>
              )}
              {data.map((app) => (
                <tr key={app.id} className="border-t">
                  <td className="px-4 py-3">{app.fullName}</td>
                  <td className="px-4 py-3">{app.email}</td>
                  <td className="px-4 py-3">{app.phone}</td>
                  <td className="px-4 py-3">{app.experience} yrs</td>
                  <td className="px-4 py-3">{app.noticePeriod}</td>
                  <td className="px-4 py-3">{new Date(app.createdAt).toLocaleDateString("en-IN")}</td>
                  <td className="space-x-3 px-4 py-3">
                    <button
                      onClick={() => handlePreview(app)}
                      disabled={loadingId === app.id}
                      className="text-blue-600 hover:underline disabled:opacity-50"
                    >
                      Preview
                    </button>
                    <button
                      onClick={() => handleDownload(app)}
                      disabled={loadingId === app.id}
                      className="text-green-600 hover:underline disabled:opacity-50"
                    >
                      {loadingId === app.id ? "..." : "Download"}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      <ResumePreviewModal url={preview.url} name={preview.name} onClose={closePreview} />
    </div>
  );
}